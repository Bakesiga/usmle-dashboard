#!/usr/bin/env python3
"""Generate the Zoom recording share list for a given class date.

The list is NOT simply everyone on data/allowlist.json. A student can hold
dashboard access and still be off the recording list, so the exclusions live
in the allowlist itself rather than in someone's notes:

  nbme: true               entitled to the NBME phase, which is paid for by
                           the month. From NBME_FROM onward a recording is
                           only shared with students who hold this
  shareRecordings: false   never share new recordings with this student
  recordingsPaused: true   recordings locked on the dashboard, so no sharing
  accessFrom: "YYYY-MM-DD"  entitlement starts on that date; recordings from
                           before it are not shared, matching the dashboard gate
  accessUntil: "YYYY-MM-DD" entitlement ends on that date, inclusive
  paidThrough: "YYYY-MM-DD" paid up to and including that date. From DEC_FROM
                           this, not nbme, is the gate: December is a fresh
                           subscription and a December recording goes only to
                           students who have paid for December
  shareFrom: "YYYY-MM-DD"  overrides accessFrom for this list only. Use it
                           when the dashboard entitlement and the live
                           recording entitlement start on different dates, as
                           for a student who bought an old block of recordings
                           outright but joined the live phase much later.
                           Without it, opening an old block on the dashboard
                           would silently add them to tonight's share.

Usage:  python3 share_list.py [YYYY-MM-DD]     (defaults to today)
"""
import json, os, sys, datetime

HERE = os.path.dirname(os.path.abspath(__file__))

# The host owns the recording; adding self errors in the Zoom share panel.
HOST = "allanbakesiga@gmail.com"

# The NBME phase is a separate subscription. A recording on or after this
# date is a corrections class and goes only to students who paid for it.
#
# Standing rule, set by Allan on 4 Nov 2026: from here on the routine
# recording share list is exactly the Carey Coombs class, nobody else. That
# is what this date plus the nbme flag already produces, so the roster lives
# in one place. Add somebody to the phase and they start getting recordings;
# take the flag away and they stop. The "November Class" tab of the payment
# tracker is the same roster in spreadsheet form.
NBME_FROM = "2026-11-01"

# December is a new month and a new subscription, so November's roster does
# not carry over. Standing rule, set by Allan on 2 Dec 2026: "only those who
# have paid got December". From this date the gate is paidThrough, which
# mirrors the Amount Paid column of the December tab of the payment tracker.
# A student keeps nbme: true for the November history and still drops off
# tonight's list until their December payment is recorded.
DEC_FROM = "2026-12-01"


def build(date):
    doc = json.load(open(os.path.join(HERE, "data", "allowlist.json")))
    send, skip = [], []
    for r in doc["students"]:
        e = r["email"]
        if e == HOST:
            skip.append((e, "host, owns the recording"))
        elif r.get("shareRecordings") is False:
            skip.append((e, "shareRecordings: false"))
        elif r.get("recordingsPaused"):
            skip.append((e, "recordingsPaused: true"))
        elif (r.get("shareFrom") or r.get("accessFrom")) and (r.get("shareFrom") or r["accessFrom"]) > date:
            field = "shareFrom" if r.get("shareFrom") else "accessFrom"
            skip.append((e, "%s %s, not yet entitled" % (field, r.get("shareFrom") or r["accessFrom"])))
        elif r.get("accessUntil") and r["accessUntil"] < date:
            skip.append((e, "accessUntil %s" % r["accessUntil"]))
        elif date >= DEC_FROM and not (r.get("paidThrough") and r["paidThrough"] >= date):
            skip.append((e, "no December payment on record"
                         if not r.get("paidThrough")
                         else "paidThrough %s" % r["paidThrough"]))
        elif date >= NBME_FROM and not r.get("nbme"):
            skip.append((e, "no November payment, NBME phase"))
        else:
            send.append(e)
    return send, skip


if __name__ == "__main__":
    date = sys.argv[1] if len(sys.argv) > 1 else datetime.date.today().isoformat()
    send, skip = build(date)
    for e in send:
        print(e)
    sys.stderr.write("\nrecording date %s -> send %d, skip %d\n" % (date, len(send), len(skip)))
    for e, why in skip:
        sys.stderr.write("  skip  %-38s %s\n" % (e, why))
