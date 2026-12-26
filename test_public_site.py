"""Regression checks for content, local links and all served Genesis records."""
from html.parser import HTMLParser
from pathlib import Path
from tempfile import TemporaryDirectory
from urllib.parse import urlsplit
import hashlib
import json
import unittest
import zipfile
from io import BytesIO

import build_pages
import chewmod
from project_files import FILES, LABELS, MODEL


class Links(HTMLParser):
    def __init__(self):
        super().__init__()
        self.assets = []
        self.ids = []
        self.text = []
        self.skip = False

    def handle_starttag(self, tag, attrs):
        self.skip = tag in ('script', 'style')
        attrs = dict(attrs)
        if 'id' in attrs:
            self.ids.append(attrs['id'])
        for field in ('href', 'src'):
            if attrs.get(field):
                self.assets.append(attrs[field])

    def handle_endtag(self, tag):
        self.skip = False

    def handle_data(self, data):
        if not self.skip:
            self.text.append(data)


class PublicSiteTests(unittest.TestCase):
    def test_site(self):
        for prefix in ('', '/ChewMod'):
            with self.subTest(prefix=prefix):
                self.check_deployment(prefix)

    def check_deployment(self, prefix):
        with TemporaryDirectory() as temp:
            root = Path(temp)
            base = root/prefix.lstrip('/')
            build_pages.build(prefix, base)
            manifest = json.loads((base/'chewmod/chewmod-model.json').read_bytes())
            raw = (base/'chewmod/genesis.bin').read_bytes()
            self.assertEqual(hashlib.sha256(raw).hexdigest(), manifest['sha256'])
            self.assertNotIn(chewmod.ROUTES['manifest'], chewmod.ACTIVE)
            self.assertFalse(set(MODEL['repairs']).intersection(chewmod.ACTIVE))
            self.assertFalse((base/'r').exists())
            self.assertEqual(len(list(base.rglob('*.html'))), 1005)
            for page in base.rglob('*.html'):
                doc = Links()
                doc.feed(page.read_text(encoding='utf8'))
                self.assertEqual(len(doc.ids),len(set(doc.ids)),page)
                if page == base/'directory.html':
                    self.assertEqual(len([url for url in doc.assets if '/content/' in url and '#' not in url]),1000)
                for url in doc.assets:
                    target = urlsplit(url)
                    if target.scheme:
                        self.assertIn(target.scheme, ('https','data'))
                        continue
                    if target.path:
                        self.assertTrue(target.path.startswith(prefix+'/'), url)
                        dest = root/target.path.lstrip('/')
                        self.assertTrue(dest.is_file() or (dest/'index.html').is_file(),url)
                    if target.fragment and not target.path:
                        self.assertIn(target.fragment,doc.ids,url)
                self.assertNotRegex(' '.join(doc.text),r'(?i)\b(bawk|litecoin|qwen3?|v0\.1\.0)\b|\{\{[A-Z]+\}\}')
            for i,item in enumerate(manifest['fragments']):
                self.assertEqual(i+1,item['serial'])
                self.assertEqual(hashlib.sha256(raw[i*512:i*512+512]).hexdigest(),item['sha256'])
                self.assertTrue((base/'content'/(item['id']+'.html')).is_file())

    def test_receipt_coverage(self):
        manifest = json.loads(FILES['chewmod-model.json'])
        receipts = json.loads(FILES['receipts.json'])
        self.assertEqual(receipts, manifest['receipts'])
        self.assertEqual(len([row for row in manifest['fragments'] if row['txid']]), manifest['publishedRecords'])
        self.assertEqual(manifest['publishedRecords'], receipts[-1]['last'])
        for r in receipts:
            self.assertIn(r['txid'], chewmod.source(chewmod.ENTRY))
            self.assertIn(r['batchSha256'], chewmod.source(chewmod.ENTRY))
            self.assertTrue(all(row['txid']==r['txid'] for row in manifest['fragments'][r['first']-1:r['last']]))
        self.assertTrue(all(row['txid'] is None for row in manifest['fragments'][manifest['publishedRecords']:]))
        self.assertNotIn('publication is pending', chewmod.source(chewmod.ENTRY).lower())

    def test_downloads(self):
        html = chewmod.source(chewmod.ENTRY)
        self.assertEqual(len(LABELS), 4)
        for name in LABELS:
            self.assertIn('data-sha="'+hashlib.sha256(FILES[name]).hexdigest()+'"',html)
            if name.endswith('.zip'):
                with zipfile.ZipFile(BytesIO(FILES[name])) as archive:
                    self.assertIsNone(archive.testzip())
                    self.assertFalse(any(p.endswith(('.dpapi','.seed','.wallet','.env','.signed')) for p in archive.namelist()))
        self.assertIn('ChewMod', FILES['notices.txt'].decode().splitlines()[0])


    def test_brain_order_and_receipt_navigation(self):
        markup = chewmod.source(chewmod.ENTRY)
        self.assertLess(markup.index('data-brain="advanced"'), markup.index('data-brain="genesis"'))
        self.assertIn('data-brain="advanced" aria-pressed="true">Gemma 3</button>', markup)
        self.assertIn('data-brain="genesis" aria-pressed="false">TinyStories</button>', markup)
        self.assertIn('270M IT · Chat', markup)
        self.assertIn('id="brainSize">184.5 MB', markup)
        self.assertIn('placeholder="Ask Gemma…"', markup)
        self.assertNotIn('id="gemmaTerms" hidden', markup)
        self.assertIn('window.TerminalModel = {...Brains.advanced}', (chewmod.WEB/'terminal.js').read_text(encoding='utf8'))
        self.assertIn('id="findReceipt"', markup)
        rows = json.loads(FILES['receipts.json'])
        txids = FILES['txids.txt'].decode().splitlines()
        self.assertEqual(txids, [r['txid'] for r in rows])
        self.assertEqual(len(set(txids)), len(rows))
        self.assertIn(f"{rows[-1]['last']:,} of 1,000 records on Zcash", markup)
        for row in rows:
            self.assertIn(f'data-start="{row["first"]}" data-end="{row["last"]}"', markup)
        self.assertNotRegex(markup, r'\{\{[A-Z]+\}\}')


    def test_terminal_art_and_social_link(self):
        html = chewmod.source(chewmod.ENTRY)
        self.assertIn('href="https://x.com/chewmod"',html)
        self.assertIn('href="/chewmod/dusk.css"',html)
        self.assertIn('Two public brains. A private conversation.',html)
        for name in ('savanna.png','plex.ttf','plex-license.txt','dusk.css'):
            self.assertIn(name,chewmod.PUBLIC)
            with zipfile.ZipFile(BytesIO(FILES['chewmod-source.zip'])) as source:
                self.assertEqual(source.read('ChewMod/web/'+name), (chewmod.WEB/name).read_bytes())

    def test_contract_update_boundary(self):
        import publish_ca
        from unittest.mock import patch

        page = chewmod.source(chewmod.ENTRY)
        self.assertIn('id="contractValue">TBA', page)
        self.assertNotIn('id="full"', page)
        self.assertNotIn('id="expand" aria-label="Full screen"', page)
        self.assertIn(publish_ca.URL.split("?")[0], page)
        self.assertIn(publish_ca.SIGNAL + "/sse", page)
        self.assertTrue(publish_ca.valid('So11111111111111111111111111111111111111112'))
        with patch.object(publish_ca, 'git') as command:
            for bad in ['not an address', '1'*31, 'z'*44, 'O'*43, '1'*33, '']:
                with self.assertRaises(SystemExit):
                    publish_ca.publish(bad)
            command.assert_not_called()
