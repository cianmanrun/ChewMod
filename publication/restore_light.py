"""Fetch confirmed CW3 records via TLS lightwalletd. No wallet or private key required.

This verifies the downloaded content. A lightwalletd service is still trusted
for the canonical chain and depth. Use restore.py with your own node instead
when independently verifying inclusion.
"""
import argparse
from concurrent.futures import ThreadPoolExecutor
import hashlib
import json
from pathlib import Path
import re
import subprocess
import sys
import time

import grpc
from google.protobuf import descriptor_pb2, descriptor_pool, message_factory

if __package__:
    from .restore import collect
else:
    from restore import collect

HERE = Path(__file__).resolve().parent
PREFIX = '/cash.z.wallet.sdk.rpc.CompactTxStreamer/'


def schema():
    """Only the required fields of lightwallet-protocol/walletrpc/{service,compact_formats}.proto."""
    f = descriptor_pb2.FileDescriptorProto(name='cw3.proto', syntax='proto3')
    field = descriptor_pb2.FieldDescriptorProto
    fields = {
        'Empty': [],
        'LightdInfo': [('chainName', 4, field.TYPE_STRING), ('blockHeight', 7, field.TYPE_UINT64)],
        'BlockID': [('height', 1, field.TYPE_UINT64)],
        'TxFilter': [('hash', 3, field.TYPE_BYTES)],
        'RawTransaction': [('data', 1, field.TYPE_BYTES), ('height', 2, field.TYPE_UINT64)],
        'CompactTx': [('txid', 2, field.TYPE_BYTES)],
        'CompactBlock': [('height', 2, field.TYPE_UINT64), ('hash', 3, field.TYPE_BYTES),
                         ('vtx', 7, field.TYPE_MESSAGE)],
    }
    for name, specs in fields.items():
        msg = f.message_type.add(name=name)
        for key, tag, kind in specs:
            entry = msg.field.add(name=key, number=tag, type=kind)
            if kind == field.TYPE_MESSAGE:
                entry.type_name = '.CompactTx'
                entry.label = field.LABEL_REPEATED
    pool = descriptor_pool.DescriptorPool()
    pool.Add(f)
    return {name: message_factory.GetMessageClass(pool.FindMessageTypeByName(name)) for name in fields}


MESSAGES = schema()


def call(channel, name, request, response, **values):
    rpc = channel.unary_unary(PREFIX + name,
                              request_serializer=MESSAGES[request].SerializeToString,
                              response_deserializer=MESSAGES[response].FromString)
    for retry in range(4):
        try:
            return rpc(MESSAGES[request](**values), timeout=20)
        except grpc.RpcError as exc:
            if retry == 3 or exc.code() not in (grpc.StatusCode.UNAVAILABLE,
                                                grpc.StatusCode.DEADLINE_EXCEEDED,
                                                grpc.StatusCode.RESOURCE_EXHAUSTED):
                raise
            time.sleep(2**retry)


def fetch(channel, row, tip, depth):
    txid = bytes.fromhex(row['txid'])[::-1]
    tx = call(channel, 'GetTransaction', 'TxFilter', 'RawTransaction', hash=txid)
    if tx.height != row['height'] or not 0 < tx.height <= tip or tip - tx.height + 1 < depth:
        raise ValueError('Unexpected block or insufficient confirmations for ' + row['txid'])
    if hashlib.sha256(tx.data).hexdigest() != row['rawSha256']:
        raise ValueError('Unexpected transaction bytes for ' + row['txid'])
    block = call(channel, 'GetBlock', 'BlockID', 'CompactBlock', height=tx.height)
    if (block.height != tx.height or block.hash[::-1].hex() != row['block']
            or not any(t.txid == txid for t in block.vtx)):
        raise ValueError('Block mismatch for ' + row['txid'])
    return tx.data


