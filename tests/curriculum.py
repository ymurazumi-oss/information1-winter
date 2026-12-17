from pathlib import Path
import json, csv
from lxml import html
D=Path(__file__).resolve().parents[1]
c=json.loads((D/'assets/course-data.json').read_text());manifest=json.loads((D/'assets/print-manifest.json').read_text())
assert len(c['lessons'])==5
assert [len(x['units'])for x in c['lessons']]==[5,4,4,4,4]
assert [x['category']for x in c['lessons']]==['非プログラミング']*2+['プログラミング']*3
assert all(sum(n for _,n in l['timing'])==90 for l in c['lessons'])
assert [u['id']for u in c['lessons'][2]['units']]==['notation','assign','chain','branch']
assert [u['id']for u in c['lessons'][3]['units']]==['sum','array','index','array-total']
assert [u['id']for u in c['lessons'][4]['units']]==['review','P01','group','P02']
assert len(c['practice']['units'])==17
ids=[u['id']for l in c['lessons']+[c['practice']]for u in l['units']];assert len(ids)==len(set(ids))
for l in c['lessons']:
 page=html.fromstring((D/f'lesson{l["number"]}.html').read_text());embedded=json.loads(page.get_element_by_id('lesson-data').text)
 assert embedded==l
 for u in l['units']:
  assert u['intro'] and u['prompt'] and u['answer']
  if u['type']=='quiz':assert 0<=u['correct']<len(u['options'])
  if u['type']=='past':assert u['packPages'] and all(2<=p<=1+len(l['packet'])for p in u['packPages'])
 assert l['packet']==manifest['lessons'][l['number']-1]['pages']
for p in D.glob('*.html'):
 doc=html.fromstring(p.read_text())
 for url in doc.xpath('//@href|//@src'):
  if url.startswith(('http:','https:','#','mailto:','data:')):continue
  target=D/url.split('#')[0].split('?')[0];assert target.exists(),(p,url)
 assert '授業を選ぶ'not in doc.text_content() and '完了'not in doc.text_content()
print(json.dumps(dict(passed=True,lessons=5,minutesPerLesson=90,classUnits=21,homeworkUnits=17,relativeLinks=True)))
