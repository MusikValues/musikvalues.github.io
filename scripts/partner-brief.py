"""Run from the project root after pnpm build. Requires ReportLab, pypdf and Windows Times New Roman."""
from pathlib import Path
from reportlab.pdfgen import canvas
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.lib.utils import simpleSplit
from pypdf import PdfReader
import os
import json
library = json.loads(Path('dist/library.json').read_text(encoding='utf-8'))
styles = sum(entry['id'].startswith('style-') and not entry['source'].endswith('/ Index entry') for entry in library)
total = format(sum(not entry['id'].startswith('style-') for entry in library), ',')
assert styles > 0 and len(library) > styles
folder=Path('output/pdf')
folder.mkdir(exist_ok=True,parents=True)
feeds = len(json.loads(Path('src/data/news.json').read_text(encoding='utf-8'))['channels'])
fn=folder/'Musik-Values-partner-brief.pdf'
for name,file in [('Regular','times'),('Bold','timesbd')]:
    pdfmetrics.registerFont(TTFont(name,str(Path(os.environ.get('WINDIR','C:/Windows'))/'Fonts'/(file+'.ttf'))))
W,H=A4
c=canvas.Canvas(str(fn),pagesize=A4,initialFontName='Regular')
c.setTitle('Musik Values | Listening session invitation')
c.setAuthor('Musik Values')
ink='#171918'; dark='#444843'; red='#ff5939'; rust='#b73520'; mint='#69ddc3'; bg='#f7f5ee'; white='#ffffff'; green='#165947'
def box(x,y,w,h,color):
    c.setFillColor(HexColor(color));c.rect(x,H-y-h,w,h,stroke=0,fill=1)
def line(x,y,x2,y2,color,width=1):
    c.setStrokeColor(HexColor(color));c.setLineWidth(width);c.line(x,H-y,x2,H-y2)
def word(x,y,s,font='Regular',size=11,color=ink):
    c.setFillColor(HexColor(color));c.setFont(font,size);c.drawString(x,H-y,s)
def para(x,y,s,w,size=11,leading=16,color=dark,font='Regular'):
    for a in simpleSplit(s,font,size,w):
        word(x,y,a,font,size,color);y+=leading
    return y
def circle(x,y,r,color,fill=1,width=1):
    c.setLineWidth(width);c.setFillColor(HexColor(color));c.setStrokeColor(HexColor(color));c.circle(x,H-y,r,fill=fill,stroke=1-fill)
box(0,0,W,H,bg)
box(0,0,W,230,ink)
for i in range(4):line(42+i*5,43,47+i*5,32,red,2.8)
word(72,44,'Musik Values','Bold',16,white)
word(41,84,'COMMUNITY BETA    /    PARTNER INVITATION','Bold',9,mint)
word(40,128,'Help musicians find','Bold',34,bg)
word(40,164,'a source they trust.','Bold',34,bg)
word(42,202,'Six volunteers   /   15 minutes each   /   Free to join','Bold',11.4,bg)
circle(478,112,82,mint);circle(463,122,77,ink)
for i in range(24):circle(463,122,27+2.01*i,'#dcd5c1' if i%4==0 else '#848779',0,.52 if i%4==0 else .29)
circle(463,122,24,red);circle(463,122,3.8,ink)
word(42,267,'A directory for people who make music','Bold',18)
assert para(42,293,'Musik Values is an English-language website for musicians, producers and curious listeners. It brings studio interviews, performances, research and public discussions together by musical style. Each link takes the reader to the original source.',511,12.4,17.2)<362
line(42,356,553,356,'#c7c9bd')
for x,a,b in [(42,str(styles),'full style guides'),(218,total,'curated links'),(389,str(feeds),'news feeds')]:
    word(x,390,a,'Bold',23,green);word(x,409,b,'Regular',10.8,dark)
line(42,428,553,428,'#c7c9bd')
word(42,462,'What would participants do?','Bold',18)
for i,(a,b) in enumerate([('Choose a sound','Try a real question, such as how a dub techno producer shapes an echo, or how a bebop player phrases a solo.'),('Find a source','Open a relevant article, performance or discussion. Save the link and find it again in the same browser.'),('Tell us what was missing','Point out one confusing step or suggest a better source. We will collect task results and brief anonymous notes.')]):
    y=491+i*52
    word(42,y,'0'+str(i+1),'Bold',11,rust)
    para(73,y,a,158,11.3,15,ink,'Bold')
    assert para(239,y,b,314,11.4,14.4)<y+50
box(41,652,513,128,'#d9f3ea')
word(57,679,'Could you share the invitation with six adult volunteers?','Bold',13.7,green)
assert para(57,702,'We can run short sessions in person or online once the beta link is available. You can forward the invitation directly. We do not need a contact list, a budget, music uploads or recording equipment.',477,11.5,14.5,ink)<754
word(57,765,'In return, we will send a short report and a reading list for your group.','Bold',10.7,green)
word(42,808,'Interested? Reply to the sender to arrange a 15-minute walkthrough.','Bold',10.6)
c.save()
p=PdfReader(str(fn));txt=p.pages[0].extract_text();assert len(p.pages)==1 and total in txt and '15-minute' in txt
fonts = [str(f.get_object()['/BaseFont']) for f in p.pages[0]['/Resources']['/Font'].get_object().values()]
assert fonts and all('TimesNewRoman' in font for font in fonts)
print(fn,total,fonts)
