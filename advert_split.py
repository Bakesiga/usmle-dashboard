#!/usr/bin/env python3
"""Cut the January 2027 flyer into two images for sending.

    python3 advert_split.py

The cut falls on the full-width rule between the proof line and
"1 JANUARY TO 31 MAY", which is where the flyer already changes subject:
everything above is the offer, everything below is the course and how to
reach Allan. Nothing is redrawn, so both halves look exactly like the
poster, because they are the poster.

The rule itself is dropped rather than left on an edge. A 3px dark line
along the top or bottom of an image reads as a stray border; the cut now
does the job the rule was doing.
"""
import os, sys
from PIL import Image
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import advert as A

PAD = 30          # white kept below the last line and above the first


def first_rule(im):
    """y of the first full-width heavy rule below the dark ink field.

    Finding it by starting a quarter of the way down was a bug waiting
    to happen: every row inside the navy field is dark across the full
    width, so as soon as the field grew past that mark the scan matched
    the field itself and the cut landed in the middle of the portrait.
    Wait for the white middle to begin, then take the first dark line
    after it. That holds however deep the field gets.
    """
    px = im.load(); W, H = im.size
    xs = list(range(120, W-120, 20)); n = len(xs)
    def dark(p):  return p[0] < 90 and p[1] < 90 and p[2] < 110
    def paper(p): return p[0] > 230 and p[1] > 230 and p[2] > 230
    in_body = False
    for y in range(H - 300):
        row = [px[x, y] for x in xs]
        if not in_body:
            in_body = sum(1 for q in row if paper(q)) >= n - 2
            continue
        if sum(1 for q in row if dark(q)) >= n - 3:
            return y
    raise SystemExit("no full-width rule found: has the layout changed?")


def save_pair(im, stem):
    """PNG to keep, JPEG to send.

    WhatsApp re-encodes everything to JPEG whichever format you hand it,
    and it does so with 4:2:0 chroma, which smears coloured type: the
    coral on navy is exactly the case that suffers. Writing the JPEG
    here at quality 95 with 4:4:4 chroma means WhatsApp starts from a
    clean file instead of making that decision for us.
    """
    im.save(stem + ".png", "PNG")
    im.save(stem + ".jpg", "JPEG", quality=95, subsampling=0, optimize=True)
    return stem + ".png", stem + ".jpg"


def build():
    src = A.build()
    im  = Image.open(src).convert("RGB")
    W, H = im.size
    y = first_rule(im)
    stem = os.path.join(A.OUT, "usmle-january-2027")
    out = []
    out += save_pair(im, stem)                                  # whole poster
    out += save_pair(im.crop((0, 0, W, y - PA_TOP)), stem + "-1")
    out += save_pair(im.crop((0, y + PAD, W, H)),    stem + "-2")
    return out


PA_TOP = 14       # the rule is 3px; clear it on the upper side too


if __name__ == "__main__":
    for p in build():
        print(p, Image.open(p).size)
