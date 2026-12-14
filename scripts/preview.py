"""Preview the public static pages at clean URLs without sending any analytics."""
from argparse import ArgumentParser
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from mimetypes import guess_type
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]


def public_files():
    for pattern in ("*.html", "*.css", "neon-landing/*.html", "assets/**/*", "sitemap.xml", "robots.txt"):
        for file in ROOT.glob(pattern):
            if file.is_file() and not file.name.startswith(".") and ROOT in file.resolve().parents:
                path = "/" + file.relative_to(ROOT).as_posix()
                yield path, file
                if file.suffix == ".html":
                    yield path[:-5], file
    yield "/", ROOT / "index.html"


class Preview(BaseHTTPRequestHandler):

    def do_HEAD(self):
        path = urlsplit(self.path).path
        file = dict(public_files()).get(path)
        if not file:
            self.send_error(404)
            return
        data = file.read_bytes()
        if path in ("/assets/telemetrydeck.min.js", "/assets/track.js"):
            data = b"/* Disabled in the local preview */"
        if file.suffix == ".html" and self.server.writer:
            url = f'href="http://127.0.0.1:{self.server.writer}/'.encode()
            data = data.replace(b'href="https://kingsleywriter.com/', url)
        self.send_response(200)
        self.send_header("Content-Type", guess_type(file.name)[0] or "application/octet-stream")
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Security-Policy", "connect-src 'self'")
        self.send_header("X-Robots-Tag", "noindex, nofollow")
        self.end_headers()
        return data

    def do_GET(self):
        data = self.do_HEAD()
        if data:
            self.wfile.write(data)


if __name__ == "__main__":
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("--port", type=int, default=4322)
    parser.add_argument("--writer", type=int, help="Link to the Kingsley Writer preview on this port")
    args = parser.parse_args()
    with ThreadingHTTPServer(("127.0.0.1", args.port), Preview) as server:
        server.writer = args.writer
        print(f"Local: http://127.0.0.1:{server.server_port}/", flush=True)
        server.serve_forever()
