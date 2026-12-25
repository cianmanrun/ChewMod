import json
import unittest
import zec_pack as z

class CodecTests(unittest.TestCase):
    def test_registry(self):
        r=z.registry()
        self.assertEqual(z.canonical(r),(z.ROOT/'web/registry.json').read_bytes())
        self.assertEqual(len(r['records']),1001)
        self.assertEqual(len(bytes.fromhex(r['rootPayloadHex'])),36)
        self.assertEqual(z.seal(r['records'][::-1])['rootPayloadHex']==r['rootPayloadHex'],False)

    def test_all_fragments(self):
        m,_,_=z.source()
        h=z.hashlib.sha256()
        for row in z.registry()['records']:
            i=row['serial']
            data=z.art() if not i else (z.ROOT/'site/r/undelegated-content'/m['ids'][i-1]).read_bytes()
            frames=list(z.encode(row,data))
            self.assertTrue(all(len(x)==512 and x[0]==255 for x in frames))
            result=z.decode(row,reversed(frames))
            if i:
                h.update(result)
            else:
                self.assertIn('index.html',json.loads(result))
        self.assertEqual(h.hexdigest(),z.MODEL_HASH)

    def test_corruption(self):
        row=z.registry()['records'][0]
        f=list(z.encode(row,z.art()))
        for bad in (f[:-1], f+[f[0]], [f[0][:-1]]+f[1:],
                    [f[0][:12]+b'AAAA'+f[0][16:]]+f[1:],
                    [f[0][:22]+b'broken'+f[0][28:]]+f[1:]):
            with self.assertRaises(ValueError):
                z.decode(row,bad)

