import hashlib
import json
import struct
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path
from publication.restore import ROOT, collect

HERE = Path(__file__).resolve().parent
ARCHIVE = (HERE/'web/genesis.bin').read_bytes()
RECORDS = [ARCHIVE[i:i+512] for i in range(0,len(ARCHIVE),512)]
GGUF = '1cbdaf9a728c25a4226bf2861b8978ee9c5b780dace781921791f1155a19e9c4'


class ArchiveTests(unittest.TestCase):
    def test_records(self):
        self.assertEqual(len(RECORDS), 1000)
        self.assertEqual(hashlib.sha256(ARCHIVE).hexdigest(), ROOT)
        codes = json.loads((HERE/'web/trait-codes.json').read_bytes())
        self.assertEqual([r[6:10].hex() for r in RECORDS], codes)
        self.assertEqual(len(set(codes)), 1000)
        self.assertEqual(sum(struct.unpack_from('>H', r, 10)[0] for r in RECORDS), 292800)
        self.assertEqual(RECORDS[0][-32:].hex(), 'a406b0dbc761a841c522146168b4bd0589bcb739c444f45356105715d438d126')

    def test_recover_shuffled(self):
        with tempfile.TemporaryDirectory() as folder:
            src, dst = Path(folder)/'in', Path(folder)/'out'
            src.write_bytes(b''.join(reversed(RECORDS)))
            subprocess.run([sys.executable, str(HERE/'recover_genesis.py'), str(src), str(dst)], check=True)
            data = next(dst.glob('*.gguf')).read_bytes()
            self.assertEqual(hashlib.sha256(data).hexdigest(), GGUF)
            self.assertEqual(len(data), 1185376)
            self.assertEqual(len(json.loads((dst/'traits.json').read_bytes())), 1000)

    def test_fail_closed(self):
        with tempfile.TemporaryDirectory() as folder:
            src, dst = Path(folder)/'in', Path(folder)/'out'
            for data in [ARCHIVE[:-512], RECORDS[1]+ARCHIVE[512:], ARCHIVE[:56]+bytes([ARCHIVE[56]^1])+ARCHIVE[57:]]:
                src.write_bytes(data)
                result = subprocess.run([sys.executable, str(HERE/'recover_genesis.py'), str(src), str(dst)], capture_output=True)
                self.assertNotEqual(result.returncode, 0)
                self.assertFalse(dst.exists())

    def test_receipt_policy(self):
        ids = [format(i,'064x') for i in range(32)]
        def rpc(name, *args):
            if name == 'getblockchaininfo':
                return {'chain':'main'}
            if name == 'getblockheader':
                return {'hash':args[0], 'height':123, 'confirmations':12}
            return {'blockhash':'block', 'confirmations':12, 'txid':args[0], 'hex':'00'}
        def read(txid, raw):
            i = int(txid,16)*32
            return [frame.hex() for frame in reversed(RECORDS[i:i+32])]
        self.assertEqual(collect(ids[::-1], rpc, read)[0], ARCHIVE)
        for bad in [ids[:-1], ids[:-1]+ids[:1]]:
            with self.assertRaises(ValueError):
                collect(bad,rpc,read)
        with self.assertRaises(ValueError):
            collect(ids, rpc, read, 13)
        with self.assertRaises(ValueError):
            collect(ids, rpc, lambda t,r: read(t,r)[:-1])
        with self.assertRaises(ValueError):
            collect(ids, lambda *a: {'chain':'test'}, read)


if __name__ == '__main__':
    unittest.main()
