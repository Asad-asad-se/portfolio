"""Dependency-free smoke checks for the static portfolio. Run from any directory."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit
from xml.etree import ElementTree

ROOT = Path(__file__).resolve().parents[1]
PAGES = ("index.html", "work.html", "about.html", "contact.html", "privacy.html", "404.html")


class Page(HTMLParser):
    def __init__(self, path):
        super().__init__(convert_charrefs=True)
        self.path = path
        self.ids = []
        self.references = []
        self.headings = 0
        self.main = 0
        self.images = []
        self.viewport = False
        self.feed(path.read_text(encoding="utf-8"))

    def handle_starttag(self, tag, attributes):
        attrs = dict(attributes)
        if "id" in attrs:
            self.ids.append(attrs["id"])
        self.headings += tag == "h1"
        self.main += tag == "main"
        for key in ("href", "src"):
            if attrs.get(key):
                self.references.append(attrs[key])
        if tag == "img":
            self.images.append(attrs)
        if tag == "meta" and attrs.get("name") == "viewport":
            self.viewport = True


def main():
    pages = {ROOT / name: Page(ROOT / name) for name in PAGES}
    errors = []
    checks = 0
    for path, page in pages.items():
        if len(page.ids) != len(set(page.ids)):
            errors.append(f"{path.name}: duplicate IDs")
        if (page.headings, page.main) != (1, 1):
            errors.append(f"{path.name}: expected one h1 and one main")
        if not page.viewport:
            errors.append(f"{path.name}: missing responsive viewport")
        for img in page.images:
            if not img.get("alt") or not img.get("width") or not img.get("height"):
                errors.append(f"{path.name}: image lacks alt text or dimensions: {img.get('src')}")
        for ref in page.references:
            uri = urlsplit(ref)
            if uri.scheme or uri.netloc:
                continue
            if uri.path.startswith("/"):
                target = ROOT / unquote(uri.path.lstrip("/"))
            elif uri.path:
                target = path.parent / unquote(uri.path)
            else:
                target = path
            target = target.resolve()
            checks += 1
            if not target.exists():
                errors.append(f"{path.name}: missing local resource {ref}")
            elif uri.fragment and target.suffix == ".html":
                target_page = pages.get(target) or Page(target)
                if unquote(uri.fragment) not in target_page.ids:
                    errors.append(f"{path.name}: missing anchor {ref}")
    try:
        ElementTree.parse(ROOT / "sitemap.xml")
    except (OSError, ElementTree.ParseError) as error:
        errors.append(f"sitemap.xml: {error}")
    if errors:
        for error in errors:
            print(f"FAIL: {error}")
        raise SystemExit(1)
    print(f"PASS: {len(pages)} pages, {checks} local references, accessibility basics and sitemap.")


if __name__ == "__main__":
    main()
