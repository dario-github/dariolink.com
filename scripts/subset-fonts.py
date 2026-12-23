"""Cut the page fonts down to the characters the site uses.

    pip install fonttools brotli
    python scripts/subset-fonts.py <NotoSerifSC.ttf> <STIXTwoText.ttf>

Both sources are variable fonts from Google Fonts (SIL Open Font License 1.1).
Run it again after adding new Chinese characters; `npm test` fails if one is missing.
"""
import glob
import io
import re
import sys
from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

song, stix = sys.argv[1:3]
ARTICLES = "src/data/articles.ts"  # loaded on article pages only, so its extra characters get their own files
text = "".join(open(p, encoding="utf-8").read() for p in sorted(glob.glob("src/**/*.ts*", recursive=True)) if p != ARTICLES)
articles = open(ARTICLES, encoding="utf-8").read()
han = {ord(c) for c in text if ord(c) >= 0x3000} | {ord(c) for c in "，。；：、（）　｜→↓"}
extra = {ord(c) for c in articles if ord(c) >= 0x3000} - han
bold = {ord(c) for h in re.findall(r'h: "([^"]*)"|\["([^"]*)"', articles) for c in "".join(h)} & extra
latin = set(range(0x20, 0x7F)) | set(range(0xA0, 0x100)) | {ord(c) for c in "–—‘’“”…·"}


def cut(src, dst, chars, weight):
    font = TTFont(src)
    axes = {a.axisTag: a.defaultValue for a in font["fvar"].axes}
    axes["wght"] = weight
    font = instantiateVariableFont(font, axes)
    opts = subset.Options()
    opts.layout_features = ["kern", "lnum", "tnum", "locl", "mark"]
    opts.flavor = "woff2"
    s = subset.Subsetter(opts)
    s.populate(unicodes=chars)
    s.subset(font)
    font.flavor = "woff2"
    font.save(dst)
    missing = [chr(c) for c in sorted(chars) if c not in font.getBestCmap()]
    print(dst, len(font.getBestCmap()), "missing:", "".join(missing))


cut(song, "src/fonts/song-500.woff2", han, 500)
cut(song, "src/fonts/song-900.woff2", han, 900)
cut(song, "src/fonts/text-500.woff2", extra, 500)
cut(song, "src/fonts/text-900.woff2", bold, 900)
cut(stix, "src/fonts/stix-400.woff2", latin, 400)
cut(stix, "src/fonts/stix-700.woff2", latin, 700)
io.open("src/fonts/charset-text.txt", "w", encoding="utf-8").write("".join(chr(c) for c in sorted(extra)) + "\n")
io.open("src/fonts/charset.txt", "w", encoding="utf-8").write("".join(chr(c) for c in sorted(han)) + "\n")
