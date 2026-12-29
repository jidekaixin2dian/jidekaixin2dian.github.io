"""Build only additional Chinese glyphs, keeping the original JK Text file stable.

python scripts/subset-extra.py path/to/noto-sc.ttf
Requires fonttools[woff]. Source and license in fonts/NOTICE.md.
"""
from pathlib import Path
import sys
from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

root = Path(__file__).resolve().parents[1]
base = TTFont(root / "fonts/jk-text.woff2").getBestCmap()
content = "".join(f.read_text(encoding="utf-8") for f in root.iterdir() if f.suffix in {".html", ".js"})
extra = {ord(c) for c in content if 0x3000 <= ord(c) <= 0x9fff} - set(base)
font = TTFont(sys.argv[1], recalcTimestamp=False)
missing = extra - set(font.getBestCmap())
if missing:
    raise ValueError(f"Missing characters: {missing}")

options = subset.Options()
options.layout_features = ["*"]
options.name_IDs = ["*"]
options.name_languages = ["*"]
worker = subset.Subsetter(options=options)
worker.populate(unicodes=extra)
worker.subset(font)
instantiateVariableFont(font, {"wght": (400, 800)}, inplace=True)
names = {1: "JK Extra", 3: "JKExtra-PortfolioSubset-1", 4: "JK Extra", 6: "JKExtra", 16: "JK Extra", 25: "JKExtra"}
for record in font["name"].names:
    if record.nameID in names:
        record.string = names[record.nameID].encode(record.getEncoding())
font.flavor = "woff2"
font.save(root / "fonts/jk-extra.woff2")
print(f"Added {len(extra)} glyphs.")
