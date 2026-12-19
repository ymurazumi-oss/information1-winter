"""Check physical source scale and page geometry in generated PDFs."""
from pathlib import Path
import base64,io,json,re
import fitz,numpy as np
from PIL import Image
from lxml import html
D=Path(__file__).resolve().parents[1]
manifest=json.loads((D/'private/print/scale-manifest.json').read_text())
scale=manifest['scale_mm_per_source_pixel'];assert scale==.18
count=0
for n in [1,2]:
 doc=html.parse(str(D/f'private/lesson{n}-paper.html'))
 images=doc.xpath('//img');assert len(doc.xpath('//section[@class="page"]'))==4
 for el in images:
  im=Image.open(io.BytesIO(base64.b64decode(el.get('src').split(',')[1])))
  width=float(re.search(r'width:([\d.]+)mm',el.get('style'))[1])
  assert abs(width/im.width-scale)<1e-6
  a=np.array(im.convert('L'));assert not (a[:2]<180).any() and not (a[-2:]<180).any(),el.get('data-source')
 pdf=fitz.open(D/f'output/pdf/lesson{n}-paper.pdf');assert len(pdf)==4
 for p in pdf:
  assert abs(p.rect.width-595.276)<.5 and abs(p.rect.height-841.89)<.5
  boxes=[]
  for im in p.get_image_info():
   rect=fitz.Rect(im['bbox']);sx=rect.width/im['width']*25.4/72;sy=rect.height/im['height']*25.4/72
   # Chromium rounds printed image dimensions to CSS pixels (0.75 pt).
   assert abs(rect.width-im['width']*scale*72/25.4)<.8 and abs(rect.height-im['height']*scale*72/25.4)<.8,(n,sx,sy)
   assert rect.x0>=33 and rect.y0>=33 and rect.x1<=562 and rect.y1<=810
   assert all((rect & prev).get_area()<.1 for prev in boxes)
   boxes.append(rect);count+=1
  for b in p.get_text('blocks'):
   r=fitz.Rect(b[:4]);assert r.y0>=30 and r.y1<=832
   assert all((r & img).get_area()<.1 for img in boxes),(n,p.number,b)
 assert len(images)==sum(len(p.get_image_info())for p in pdf)
for stem,pages in [('supplements',5),('solutions',5),('glossary',2)]:
 assert len(fitz.open(D/f'output/pdf/{stem}.pdf'))==pages
assert count==15
print('PASS: 15 source excerpts at 0.180 mm/pixel in both axes; no cropped glyphs at horizontal cuts, image overlap, text-image overlap, or unexpected page breaks; A4 4+4 pages.')
