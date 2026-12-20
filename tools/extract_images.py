"""List image-heavy slides per deck and extract their pictures.
Usage: python extract_images.py <ppt_dir> <out_dir> [<docx> ...]
For each .pptx: a slide counts as image-heavy when it has pictures and little text (< 25 words).
Writes <out_dir>/<deck>/slideNN_k.<ext> and prints a summary. Also extracts all images from given .docx files.
"""
import os, re, sys, zipfile, posixpath

ppt_dir, out = sys.argv[1], sys.argv[2]
os.makedirs(out, exist_ok=True)

def deck_key(name):
    return name.split(" - ")[0].replace(" ", "_")

for fn in sorted(os.listdir(ppt_dir)):
    if not fn.endswith(".pptx"):
        continue
    key = deck_key(fn)
    z = zipfile.ZipFile(os.path.join(ppt_dir, fn))
    slides = sorted([n for n in z.namelist() if re.match(r"ppt/slides/slide\d+\.xml$", n)],
                    key=lambda n: int(re.findall(r"\d+", n)[-1]))
    heavy = []
    for s in slides:
        num = int(re.findall(r"\d+", s)[-1])
        xml = z.read(s).decode("utf8", "ignore")
        words = len(" ".join(re.findall(r"<a:t>([^<]*)</a:t>", xml)).split())
        rels = z.read(s.replace("slides/", "slides/_rels/") + ".rels").decode("utf8", "ignore")
        pics = [t for t in re.findall(r'Target="([^"]+)"', rels) if "/media/" in t]
        pics = [p for p in pics if p.lower().rsplit(".", 1)[-1] in ("png", "jpg", "jpeg", "gif", "bmp", "emf", "wmf", "tif", "tiff")]
        if pics and words < 25:
            heavy.append(num)
            d = os.path.join(out, key); os.makedirs(d, exist_ok=True)
            for k, p in enumerate(pics):
                src = posixpath.normpath(posixpath.join("ppt/slides", p))
                ext = p.rsplit(".", 1)[-1].lower()
                with open(os.path.join(d, "slide%02d_%d.%s" % (num, k, ext)), "wb") as fh:
                    fh.write(z.read(src))
    print("%-8s %3d slides, %2d image-heavy: %s" % (key, len(slides), len(heavy), heavy))

for docx in sys.argv[3:]:
    z = zipfile.ZipFile(docx)
    base = os.path.splitext(os.path.basename(docx))[0].replace(" ", "_")
    d = os.path.join(out, base); os.makedirs(d, exist_ok=True)
    media = [n for n in z.namelist() if n.startswith("word/media/")]
    for n in media:
        with open(os.path.join(d, os.path.basename(n)), "wb") as fh:
            fh.write(z.read(n))
    print("%-30s %d images" % (base, len(media)))
