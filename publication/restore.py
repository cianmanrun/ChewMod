"""Read-only recovery from a trusted, synced Zcash mainnet node with a transaction index."""
import argparse
import hashlib
import json
import re
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = 'cb1dbc586fb4c1b67057f872dfe1b00dd6d792382c35a1c04132acf14df0c4f5'


def collect(ids, rpc, decode, minimum=10):
    if len(set(ids)) != 32 or len(ids) != 32 or any(not re.fullmatch('[a-f0-9]{64}', i) for i in ids):
        raise ValueError('Provide exactly 32 distinct transaction IDs')
    if minimum < 1 or rpc('getblockchaininfo')['chain'] not in ('main', 'mainnet'):
        raise ValueError('Confirmed mainnet records only')
    records = {}
    receipts = []
    for txid in ids:
        tx = rpc('getrawtransaction', txid, '1')
        block = tx.get('blockhash')
        if tx['txid'] != txid or not block or tx.get('confirmations', 0) < minimum:
            raise ValueError('Missing or unconfirmed transaction '+txid)
        header = rpc('getblockheader', block, 'true')
        if header.get('confirmations', 0) < minimum or header.get('hash') != block:
            raise ValueError('Stale block '+block)
        notes = decode(txid, bytes.fromhex(tx['hex']))
        serials = []
        for note in notes:
            frame = bytes.fromhex(note)
            n = int.from_bytes(frame[4:6], 'big')
            if len(frame) != 512 or frame[:4] != b'\xffCW3' or not 1 <= n <= 1000 or n in records:
                raise ValueError('Duplicate or invalid record')
            records[n] = frame
            serials.append(n)
        if not serials:
            raise ValueError('Empty transaction')
        start = ((min(serials)-1)//32)*32+1
        if sorted(serials) != list(range(start, min(1001, start+32))):
            raise ValueError('Incomplete batch')
        receipts.append(dict(txid=txid, block=block, height=header['height'],
                             first=start, last=max(serials)))
    data = b''.join(records[i] for i in range(1, 1001))
    if hashlib.sha256(data).hexdigest() != ROOT:
        raise ValueError('Genesis archive digest mismatch')
    return data, sorted(receipts, key=lambda r: r['first'])


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('ids', type=Path, help='One mainnet transaction ID per line')
    p.add_argument('output', type=Path)
    p.add_argument('--reader', default='chewmod-publish')
    p.add_argument('--cli', default='zcash-cli')
    p.add_argument('--confirmations', type=int, default=10)
    args = p.parse_args()
    ivk = (HERE/'reader.ivk').read_text().strip()

    def rpc(*params):
        return json.loads(subprocess.check_output([args.cli, *params], timeout=60))

    def decode(txid, raw):
        return json.loads(subprocess.check_output([args.reader, 'read', ivk, txid], input=raw, timeout=40))

    data, receipts = collect(args.ids.read_text().split(), rpc, decode, args.confirmations)
    args.output.mkdir(parents=True, exist_ok=False)
    (args.output/'genesis.bin').write_bytes(data)
    (args.output/'receipts.json').write_text(json.dumps(receipts, indent=2))
    subprocess.run([sys.executable, str(HERE.parent/'recover_genesis.py'),
                    str(args.output/'genesis.bin'), str(args.output/'artifacts')], check=True)


if __name__ == '__main__':
    main()
