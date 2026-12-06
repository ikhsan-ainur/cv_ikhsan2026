from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, unquote

ROOT = Path(__file__).resolve().parent.parent
PAGES = ['index.html', 'pengalaman.html', 'proyek.html', 'prestasi.html']
class Page(HTMLParser):
    def __init__(self):
        super().__init__(); self.ids = []; self.refs = []; self.h1 = 0; self.images = []
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if 'id' in a: self.ids.append(a['id'])
        if tag == 'h1': self.h1 += 1
        for key in ('src', 'href'):
            if a.get(key): self.refs.append(a[key])
        if tag == 'img': self.images.append(a)
parsed = {}
for name in PAGES:
    page = Page(); page.feed((ROOT/name).read_text(encoding='utf-8')); parsed[name] = page
errors = []
for name, page in parsed.items():
    if page.h1 != 1: errors.append(name + ': expected one h1')
    if len(page.ids) != len(set(page.ids)): errors.append(name + ': duplicate IDs')
    if not any('vendor/bootstrap/bootstrap.min.css' in r for r in page.refs): errors.append(name + ': missing Bootstrap')
    for img in page.images:
        if 'alt' not in img: errors.append(name + ': image has no alt')
    for ref in page.refs:
        parts = urlsplit(ref)
        if parts.scheme or parts.netloc: continue
        target = unquote(parts.path) or name
        if not (ROOT/target).is_file(): errors.append(name + ': missing ' + target)
        elif parts.fragment and target in parsed and unquote(parts.fragment) not in parsed[target].ids:
            errors.append(name + ': missing anchor ' + ref)
    print(name + ': ' + str(len(page.refs)) + ' references checked')
logos = [r for r in parsed['index.html'].refs if 'img/logo/' in r]
if len(logos) != 3: errors.append('index: expected all three matching company logos')
if errors:
    raise SystemExit('\n'.join(errors))
print('PASS: local assets, anchors, headings, image alt text, Bootstrap and three logos')
