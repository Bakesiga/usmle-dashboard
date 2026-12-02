#!/usr/bin/env python3
"""Render a Carey Coombs night sheet.

The plan is derived from js/data.js every run, so there is no plan file to go
stale or get cleared. Usage:  python3 sheet.py <day 1-10> [outfile]

Sheet copy rule, set by Allan: kicker, system title, column label, rows, count.
No sentences explaining how the list was built, no section headings.
"""
import json, os, re, subprocess, sys
from PIL import Image, ImageDraw, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
OUT  = os.path.join(HERE, "outputs", "nbme")
SS   = 2
PAPER=(255,255,255); INK=(12,42,61); INK2=(52,86,113); MUTE=(126,142,154)
RULE=(216,216,216); FAINT=(236,236,236); DOTOFF=(231,231,231); AMBER=(180,83,9)
DIDOT="/System/Library/Fonts/Supplemental/Didot.ttc"
HELV ="/System/Library/Fonts/HelveticaNeue.ttc"
def didot(s,i=0): return ImageFont.truetype(DIDOT,int(s*SS),index=i)
def helv(s,i=0):  return ImageFont.truetype(HELV, int(s*SS),index=i)

DN={"path":"Pathology","physio":"Physiology","anat":"Anatomy and Embryology",
    "micro":"Microbiology","pharm":"Pharmacology",
    "behav":"Biostats and Behavioural",
    "biochem":"Biochemistry and Nutrition","histo":"Histology and Cell biology",
    "imm":"Immunology","genetics":"Genetics"}
# day -> (title, systems, part, slice)
PLAN=[("Cardiovascular",["cvs"],None,None),
      ("Respiratory & Renal",["resp-renal"],"1/2",(0,8)),
      ("Respiratory & Renal",["resp-renal"],"2/2",(8,16)),
      ("Blood & Immune",["blood-imm"],None,None),
      ("Reproductive & Endocrine",["repro-endo"],None,None),
      ("Neuro & Behavioural",["neuro-behav"],"1/2",(0,7)),
      ("Neuro & Behavioural",["neuro-behav"],"2/2",(7,13)),
      ("Musculoskeletal & Skin  +  Gastrointestinal",["msk-skin","gi"],None,None),
      ("Multisystem",["multi"],"1/2",(0,10)),
      ("Multisystem",["multi"],"2/2",(10,20))]
DATES=["Monday 16 November","Tuesday 17 November","Wednesday 18 November",
       "Thursday 19 November","Friday 20 November","Monday 23 November",
       "Tuesday 24 November","Wednesday 25 November","Thursday 26 November",
       "Friday 27 November"]
BAR=7

def load():
    src=open(os.path.join(HERE,"js","data.js"),encoding="utf-8").read()
    js="const window={};"+src+";JSON.stringify(Object.values(window).find(v=>v&&v.map&&v.map.nbme28))"
    o=json.loads(subprocess.run(["node","-e","console.log(eval("+json.dumps(js)+"))"],
                                capture_output=True,text=True,check=True).stdout)
    return o["map"]["nbme28"], o["disc"]["nbme28"], o["missed"]["nbme28"]

def track(d,xy,t,f,fill,sp=0):
    x,y=xy
    for ch in t: d.text((x,y),ch,font=f,fill=fill); x+=d.textlength(ch,font=f)+sp*SS
def tw(d,t,f): return sum(d.textlength(c,font=f) for c in t)
def rule(d,x0,y,x1,col=RULE,w=1):
    d.rectangle([x0*SS,y*SS,x1*SS,y*SS+max(1,int(w*SS))-1],fill=col)

W=1080; M=62
def build(day, out=None):
    m,disc,missed=load(); c=missed["counts"]; S=missed["submitters"]
    title,systems,part,sl=PLAN[day-1]
    rows=[{"q":i+1,"c":c[i],"d":DN[disc[i]]} for i in range(200)
          if c[i]>=BAR and m[i] in systems]
    rows.sort(key=lambda r:(-r["c"],r["q"]))
    if sl: rows=rows[sl[0]:sl[1]]
    return _render(day,title,part,rows,S,out)

