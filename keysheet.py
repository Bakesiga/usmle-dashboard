#!/usr/bin/env python3
"""NBME 32 answer key, four blocks of fifty, for marking a paper against.

Letters are the corrected key: the eleven items where the source key was
wrong or blank are shown in amber. python3 keysheet.py <key.json> [out.png]
"""
import json, os, sys
from PIL import Image, ImageDraw, ImageFont
HERE=os.path.dirname(os.path.abspath(__file__))
OUT=os.path.join(HERE,"outputs","nbme"); os.makedirs(OUT,exist_ok=True)
SS=2
PAPER=(255,255,255); INK=(12,42,61); INK2=(52,86,113); MUTE=(126,142,154)
FAINT=(238,238,238); AMBER=(180,83,9)
DIDOT="/System/Library/Fonts/Supplemental/Didot.ttc"
HELV ="/System/Library/Fonts/HelveticaNeue.ttc"
def didot(s,i=0): return ImageFont.truetype(DIDOT,int(s*SS),index=i)
def helv(s,i=0):  return ImageFont.truetype(HELV, int(s*SS),index=i)
W=1080; M=62
CORRECTED={4,37,42,68,86,99,111,118,131,164,171}

def track(d,xy,t,f,fill,sp=0):
    x,y=xy
    for ch in t: d.text((x,y),ch,font=f,fill=fill); x+=d.textlength(ch,font=f)+sp*SS
def tw(d,t,f): return sum(d.textlength(c,font=f) for c in t)
def rule(d,x0,y,x1,col=(216,216,216),w=1):
    d.rectangle([x0*SS,y*SS,x1*SS,y*SS+max(1,int(w*SS))-1],fill=col)

def build(key, path=None):
    img=Image.new("RGB",(W*SS,2200*SS),PAPER); d=ImageDraw.Draw(img)
    d.rectangle([0,0,W*SS,12*SS],fill=INK)
    y=62
    track(d,(M*SS,y*SS),"NBME 32  ·  ANSWER KEY",helv(23,10),AMBER,3.4)
    y+=52
    d.text((M*SS,y*SS),"Score Sheet",font=didot(100,2),fill=INK)
    y+=130
    rule(d,M,y,W-M,INK,3); y+=26
    d.text((M*SS,y*SS),"200 questions, four blocks of fifty.",font=helv(29,10),fill=INK2)
    y+=52

    colw=(W-2*M)/4.0
    top=y
    for b in range(4):
        cx=M+b*colw
        track(d,(cx*SS,top*SS),"BLOCK %d"%(b+1),helv(21,10),AMBER,2.6)
    y=top+34
    rule(d,M,y-8,W-M,INK,2)
    rowh=27.0
    for i in range(50):
        ry=y+i*rowh
        if i%5==4 and i!=49:
            rule(d,M,ry+rowh-4,W-M,FAINT,1)
        for b in range(4):
            q=b*50+i+1
            cx=M+b*colw
            nf=helv(18,0); n=str(i+1)
            d.text(((cx+34-tw(d,n,nf)/SS)*SS,(ry+3)*SS),n,font=nf,fill=MUTE)
            hit=q in CORRECTED
            d.text(((cx+56)*SS,(ry-5)*SS),key[str(q)],font=didot(26,2),
                   fill=AMBER if hit else INK)
    y=y+50*rowh+16
    rule(d,M,y,W-M,INK,3); y+=28
    d.rectangle([M*SS,(y+7)*SS,(M+8)*SS-1,(y+15)*SS-1],fill=AMBER)
    d.text(((M+28)*SS,y*SS),"Amber marks the eleven answers corrected against the paper.",
           font=helv(25,0),fill=INK2)
    y+=46
    track(d,(M*SS,y*SS),"200 QUESTIONS",helv(24,10),AMBER,2.4)
    y+=70
    p=path or os.path.join(OUT,"nbme32-score-sheet.png")
    img.crop((0,0,W*SS,int(y*SS))).resize((W,int(y)),Image.LANCZOS).save(p,"PNG")
    return p

if __name__=="__main__":
    k=json.load(open(sys.argv[1]))
    print(build(k, sys.argv[2] if len(sys.argv)>2 else None))