def recover(rows, endpoint, reader, depth, check_only):
    if depth < 1 or not rows or len(rows) > 32:
        raise ValueError('Require a positive confirmation count and 1–32 batches')
    if len(rows) != 32 and not check_only:
        raise ValueError('Full recovery requires 32 receipts. Use --check-only to inspect a subset.')
    if len({r['txid'] for r in rows}) != len(rows):
        raise ValueError('Repeated transaction')
    for i, row in enumerate(rows):
        if (row['network'] != 'Zcash mainnet' or row['first'] != 32*i+1
                or row['last'] != min(1000, 32*i+32)
                or not re.fullmatch('[0-9a-f]{64}', row['txid'])):
            raise ValueError('Invalid receipt sequence')
    ivk = (HERE/'reader.ivk').read_text().strip()
    with grpc.secure_channel(endpoint, grpc.ssl_channel_credentials()) as channel:
        info = call(channel, 'GetLightdInfo', 'Empty', 'LightdInfo')
        if info.chainName != 'main' or not info.blockHeight:
            raise ValueError('Expected a Zcash mainnet service')
        tip = info.blockHeight
        print(f'{endpoint} | mainnet tip {tip} | {len(rows)} transactions', flush=True)
        with ThreadPoolExecutor(max_workers=3) as pool:
            payloads = list(pool.map(lambda row: fetch(channel, row, tip, depth), rows))

    transactions, headers, batches = {}, {}, {}
    for row, raw in zip(rows, payloads):
        txid, block = row['txid'], row['block']
        confirmations = tip - row['height'] + 1
        transactions[txid] = dict(txid=txid, blockhash=block, confirmations=confirmations, hex=raw.hex())
        headers[block] = dict(hash=block, height=row['height'], confirmations=confirmations)
        frames = json.loads(subprocess.check_output([reader, 'read', ivk, txid], input=raw, timeout=40))
        chunk = b''.join(sorted(bytes.fromhex(h) for h in frames))
        if (len(chunk) != 512 * (row['last'] - row['first'] + 1)
                or hashlib.sha256(chunk).hexdigest() != row['batchSha256']):
            raise ValueError('Memo digest mismatch for ' + txid)
        batches[txid] = frames

    def fetched(method, *args):
        if method == 'getblockchaininfo':
            return {'chain': info.chainName}
        if method == 'getrawtransaction':
            return transactions[args[0]]
        if method == 'getblockheader':
            return headers[args[0]]
        raise ValueError(method)

    print(f"Verified {rows[-1]['last']} records. Minimum depth {min(h['confirmations'] for h in headers.values())}.")
    if len(rows) == 32:
        return collect(list(transactions), fetched, lambda txid, raw: batches[txid], depth)
    return None, None


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('output', type=Path, nargs='?', help='New recovery directory')
    parser.add_argument('--check-only', action='store_true', help='Check receipts without writing files')
    parser.add_argument('--reader', default='chewmod-publish')
    parser.add_argument('--endpoint', required=True, help='Trusted TLS lightwalletd host:port')
    parser.add_argument('--confirmations', type=int, default=10)
    args = parser.parse_args()
    if not args.check_only and (not args.output or args.output.exists()):
        parser.error('Choose a new output directory or use --check-only')
    rows = json.loads((HERE/'receipts.json').read_bytes())
    data, verified = recover(rows, args.endpoint, args.reader, args.confirmations, args.check_only)
    if data is not None:
        print('Genesis SHA-256', hashlib.sha256(data).hexdigest())
    if not args.check_only:
        args.output.mkdir(parents=True, exist_ok=False)
        (args.output/'genesis.bin').write_bytes(data)
        (args.output/'receipts.json').write_text(json.dumps(verified, indent=2))
        subprocess.run([sys.executable, str(HERE.parent/'recover_genesis.py'),
                        str(args.output/'genesis.bin'), str(args.output/'artifacts')], check=True)


if __name__ == '__main__':
    main()
