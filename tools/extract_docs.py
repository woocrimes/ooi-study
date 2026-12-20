"""Extract text from the course PDFs/DOCX into notes/docs/*.md. Usage: python extract_docs.py <src_root> <out_dir>"""
import os, sys, glob
from pypdf import PdfReader
import docx

src, out = sys.argv[1], sys.argv[2]
os.makedirs(out, exist_ok=True)
files = glob.glob(os.path.join(src, "*.pdf")) + glob.glob(os.path.join(src, "*.docx")) + glob.glob(os.path.join(src, "PPT", "*.pdf"))
for f in files:
    base = os.path.splitext(os.path.basename(f))[0]
    lines = ["# " + base, ""]
    if f.lower().endswith(".pdf"):
        for i, p in enumerate(PdfReader(f).pages, 1):
            lines += ["## Pagina %d" % i, (p.extract_text() or "").strip(), ""]
    else:
        d = docx.Document(f)
        lines += [p.text for p in d.paragraphs if p.text.strip()]
        for t in d.tables:
            for r in t.rows:
                lines.append(" | ".join(c.text.strip().replace("\n", " / ") for c in r.cells))
    name = base.replace(" ", "_").replace("&", "en")
    with open(os.path.join(out, name + ".md"), "w", encoding="utf-8") as fh:
        fh.write("\n".join(lines))
    print("%-70s %7d chars" % (name, sum(len(l) for l in lines)))
