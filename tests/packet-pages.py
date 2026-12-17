"""Compare browser-generated packets to the original PDFs (local QA fixtures only)."""
from pathlib import Path
import json,fitz
from PIL import Image,ImageChops,ImageStat,ImageDraw
D=Path(__file__).resolve().parents[1]
m=json.loads((D/'assets/print-manifest.json').read_text())
fixtures=Path('/tmp/winter-v6-sources')
sources={s['key']:fitz.open(fixtures/s['filename']) for s in m['sources']}
thumbs=[];report=[]
for day in m['lessons']:
 n=day['number'];packet=fitz.open(f'/tmp/winter-v6-day{n}.pdf');assert len(packet)==1+len(day['pages'])
 assert len(fitz.open(D/day['worksheet']))==1
 for index,(key,original) in enumerate(day['pages'],1):
  a=sources[key][original-1].get_pixmap(matrix=fitz.Matrix(1,1),colorspace=fitz.csGRAY)
  b=packet[index].get_pixmap(matrix=fitz.Matrix(1,1),colorspace=fitz.csGRAY)
  ia=Image.frombytes('L',[a.width,a.height],a.samples);ib=Image.frombytes('L',[b.width,b.height],b.samples)
  assert ia.size==ib.size
  error=ImageStat.Stat(ImageChops.difference(ia,ib)).mean[0]
  ink_a=255-ImageStat.Stat(ia).mean[0];ink_b=255-ImageStat.Stat(ib).mean[0]
  assert 0.85 < ink_b/ink_a < 1.15,(n,key,original,ink_a,ink_b)
  assert error<3,(n,key,original,error)
  report.append(dict(day=n,packetPage=index+1,source=key,sourcePage=original,meanPixelError=round(error,3)))
  im=ib.convert('RGB');im.thumbnail((240,340));tile=Image.new('RGB',(260,370),'white');tile.paste(im,((260-im.width)//2,22));ImageDraw.Draw(tile).text((8,4),f'Day {n} / packet {index+1}: {key} p{original}',fill='black');thumbs.append(tile)
allpdf=fitz.open('/tmp/winter-v6-all.pdf');assert len(allpdf)==23
# Compare the combined book, including duplex separators, to each individual day.
page=0
for day in m['lessons']:
 p=fitz.open(f'/tmp/winter-v6-day{day["number"]}.pdf')
 for sheet in p:
  a=sheet.get_pixmap(colorspace=fitz.csGRAY);b=allpdf[page].get_pixmap(colorspace=fitz.csGRAY)
  assert a.samples==b.samples;page+=1
 if day['number']<5 and page%2:
  assert not allpdf[page].get_text() and not allpdf[page].get_images();page+=1
montage=Image.new('RGB',(260*4,370*4),'#ddd')
for i,t in enumerate(thumbs):montage.paste(t,((i%4)*260,(i//4)*370))
montage.save('/tmp/winter-v6-packet-pages.png')
print(json.dumps(dict(passed=True,originalPages=len(report),combinedPages=len(allpdf),pages=report),indent=2))
