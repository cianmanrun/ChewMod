"""Offline integration test. Uses an ephemeral account and an impossible funding input."""
import hashlib
import json
import secrets
import struct
import subprocess
import sys
from pathlib import Path
from tempfile import TemporaryDirectory

ROOT = Path(__file__).resolve().parent
exe = sys.argv[1]
seed = secrets.token_bytes(64)
archive = ROOT.parent/'web/genesis.bin'
ivk = (ROOT/'reader.ivk').read_text().strip()


def sign(*args):
    return json.loads(subprocess.check_output([exe, *args], input=seed))


def sha256d(data):
    return hashlib.sha256(hashlib.sha256(data).digest()).digest()


owner = sign('funding')['address']
n = 0
for c in owner:
    n = n*58+'123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz'.index(c)
b = n.to_bytes(26, 'big')
assert sha256d(b[:-4])[:4] == b[-4:]
# Nonexistent parent output. Never use this synthetic transaction on a network.
parent = (struct.pack('<II',0x80000004,0x892f2085)+b'\x01'+bytes(36)+b'\x00'+bytes(4)+
          b'\x01'+struct.pack('<Q',2000000)+b'\x19\x76\xa9\x14'+b[2:-4]+b'\x88\xac'+bytes(19))
txid = sha256d(parent)[::-1].hex()
balance = 2000000
with TemporaryDirectory() as folder:
    src = Path(folder)/'parent.bin'
    for batch in range(2):
        src.write_bytes(parent)
        args = ['prepare',str(batch),str(archive),str(src),txid,'0','3712665',owner]
        if batch == 1:
            wrong = args.copy()
            wrong[1] = '0'
            assert subprocess.run([exe,*wrong], input=seed, capture_output=True).returncode != 0
        result = sign(*args)
        balance -= 33000
        assert result['changeZat']==balance and result['owner']==owner and not result['broadcast']
        parent,txid = bytes.fromhex(result['raw']),result['txid']
        raw = subprocess.check_output([exe,'read',ivk,txid],input=parent)
        frames = sorted(bytes.fromhex(row) for row in json.loads(raw))
        assert b''.join(frames) == archive.read_bytes()[batch*16384:(batch+1)*16384]
        print('Offline transaction round trip OK',batch,len(frames))
