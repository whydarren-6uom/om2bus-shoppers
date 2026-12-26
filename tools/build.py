"""Render a standalone preview using only the Python standard library."""
from hashlib import sha256
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PREVIEW = ROOT / 'work' / 'preview'
PAGES = ('index.html', 'om2bus.html', 'shoppers.html')
ASSETS = ('site.css', 'site.js', 'om2bus-icon.png', 'om2bus-touch-icon.png',
          'shoppers-icon.png', 'shoppers-touch-icon.png', 'share-home.jpg',
          'share-om2bus.jpg', 'share-shoppers.jpg')


def render():
    origin = 'https://' + (ROOT / 'CNAME').read_text().strip()
    version = sha256((ROOT / 'site.css').read_bytes()).hexdigest()[:12]
    js_version = sha256((ROOT / "site.js").read_bytes()).hexdigest()[:12]
    urls = []
    result = {}
    for name in PAGES:
        url = origin + '/' + ('' if name == 'index.html' else name)
        urls.append(url)
        template = ROOT / 'tools' / 'templates' / (name + '.in')
        html = template.read_text(encoding='utf-8').replace('{{canonical}}', url)
        html = html.replace('{{css_hash}}', version).replace('{{js_hash}}', js_version)
        if '{{' in html or 'noindex' in html.lower():
            raise ValueError('Check template placeholders and indexing in ' + name)
        result[name] = html
    entries = ''.join(f'  <url><loc>{url}</loc></url>\n' for url in urls)
    result['sitemap.xml'] = (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        + entries + '</urlset>\n')
    result['robots.txt'] = f'User-agent: *\nDisallow:\n\nSitemap: {origin}/sitemap.xml\n'
    return {name: value.encode('utf-8') for name, value in result.items()}


if __name__ == '__main__':
    files = render()
    PREVIEW.mkdir(parents=True, exist_ok=True)
    for name in ASSETS:
        (PREVIEW / name).write_bytes((ROOT / name).read_bytes())
    for name, data in files.items():
        if name in PAGES:
            data = data.replace(b'</head>', b'<meta name="robots" content="noindex">\n</head>')
        (PREVIEW / name).write_bytes(data)
    print(PREVIEW)