def _render(day,title,part,rows,S,out):
    img=Image.new("RGB",(W*SS,2400*SS),PAPER); d=ImageDraw.Draw(img)
    d.rectangle([0,0,W*SS,12*SS],fill=INK)
    y=62
    track(d,(M*SS,y*SS),"TONIGHT  ·  DAY %d OF 10"%day,helv(23,10),AMBER,3.4)
    y+=52
    sz=92
    while sz>42 and tw(d,title,didot(sz,2))>(W-2*M-(96 if part else 0))*SS: sz-=2
    ft=didot(sz,2)
    d.text((M*SS,(y+(92-sz))*SS),title,font=ft,fill=INK)
    if part:
        d.text((M*SS+tw(d,title,ft)+20*SS,(y+(92-sz)+sz-40)*SS),
               "part "+part,font=helv(26,0),fill=MUTE)
    y+=124
    d.text((M*SS,y*SS),DATES[day-1],font=helv(30,10),fill=INK2); y+=42
    d.text((M*SS,y*SS),"8 pm Central  ·  5 am East Africa",font=helv(27,0),fill=MUTE)
    y+=58
    rule(d,M,y,W-M,INK,3); y+=28
    track(d,(M*SS,y*SS),"HOW MANY OF US MISSED IT",helv(22,10),MUTE,2.6)
    y+=44
    for i,q in enumerate(rows):
        blk=(q["q"]-1)//50+1; num=(q["q"]-1)%50+1
        d.text((M*SS,(y+6)*SS),"Block %d"%blk,font=helv(25,0),fill=MUTE)
        d.text(((M+128)*SS,(y-6)*SS),"Q%d"%num,font=didot(50,2),fill=INK)
        u=250.0/S; g=max(4,round(u*0.36)); ds=max(7,round(u)-g)
        yy=y+10+(16-ds)//2
        for k in range(S):
            xx=(M+262+k*(ds+g))*SS
            d.rectangle([xx,yy*SS,xx+ds*SS-1,(yy+ds)*SS-1],
                        fill=AMBER if k<q["c"] else DOTOFF)
        d.text(((M+530)*SS,(y+4)*SS),"%d/%d"%(q["c"],S),font=helv(28,10),
               fill=AMBER if q["c"]>=9 else INK2)
        # The discipline column is fixed, so shrink the longest labels rather
        # than let them run off the right edge.
        dsz=27
        while dsz>19 and tw(d,q["d"],helv(dsz,0))>(W-M-(M+640))*SS: dsz-=1
        d.text(((M+640)*SS,(y+6+(27-dsz)//2)*SS),q["d"],font=helv(dsz,0),fill=INK)
        y+=72
        if i<len(rows)-1: rule(d,M,y-18,W-M,FAINT,2)
    y+=10
    rule(d,M,y,W-M,INK,3); y+=28
    track(d,(M*SS,y*SS),"%d QUESTIONS"%len(rows),helv(24,10),AMBER,2.4)
    y+=72
    os.makedirs(OUT,exist_ok=True)
    p=out or os.path.join(OUT,"nbme28-day%d.png"%day)
    img.crop((0,0,W*SS,int(y*SS))).resize((W,int(y)),Image.LANCZOS).save(p,"PNG")
    return p,len(rows)

def build_list(day, title, qs, out=None, part=None):
    """Render an explicit question list, for a night shaped by discipline
    rather than by system. qs is a list of question numbers, 1 to 200."""
    m,disc,missed=load(); c=missed["counts"]; S=missed["submitters"]
    rows=[{"q":q,"c":c[q-1],"d":DN[disc[q-1]]} for q in qs]
    rows.sort(key=lambda r:(-r["c"],r["q"]))
    return _render(day,title,part,rows,S,out)

if __name__=="__main__":
    p,n=build(int(sys.argv[1]), sys.argv[2] if len(sys.argv)>2 else None)
    print(p,n)
