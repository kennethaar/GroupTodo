"""Put Noto Sans into GroupToDo-Exporter.html (#543): regular and bold, cut to
Latin letters and common signs, squeezed (raw deflate) and as base64, between
`const NOTO = {` and `};`. Needs fontTools (pip install fonttools) and the two
Noto Sans .ttf files; give their folder, default /usr/share/fonts/truetype.

    python docs/exporter-fonts.py [font folder]
"""
import base64, os, re, subprocess, sys, tempfile, zlib

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = sys.argv[1] if len(sys.argv) > 1 else "/usr/share/fonts/truetype"
RANGES = ("U+0020-007E,U+00A0-024F,U+0300-036F,U+2000-206F,U+20A0-20CF,U+2100-215F,U+2190-21FF,"
          "U+2212,U+2215,U+2219,U+221E,U+2248,U+2260,U+2264,U+2265,U+25A0-25FF,U+2713,U+2714,U+2717,U+FFFD")
out = {}
with tempfile.TemporaryDirectory() as tmp:
    for w in ("Regular", "Bold"):
        dst = os.path.join(tmp, f"NotoSans-{w}.ttf")
        subprocess.run([sys.executable, "-m", "fontTools.subset", os.path.join(SRC, f"NotoSans-{w}.ttf"),
                        "--unicodes=" + RANGES, "--layout-features=*", "--output-file=" + dst], check=True)
        c = zlib.compressobj(9, zlib.DEFLATED, -15)
        data = open(dst, "rb").read()
        out[f"NotoSans-{w}.ttf"] = base64.b64encode(c.compress(data) + c.flush()).decode()
page = os.path.join(ROOT, "GroupToDo-Exporter.html")
html = open(page, encoding="utf-8").read()
body = ",\n".join(f'"{k}": "{v}"' for k, v in out.items())
html, n = re.subn(r"const NOTO = \{.*?\};", lambda m: "const NOTO = {\n" + body + "\n};", html, count=1, flags=re.S)
assert n == 1, "const NOTO = {...}; not found"
open(page, "w", encoding="utf-8", newline="\n").write(html)
print("fonts in", page, {k: len(v) for k, v in out.items()})
