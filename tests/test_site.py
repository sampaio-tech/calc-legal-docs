from collections import Counter
from hashlib import sha256
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, unquote
import os
import re
import unittest
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "docs"


class PageParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.headings = 0
        self.language = ""
        self.title = []
        self.inside_title = False
        self.canonical = []
        self.alternates = {}
        self.description = []
        self.links = []
        self.calculators = []
        self.main = 0

    def handle_starttag(self, tag, attrs):
        values = dict(attrs)
        if tag == "html":
            self.language = values.get("lang", "")
        if tag == "title":
            self.inside_title = True
        if tag == "h1":
            self.headings += 1
        if tag == "main":
            self.main += 1
        if tag == "link" and values.get("rel") == "canonical":
            self.canonical.append(values["href"])
        if tag == "link" and values.get("rel") == "alternate":
            self.alternates[values["hreflang"]] = values["href"]
        if tag == "meta" and values.get("name") == "description":
            self.description.append(values.get("content", ""))
        if tag in ("a", "link") and "href" in values:
            self.links.append(values["href"])
        if tag in ("script","img") and "src" in values:
            self.links.append(values["src"])
        if "data-calculator-model" in values:
            self.calculators.append(values["data-calculator-model"])

    def handle_data(self, data):
        if self.inside_title:
            self.title.append(data)

    def handle_endtag(self, tag):
        if tag == "title":
            self.inside_title = False


class SiteAcceptanceTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.pages = {}
        for path in OUTPUT.rglob("index.html"):
            parser = PageParser()
            parser.feed(path.read_text(encoding="utf-8"))
            cls.pages[path] = parser

    def test_static_html_and_metadata(self):
        self.assertGreaterEqual(len(self.pages), 32)
        titles = []
        canonicals = []
        for path, parser in self.pages.items():
            with self.subTest(page=path.relative_to(OUTPUT)):
                self.assertIn(parser.language, ("pt-BR","en"))
                self.assertEqual(parser.headings, 1)
                self.assertEqual(parser.main, 1)
                self.assertEqual(len(parser.canonical), 1)
                self.assertEqual(set(parser.alternates), {"pt-BR","en","x-default"})
                self.assertEqual(parser.alternates[parser.language], parser.canonical[0])
                self.assertEqual(len(parser.description), 1)
                self.assertGreater(len(parser.description[0]), 25)
                titles.append("".join(parser.title))
                canonicals.extend(parser.canonical)
        self.assertEqual(len(titles), len(set(titles)))
        self.assertEqual(len(canonicals), len(set(canonicals)))

    def test_asset_fingerprints(self):
        for page in OUTPUT.rglob("*.html"):
            references = re.findall(r'assets/[^"<> ]+?\.(?:png|webp|svg|js|css)(?:\?[^"<> ]*)?', page.read_text())
            self.assertTrue(references, page)
            for reference in references:
                route = urlsplit(reference)
                fingerprint = sha256((OUTPUT / route.path).read_bytes()).hexdigest()[:20]
                self.assertEqual(route.query, f"v={fingerprint}", (page, reference))

    def test_relative_links_and_assets(self):
        for path, parser in self.pages.items():
            for url in parser.links:
                with self.subTest(page=path.relative_to(OUTPUT), link=url):
                    parsed = urlsplit(url)
                    if parsed.scheme in ("https","http","mailto") or not parsed.path:
                        continue
                    self.assertFalse(parsed.netloc, "Unexpected protocol-relative link")
                    target = (path.parent / unquote(parsed.path)).resolve()
                    self.assertTrue(target.is_relative_to(OUTPUT))
                    if target.is_dir():
                        target = target / "index.html"
                    self.assertTrue(target.is_file(), f"Broken local target: {url}")

    def test_alternate_pairs_and_sitemap(self):
        by_url = {parser.canonical[0]:parser for parser in self.pages.values()}
        for parser in self.pages.values():
            for language in ("pt-BR","en"):
                alternate = parser.alternates[language]
                self.assertIn(alternate, by_url)
                self.assertEqual(by_url[alternate].alternates[parser.language],parser.canonical[0])
        root = ET.parse(OUTPUT/"sitemap.xml").getroot()
        sitemap = {node.text for node in root.findall("{http://www.sitemaps.org/schemas/sitemap/0.9}url/{http://www.sitemaps.org/schemas/sitemap/0.9}loc")}
        self.assertEqual(sitemap, set(by_url))

    def test_legal_and_preview_routes(self):
        for route in ("privacy-policy","terms-of-use","en/privacy-policy","en/terms-of-use"):
            data=(OUTPUT/route/"index.html").read_text(encoding="utf-8")
            self.assertIn("anasampaiodev@gmail.com",data)
            self.assertIn("RPN Kit",data)
            self.assertGreater(len(data),5000)
        models=Counter(model for parser in self.pages.values() for model in parser.calculators)
        self.assertEqual(models, {model:2 for model in ("hp12c","hp12c-platinum","hp15c","ba-ii-plus","scientific-991")})
        self.assertTrue((OUTPUT/"assets/calculator/engines.js").is_file())


if __name__ == "__main__":
    unittest.main()
