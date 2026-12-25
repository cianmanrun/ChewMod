"""Check the published part of Genesis against a trusted Zcash node, without an owner wallet."""
import argparse
import hashlib
import json
from pathlib import Path
import subprocess

HERE = Path(__file__).resolve().parent


def verify(archive, receipts, rpc, decode, minimum=1):
    if minimum < 1 or rpc('getblockchaininfo')['chain'] not in ('main', 'mainnet'):
        raise ValueError('Use a synced mainnet node and require at least one confirmation')
    cursor = 1
    if not receipts or len(archive) != 512000:
        raise ValueError('Missing receipt or incomplete archive')
    for row in receipts:
        start, end = row['first'], row['last']
        if start != cursor or end != min(start + 31, 1000) or end < start:
            raise ValueError('Unexpected record range')
        txid = row['txid']
        response = rpc('getrawtransaction', txid, '1')
        if (response['txid'] != txid or response['blockhash'] != row['block']
                or response.get('confirmations', 0) < minimum
                or rpc('getblockhash', str(row['height'])) != row['block']):
            raise ValueError('Unconfirmed receipt or wrong block')
        raw = bytes.fromhex(response['hex'])
        if hashlib.sha256(raw).hexdigest() != row['rawSha256']:
            raise ValueError('Raw transaction mismatch')
        frames = sorted(bytes.fromhex(value) for value in decode(txid, raw))
        expected = archive[(start-1)*512:end*512]
        if (len(frames) != end-start+1 or any(len(frame) != 512 for frame in frames)
                or b''.join(frames) != expected or hashlib.sha256(expected).hexdigest() != row['batchSha256']):
            raise ValueError('Memo bytes differ from Genesis')
        cursor = end + 1
    return cursor - 1


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--reader', default='chewmod-publish')
    parser.add_argument('--cli', default='zcash-cli')
    parser.add_argument('--confirmations', type=int, default=1)
    args = parser.parse_args()

    def rpc(*params):
        data = subprocess.check_output([args.cli, *params], timeout=60).decode().strip()
        return data.strip('"') if params[0] == 'getblockhash' else json.loads(data)

    def decode(txid, raw):
        ivk = (HERE/'reader.ivk').read_text().strip()
        return json.loads(subprocess.check_output([args.reader, 'read', ivk, txid], input=raw, timeout=40))

    result = verify((HERE.parent/'web/genesis.bin').read_bytes(),
                    json.loads((HERE/'receipts.json').read_bytes()), rpc, decode, args.confirmations)
    print('Verified', result, 'of 1000 Genesis records on Zcash mainnet.')
