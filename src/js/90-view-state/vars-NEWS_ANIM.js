/* What's new animations (#471), one per new thing with something new to see,
   keyed by newsAnimKey (version, and "#issue" when it has one). Each is a
   text script, one step a line, read by newsSteps. Keep only the newest 30: new users never saw the old
   look, so an older one is deleted when a new one comes. */
const NEWS_ANIM = {
  "1.274.0#507": `
    cap | Horizons, bottom up
    say | The areas you keep come first, then goals, vision and purpose.
    # Examples here (market garden, vegetable beds, orchard, berry bushes,
    # raised beds, three families, leave the garden better) are used by no
    # other animation (no animal farming: he is vegan). The
    # stage is 190px. Every press comes right after a callout on that same
    # part; each part is lit before its words. Headings match horizonRow (plain
    # name, then the altitude in small grey), the foot matches horizonsNotYet;
    # the writing box is editHorizonText's dialog (question, Cancel, Save).
    + pg col
    s pg | width:430px;font-size:11.5px;gap:2px
    + h1 quiet row > pg
    s h1 | gap:6px
    + h1n > h1 | AREAS
    + h1a > h1 | 20,000 ft
    s h1a | font-family:var(--mono);font-size:10px
    + a1 card > pg
    s a1 | padding:2px 8px
    + a1r row > a1
    s a1r | gap:5px;flex-wrap:nowrap
    + a1n > a1r | Market garden
    s a1n | font-weight:600
    + a1c btn > a1r | Vegetable beds
    + a1d btn > a1r | Orchard
    + a1e btn > a1r | Berry bushes
    s a1c | font-size:10.5px
    s a1d | font-size:10.5px
    s a1e | font-size:10.5px
    + h2 quiet row > pg
    s h2 | gap:6px
    + h2n > h2 | GOALS & OBJECTIVES
    + h2a > h2 | 30,000 ft
    s h2a | font-family:var(--mono);font-size:10px
    + g1 card > pg | Six new raised beds by May
    s g1 | padding:2px 8px
    + h3 quiet row > pg
    s h3 | gap:6px
    + h3n > h3 | VISION
    + h3a > h3 | 40,000 ft
    s h3a | font-family:var(--mono);font-size:10px
    + v1 card > pg | Three families eat from what we grow.
    s v1 | padding:2px 8px
    + ny row quiet > pg
    s ny | gap:4px;margin-top:2px
    + nyt > ny | Not written yet:
    + nyl > ny | Purpose & principles
    s nyl | color:var(--accent)
    + md card col abs gone
    s md | top:14px;left:6px;width:250px;padding:6px 10px;gap:4px;box-shadow:var(--shadow);z-index:2;font-size:11.5px
    + mdh > md | Purpose & principles
    s mdh | font-weight:600
    + mdq > md | Why does this life or this work exist?
    s mdq | font-size:10.5px;color:var(--fg2)
    + mdt card > md
    s mdt | min-height:30px;padding:3px 6px
    + mdf row > md
    s mdf | justify-content:flex-end;gap:5px
    + mdc btn > mdf | Cancel
    + mdb btn sel > mdf | Save
    s mdb | background:var(--fg);color:var(--bg)
    w 1200
    o o a1 right | New: the areas you keep come first
    w 3200
    o o h2+h3 right | Then your goals, and higher up, your vision
    w 3200
    o o h2a right | How high each one is, in small grey
    w 3000
    o o ny right | What you have not written yet is listed here
    w 3200
    o o nyl right | Click it to write it
    w 2200
    p nyl
    - o
    c md -gone
    w 600
    o o md right | Its own box opens and asks why
    w 3000
    - o
    ty mdt | Leave the garden better than we got it
    w 900
    o o mdb right | Save
    w 1600
    p mdb
    - o
    c md +gone
    c ny +gone
    + h4 quiet row > pg
    s h4 | gap:6px
    + h4n > h4 | PURPOSE & PRINCIPLES
    + h4a > h4 | 50,000 ft
    s h4a | font-family:var(--mono);font-size:10px
    + u1 row card > pg
    s u1 | padding:2px 8px;justify-content:space-between;flex-wrap:nowrap
    + u1t > u1 | Leave the garden better than we got it
    + u1e btn > u1 | Edit
    s u1e | font-size:10.5px
    w 600
    o o h4+u1 right | Now it shows with the others, highest up
    w 3000
    - o
    w 600
    say | Projects and next actions are no longer here. They have views of their own.
    w 5000`,
  "1.270.0#501": `
    cap | Waiting for: age, Follow up, and Talking to
    say | Only what others owe you, oldest first, with Follow up and Talking to.
    # Examples here (Kasper Nygard, Freja Lindholm, Deliver acoustic baffles,
    # Return tripod mount, Verify microphone cables, Borrow pop-filter clamp,
    # Podcast booth) are used by no other animation.
    + hd row
    s hd | width:100%;max-width:430px;justify-content:space-between;align-items:center;gap:6px;font-size:11.5px;flex-wrap:nowrap
    + ht > hd | Waiting for
    s ht | font-weight:700;font-size:13.5px
    + hacts row > hd
    s hacts | gap:5px;flex-wrap:nowrap;align-items:center
    + fl btn > hacts | Follow up · 2
    s fl | padding:2px 9px;color:var(--wait);background:color-mix(in srgb,var(--wait) 14%,transparent);border-color:color-mix(in srgb,var(--wait) 34%,transparent);font-weight:600
    + hm btn > hacts | ⋯
    s hm | padding:2px 8px
    + fb row
    s fb | width:100%;max-width:430px;justify-content:space-between;align-items:center;gap:6px;margin-top:5px;font-size:11px;flex-wrap:nowrap
    + fseg row > fb
    s fseg | gap:3px;flex-wrap:nowrap
    + flt btn > fseg | Late 2
    s flt | padding:2px 8px
    + fall btn sel > fseg | All 3
    s fall | padding:2px 8px
    + tk btn > fb | Talking to… ▾
    s tk | padding:2px 9px;border-radius:99px
    + cd card
    s cd | width:100%;max-width:430px;font-size:12px;padding:0;margin-top:5px
    + kh row > cd
    s kh | flex-wrap:nowrap;gap:7px;padding:5px 10px 3px;color:var(--fg3)
    + kn > kh | Kasper Nygard
    s kn | font-weight:600;color:var(--fg)
    + kc > kh | 2
    + ka > kh | Ask Kasper for an update
    s ka | margin-left:auto;color:var(--accent);font-weight:600;font-size:11.5px
    + r1 row > cd
    s r1 | flex-wrap:nowrap;gap:8px;padding:4px 10px;border-top:1px solid var(--border);align-items:center
    + r1t > r1
    s r1t | width:13px;height:13px;border-radius:50%;border:1.6px dashed var(--wait);flex:none
    + r1w > r1 | Deliver acoustic baffles
    + r1a > r1 | 16 days
    s r1a | margin-left:auto;font-size:10.5px;font-weight:600;padding:1px 7px;border-radius:99px;color:var(--late);background:color-mix(in srgb,var(--late) 15%,transparent)
    + r2 row > cd
    s r2 | flex-wrap:nowrap;gap:8px;padding:4px 10px;border-top:1px solid var(--border);align-items:center
    + r2t > r2
    s r2t | width:13px;height:13px;border-radius:50%;border:1.6px dashed var(--wait);flex:none
    + r2w > r2 | Return tripod mount
    + r2a > r2 | 9 days
    s r2a | margin-left:auto;font-size:10.5px;font-weight:600;padding:1px 7px;border-radius:99px;color:var(--warn);background:color-mix(in srgb,var(--warn) 15%,transparent)
    + fh row > cd
    s fh | flex-wrap:nowrap;gap:7px;padding:5px 10px 3px;color:var(--fg3);border-top:1px solid var(--border)
    + fn > fh | Freja Lindholm
    s fn | font-weight:600;color:var(--fg)
    + fc > fh | 1
    + r3 row > cd
    s r3 | flex-wrap:nowrap;gap:8px;padding:4px 10px;border-top:1px solid var(--border);align-items:center
    + r3t > r3
    s r3t | width:13px;height:13px;border-radius:50%;border:1.6px dashed var(--wait);flex:none
    + r3w > r3 | Verify microphone cables
    + r3a > r3 | 2 days
    s r3a | margin-left:auto;font-size:10.5px;padding:1px 7px;border-radius:99px;color:var(--fg3);background:var(--bg3)
    + dk card gone
    s dk | width:100%;max-width:400px;font-size:12px;padding:10px 14px;margin-top:6px
    + dkt row > dk
    s dkt | justify-content:space-between;flex-wrap:nowrap;color:var(--fg2);font-size:11.5px;margin-bottom:4px
    + dkw > dkt | Kasper Nygard · Podcast booth
    + dka > dkt | 16 days
    s dka | font-size:10.5px;font-weight:600;padding:1px 7px;border-radius:99px;color:var(--late);background:color-mix(in srgb,var(--late) 15%,transparent)
    + dkh > dk | Deliver acoustic baffles
    s dkh | font-weight:700;font-size:13.5px;margin-bottom:8px
    + dkb row > dk
    s dkb | gap:6px;flex-wrap:nowrap
    + db1 btn pri > dkb | Nudge Kasper 1
    + db2 btn > dkb | Got it 2
    + db3 btn > dkb | Still fine · a week 3
    + tv card gone
    s tv | width:100%;max-width:430px;font-size:12px;padding:0;margin-top:5px
    + th1 row > tv
    s th1 | gap:7px;padding:5px 10px 3px;font-weight:600
    + th1t > th1 | Owes you · 2
    + tr1 row > tv
    s tr1 | flex-wrap:nowrap;gap:8px;padding:4px 10px;border-top:1px solid var(--border)
    + tr1w > tr1 | Deliver acoustic baffles
    + tr1q quiet > tr1 | check again in a week
    s tr1q | margin-left:auto
    + th2 row > tv
    s th2 | gap:7px;padding:5px 10px 3px;border-top:1px solid var(--border);font-weight:600
    + th2t > th2 | To raise with Kasper · 1
    + tr2 row > tv
    s tr2 | flex-wrap:nowrap;gap:8px;padding:4px 10px;border-top:1px solid var(--border)
    + tr2w > tr2 | Borrow pop-filter clamp
    + tr2q quiet > tr2 | @agenda
    s tr2q | margin-left:auto;color:var(--ctx)
    w 1000
    o o r1a+r2a left
    w 600
    o o r1a+r2a left | Amber after a week, red after two, oldest first
    w 3400
    o o ka left
    w 600
    o o ka left | One Ask button per person, only while they are late
    w 3400
    o o fl below
    w 600
    o o fl below | Follow up steps through late items one at a time
    w 2800
    p fl
    - o
    c fb +gone
    c cd +gone
    c dk -gone
    w 900
    o o db3 above
    w 600
    o o db3 above | Nudge, Got it, or snooze a week
    w 2600
    p db3
    - o
    t dkh | Return tripod mount
    t dka | 9 days
    s dka | font-size:10.5px;font-weight:600;padding:1px 7px;border-radius:99px;color:var(--warn);background:color-mix(in srgb,var(--warn) 15%,transparent)
    w 1400
    c dk +gone
    c fb -gone
    c cd -gone
    w 500
    o o tk left
    w 600
    o o tk left | On a call? Talking to narrows to one person
    w 2600
    p tk
    - o
    c fb +gone
    c cd +gone
    c tv -gone
    t ht | Talking to Kasper Nygard
    w 900
    o o th2 below
    w 600
    o o th2 below | Shows what they owe and what you meant to raise
    w 3400
    - o
    say | Your own ask to-dos live in Next under @agenda. Paste a reply and Export wait under ⋯.
    w 4000`,
  "1.269.0#500": `
    cap | Next: context pills, state board, and Agenda
    say | Filter by context in one tap, see work by state, and read dates as an Agenda.
    # Examples here (Knead rye loaf, Calibrate bakery oven, Restock vanilla pods,
    # Pastry label proofs) are used by no other animation.
    + hd row
    s hd | width:100%;max-width:430px;justify-content:space-between;align-items:center;gap:6px;font-size:11.5px;flex-wrap:nowrap
    + ht > hd | Next
    s ht | font-weight:700;font-size:13.5px
    + seg row > hd
    s seg | gap:3px;flex-wrap:nowrap
    + sl btn sel > seg | List
    s sl | padding:2px 9px
    + sb btn > seg | Board
    s sb | padding:2px 9px
    + sa btn > seg | Agenda
    s sa | padding:2px 9px
    + sm btn > seg | ⋯
    s sm | padding:2px 8px
    + at row
    s at | width:100%;max-width:430px;gap:5px;margin-top:5px;flex-wrap:nowrap;font-size:11px
    + a0 btn sel > at | All 3
    s a0 | padding:2px 9px
    + a1 btn > at | @kitchen 2
    s a1 | padding:2px 9px
    + a2 btn > at | @pantry 1
    s a2 | padding:2px 9px
    + a2d > a2
    s a2d | display:inline-block;width:6px;height:6px;border-radius:50%;background:var(--late);margin-left:4px;vertical-align:1px
    + cd card
    s cd | width:100%;max-width:430px;font-size:12px;padding:4px 0;margin-top:5px
    + r1 row > cd
    s r1 | flex-wrap:nowrap;gap:8px;padding:5px 12px
    + r1w > r1 | Knead rye loaf
    + r1q quiet > r1 | @kitchen
    s r1q | margin-left:auto
    + r2 row > cd
    s r2 | flex-wrap:nowrap;gap:8px;padding:5px 12px;border-top:1px solid var(--border)
    + r2w > r2 | Calibrate bakery oven
    + r2q quiet > r2 | @kitchen
    s r2q | margin-left:auto
    + r3 row > cd
    s r3 | flex-wrap:nowrap;gap:8px;padding:5px 12px;border-top:1px solid var(--border)
    + r3w > r3 | Restock vanilla pods
    + r3q quiet > r3 | @pantry · late
    s r3q | margin-left:auto;color:var(--late)
    + brd row gone
    s brd | width:100%;max-width:430px;gap:6px;margin-top:6px;align-items:stretch;flex-wrap:nowrap;font-size:11px
    + bc1 card > brd
    s bc1 | flex:1;padding:8px 10px
    + bc1h > bc1 | To do 2
    s bc1h | font-weight:700;margin-bottom:5px
    + bc1a > bc1 | Knead rye loaf
    + bc1b > bc1 | Restock vanilla pods
    s bc1b | margin-top:3px
    + bc2 card > brd
    s bc2 | flex:1;padding:8px 10px
    + bc2h row > bc2
    s bc2h | justify-content:space-between;flex-wrap:nowrap;font-weight:700;margin-bottom:5px;color:var(--doing)
    + bc2t > bc2h | Doing 1
    + bc2w quiet > bc2h | 3 is the aim
    s bc2w | font-size:10px;font-weight:600
    + bc2a > bc2 | Calibrate bakery oven
    + bc3 card > brd
    s bc3 | flex:1;padding:8px 10px
    + bc3h > bc3 | Waiting 1
    s bc3h | font-weight:700;margin-bottom:5px;color:var(--wait)
    + bc3a > bc3 | Pastry label proofs
    + ag card gone
    s ag | width:100%;max-width:430px;font-size:11.5px;padding:4px 0;margin-top:6px
    + ag1 row > ag
    s ag1 | padding:4px 12px;font-weight:700;color:var(--late)
    + ag1t > ag1 | Late 1
    + ag1r row > ag
    s ag1r | padding:5px 12px;border-top:1px solid var(--border)
    + ag1w > ag1r | Restock vanilla pods
    + ag2 row > ag
    s ag2 | padding:4px 12px;border-top:1px solid var(--border);font-weight:700;color:var(--warn)
    + ag2t > ag2 | Today · Wed 16 Dec  1
    + ag2r row > ag
    s ag2r | padding:5px 12px;border-top:1px solid var(--border)
    + ag2w > ag2r | Knead rye loaf
    w 1000
    o o a2 below
    w 700
    o o a2 below | New: context pills with a red dot for late tasks
    w 3500
    o o a1 below
    w 600
    o o a1 below | Tap a context to see only what you can do there
    w 3800
    p a1
    - o
    c a0 -sel
    c a1 +sel
    c r3 +gone
    w 1400
    o o sb below
    w 600
    o o sb below | Board now groups by state: To do, Doing and Waiting
    w 3500
    p sb
    - o
    c sl -sel
    c sb +sel
    c at +gone
    c cd +gone
    c brd -gone
    w 1000
    o o bc2 below
    w 600
    o o bc2 below | Doing aims for 3; drag cards to change state
    w 3300
    o o sa below
    w 600
    o o sa below | Agenda replaces the empty month grid
    w 2600
    p sa
    - o
    c sb -sel
    c sa +sel
    c brd +gone
    c ag -gone
    w 1000
    o o ag below
    w 600
    o o ag below | Late first, then Today, Tomorrow, This week and Later
    w 3500
    o o sm left
    w 600
    say | Month, List contexts, Sort contexts and Export to Excel wait under ⋯.
    w 3800
    - o`,
  "1.268.0#499": `
    cap | One look in every view
    say | The round tick everywhere, and Export under ⋯.
    # Examples here (Greenhouse, Repot basil seedlings, Patch cedar bench,
    # Hanna Solheim, glass panes) are used by no other animation.
    + hd row
    s hd | width:430px;justify-content:space-between;align-items:center;gap:8px;font-size:12px;flex-wrap:nowrap
    + ht > hd | Greenhouse
    s ht | font-weight:700;font-size:13.5px
    + hseg row > hd
    s hseg | gap:4px;flex-wrap:nowrap
    + hm btn > hseg | ⋯
    + mm card abs gone
    s mm | right:14px;top:36px;width:140px;padding:4px 8px;font-size:11.5px;z-index:4
    + m1 row > mm | Export to Excel
    + cd card
    s cd | width:430px;font-size:12px;padding:0;margin-top:4px
    + r1 row > cd
    s r1 | flex-wrap:nowrap;gap:8px;padding:5px 10px
    + r1t > r1
    s r1t | width:13px;height:13px;border-radius:50%;border:1.6px solid var(--accent);flex:none
    + r1w > r1 | Repot basil seedlings
    + r2 row > cd
    s r2 | flex-wrap:nowrap;gap:8px;padding:5px 10px;border-top:1px solid var(--border)
    + r2t > r2
    s r2t | width:13px;height:13px;border-radius:50%;border:1.6px solid var(--doing);background:radial-gradient(circle,var(--doing) 38%,transparent 42%);flex:none
    + r2b > r2 | Doing
    s r2b | font-size:10px;font-weight:600;color:var(--doing);background:color-mix(in srgb,var(--doing) 14%,transparent);padding:1px 5px;border-radius:4px
    + r2w > r2 | Patch cedar bench
    + r3 row > cd
    s r3 | flex-wrap:nowrap;gap:8px;padding:5px 10px;border-top:1px solid var(--border)
    + r3t > r3
    s r3t | width:13px;height:13px;border-radius:50%;border:1.6px dashed var(--wait);flex:none
    + r3b > r3 | Waiting
    s r3b | font-size:10px;font-weight:600;color:var(--wait);background:color-mix(in srgb,var(--wait) 15%,transparent);padding:1px 5px;border-radius:4px
    + r3w > r3 | Hanna Solheim to deliver glass panes
    w 1100
    o o r1t right
    w 800
    o o r1t right | New: the same round tick on every screen
    w 3200
    o o r2b+r3b right | Doing and Waiting add a quiet word beside it
    w 3400
    o o hm left | Export moves into ⋯ on every view
    w 2400
    p hm
    - o
    c mm -gone
    w 1200
    o o m1 left | One place to export, on computer and phone
    w 3200
    - o
    c mm +gone
    say | Cleaner outlines, calmer headings, one place to export.
    w 4000`,
  "1.267.0#499": `
    cap | Waiting for reads like Next
    say | The same rows as Next, one card, a header per person.
    # Examples here (Rasmus Holt, Vera Aune, studio move, tenancy contract,
    # floor plan, key fobs, van booking) are used by no other animation. The stage is 190px. Every
    # press comes right after a callout on that same part; each part is lit
    # before its words. Rows match taskRow on .tlist: a WAIT row a dashed
    # amber ring, a to do a full ring; header as viewWaiting's .wgin.
    + hd row
    s hd | width:430px;justify-content:flex-end;gap:8px;font-size:11.5px;flex-wrap:nowrap
    + fb btn > hd | Filter ▾
    + pr btn > hd | Paste a reply
    + cd card
    s cd | width:430px;font-size:12px;padding:0;margin-top:4px
    + gh row > cd
    s gh | flex-wrap:nowrap;gap:8px;padding:5px 10px 3px;color:var(--fg3)
    + gn > gh | Rasmus Holt
    s gn | font-weight:600;color:var(--fg)
    + gc > gh | 3
    + ga > gh | Ask for an update
    s ga | margin-left:auto;color:var(--accent);font-weight:600
    + r1 row > cd
    s r1 | flex-wrap:nowrap;gap:8px;padding:4px 10px;border-top:1px solid var(--border)
    + r1t > r1
    s r1t | width:13px;height:13px;border-radius:50%;border:1.6px dashed var(--wait);flex:none
    + r1w > r1 | The signed tenancy contract
    + r1q quiet > r1 | Studio move
    s r1q | margin-left:auto
    + r2 row > cd
    s r2 | flex-wrap:nowrap;gap:8px;padding:4px 10px;border-top:1px solid var(--border)
    + r2t > r2
    s r2t | width:13px;height:13px;border-radius:50%;border:1.6px dashed var(--wait);flex:none
    + r2w > r2 | Rasmus to send the floor plan
    + r2q quiet > r2 | Studio move
    s r2q | margin-left:auto
    + r3 row > cd
    s r3 | flex-wrap:nowrap;gap:8px;padding:4px 10px;border-top:1px solid var(--border)
    + r3t > r3
    s r3t | width:13px;height:13px;border-radius:50%;border:1.6px solid var(--accent);flex:none
    + r3w > r3 | Ask about the key fobs
    + r3q quiet > r3 | to ask Rasmus
    s r3q | margin-left:auto
    + vh row > cd
    s vh | flex-wrap:nowrap;gap:8px;padding:5px 10px 3px;color:var(--fg3);border-top:1px solid var(--border)
    + vn > vh | Vera Aune
    s vn | font-weight:600;color:var(--fg)
    + vc > vh | 1
    + va > vh | Ask for an update
    s va | margin-left:auto;color:var(--accent);font-weight:600
    + v1 row > cd
    s v1 | flex-wrap:nowrap;gap:8px;padding:4px 10px;border-top:1px solid var(--border)
    + v1t > v1
    s v1t | width:13px;height:13px;border-radius:50%;border:1.6px dashed var(--wait);flex:none
    + v1w > v1 | Vera to confirm the van booking
    + v1q quiet > v1 | Studio move
    s v1q | margin-left:auto
    w 1200
    o o r1t+r2t right
    w 900
    o o r1t+r2t right | New: a dashed ring is owed to you
    w 3400
    o o r3t right | A full ring is yours to do, as on Next
    w 3400
    o o gn+vn below | One card, a header per person
    w 3000
    o o gn below | Click a name to see only them
    w 2400
    p gn
    - o
    c vh +gone
    c v1 +gone
    w 900
    o o fb left | Search and sort wait behind Filter
    w 3400
    - o
    say | All, Overdue and Not asked yet stay in sight. Export waits under ⋯.
    w 5000`,
  "1.266.0#494": `
    cap | Add where you are
    say | Every list starts with + Add on top. What you type lands in that list.
    # Examples here (attic insulation, roof hatch, chimney sweep, mineral
    # wool, Tove Lindqvist, ladder) are used by no other animation. The stage
    # is 190px. Every press comes right after a callout on that same part;
    # each part is lit before its words. Rows match addTaskRow: a project's
    # task goes last among its lines; a person's row ends with whoSwitch, and
    # I do turns its words to "for you, about Tove" and says Added to your tasks.
    + pg card
    s pg | width:430px;font-size:12px;padding:4px 10px
    + ph h > pg | Attic insulation
    + ar row > pg
    s ar | flex-wrap:nowrap;gap:8px;padding:4px 6px;border:1px solid var(--border);border-radius:8px;margin:2px 0 4px
    + ap > ar | +
    s ap | color:var(--accent)
    + ai > ar | Add a task
    s ai | color:var(--accent);flex:1
    + l1 ln task > pg | Measure the roof hatch
    + l2 ln task > pg
    + l2a > l2 | Call the chimney sweep with
    + l2b link > l2 | Tove Lindqvist
    w 1200
    o o ar below | New: + Add sits on top of every list
    w 3400
    o o ai below | Click it, or press N
    w 2400
    p ai
    - o
    s ai | color:var(--fg);flex:1
    t ai | B
    ty ai | uy mineral wool
    w 500
    k Enter
    w 500
    k
    + l3 ln task > pg | Buy mineral wool
    t ai | Add a task
    s ai | color:var(--accent);flex:1
    w 600
    o o l3 right | It lands in this project, after its other lines
    w 3400
    o o l2b right | Tove's name opens Tove's page
    w 2400
    p l2b
    - o
    c pg +gone
    + pp card
    s pp | width:430px;font-size:12px;padding:4px 10px
    + pph h > pp | Tove Lindqvist
    + pr row > pp
    s pr | flex-wrap:nowrap;gap:8px;padding:4px 6px;border:1px solid var(--border);border-radius:8px;margin:2px 0 4px
    + prp > pr | +
    s prp | color:var(--accent)
    + pri > pr | Add a task for Tove
    s pri | color:var(--accent);flex:1
    + sw row > pr
    s sw | flex-wrap:nowrap;gap:0
    + sw1 btn sel > sw | Tove does
    s sw1 | font-size:11px;background:var(--fg);color:var(--bg)
    + sw2 btn > sw | I do
    s sw2 | font-size:11px
    w 900
    o o sw below | On a person's page: who does it?
    w 3200
    o o sw1 below | Tove does: it goes to Waiting for
    w 3200
    o o sw2 below | I do: your task, with Tove's name on it
    w 3200
    p sw2
    - o
    c sw1 -sel
    s sw1 | font-size:11px;background:var(--bg2);color:var(--fg)
    c sw2 +sel
    s sw2 | font-size:11px;background:var(--fg);color:var(--bg)
    t pri | Add a task for you, about Tove
    w 900
    s pri | color:var(--fg);flex:1
    t pri | L
    ty pri | end Tove the ladder
    w 500
    k Enter
    w 500
    k
    t pri | Add a task for you, about Tove
    s pri | color:var(--accent);flex:1
    + ts card row abs
    s ts | right:10px;bottom:8px;font-size:11.5px;gap:8px;flex-wrap:nowrap
    + tt > ts | Added to your tasks.
    + tu btn > ts | Undo
    w 700
    o o ts above | Yours, and on Tove's page too
    w 3400
    - o
    say | Search or go to… sits at the top. Light or dark is in Settings.
    w 4500`,
  "1.265.0#505": `
    cap | Pages, the way a notes app lists them
    say | Your own pages: pinned first, then the ones you edited last, then all A to Z.
    # Examples here (sourdough, wedding speech, lighthouse walk, boat engine,
    # pilots' guild, marina) are used by no other animation. The stage is
    # 190px. Every press comes right after a callout on that same part; each
    # part is lit before its words. Chips, headings, counts and rows match
    # viewPages and pageRow: 18+6+7+5+2 = 38, and a kind keeps the sections.
    + fb row
    s fb | gap:5px;flex-wrap:nowrap;font-size:11px
    + c0 btn sel > fb | All pages 38
    s c0 | background:var(--fg);color:var(--bg)
    + c1 btn > fb | Notes 18
    + c2 btn > fb | Projects 6
    + c3 btn > fb | People 7
    + cm btn > fb | More ▾
    + mm card abs gone
    s mm | top:30px;right:6px;z-index:2;font-size:11px;padding:2px 8px;box-shadow:var(--shadow);white-space:nowrap
    + mm1 row > mm | Organisations · 5
    + mm2 row > mm | Contexts · 2
    + ls col
    s ls | width:430px;font-size:11.5px;gap:1px;margin-top:4px
    + h1 quiet > ls | PINNED TO THE SIDEBAR  1
    + a1 card > ls | Sourdough starter log · 4 Dec
    s a1 | padding:2px 8px
    + h2 quiet > ls | RECENT
    + b1 card > ls
    s b1 | padding:2px 8px
    + b1a row > b1 | Wedding speech draft · Today
    + b1b row > b1 | Lighthouse walk route · Project · Yesterday
    + h3 quiet > ls | ALL PAGES, A TO Z  38
    + d1 card > ls | Boat engine manual · 2 Nov
    s d1 | padding:2px 8px
    + og col gone
    s og | width:430px;font-size:11.5px;gap:1px;margin-top:4px
    + oh2 quiet > og | RECENT
    + og2 card > og | Marina office · Organisation · Yesterday
    s og2 | padding:2px 8px
    + oh3 quiet > og | ALL PAGES, A TO Z  5
    + og1 card > og | Harbour pilots' guild · Organisation · 3 Nov
    s og1 | padding:2px 8px
    w 1200
    o o a1 right
    w 900
    o o a1 right | New: what you pinned to the sidebar comes first
    w 3400
    o o b1 right
    w 700
    o o b1 right | Then the 8 you edited last
    w 3000
    o o d1 right
    w 700
    o o d1 right | Then every page, A to Z, nothing folded away
    w 3400
    o o cm below
    w 700
    o o cm below | The other kinds wait under More
    w 2800
    p cm
    - o
    c mm -gone
    w 700
    o o mm1 left | Pick one
    w 1800
    p mm1
    - o
    c mm +gone
    t cm | Organisations · 5
    s cm | background:var(--fg);color:var(--bg)
    s c0 | background:var(--bg2);color:var(--fg)
    c c0 -sel
    c ls +gone
    c og -gone
    w 900
    o o cm below
    w 600
    o o cm below | More shows the kind you picked
    w 3000
    - o
    say | Tree is beside List. Board, Mind map, Graph, New recipe and templates are under ⋯.
    w 5000`,
  "1.264.0#503": `
    cap | Projects, one line each
    say | Every project on one line, with its next action. Only what is wrong shows.
    # Examples here (library fundraiser, choir concert, clubhouse) are used
    # by no other animation. The stage is 190px. Every press comes right
    # after a callout on that same part; each part is lit before its words.
    # Chips, rows and Sort match viewProjects, projectLine and projectSort.
    + br row
    s br | gap:5px;flex-wrap:nowrap;font-size:11px
    + c1 btn sel > br | Active 3
    s c1 | background:var(--fg);color:var(--bg)
    + c2 btn > br | Waiting for 1
    + c3 btn > br | Someday 2
    + c4 btn > br | Done 3
    + cn btn > br | Needs you 2
    + cf btn > br | Filter ▾
    + fp card gone
    s fp | width:430px;font-size:11.5px;padding:4px 8px;margin:4px 0
    + fa row > fp | Area
    + fa1 btn > fa | Club
    + fa2 btn > fa | Home
    + fs row > fp | Sort
    + fs1 btn sel > fs | Most urgent
    s fs1 | background:var(--fg);color:var(--bg)
    + fs2 btn > fs | By name, A-Z, 1-9
    + fs3 btn > fs | By name, Z-A, 9-1
    + ls card
    s ls | width:430px;font-size:12px;padding:2px 8px;margin-top:4px
    + p1 row > ls
    s p1 | flex-wrap:nowrap;gap:8px;padding:3px 0
    + p1a > p1 | Library fundraiser
    s p1a | font-weight:600;white-space:nowrap
    + p1b quiet > p1 | ⚡ Book the raffle prizes
    s p1b | flex:1;white-space:nowrap
    + p1c > p1 | 1 late
    s p1c | color:var(--late);border:1px solid currentColor;border-radius:9px;padding:0 6px;font-size:10.5px
    + p1d quiet > p1 | 1/4
    + p2 row > ls
    s p2 | flex-wrap:nowrap;gap:8px;padding:3px 0;border-top:1px solid var(--border)
    + p2a > p2 | Repaint the clubhouse
    s p2a | font-weight:600;white-space:nowrap;flex:1
    + p2c > p2 | No next action
    s p2c | color:var(--warn);border:1px solid currentColor;border-radius:9px;padding:0 6px;font-size:10.5px
    + p2d quiet > p2 | 2/2
    + p3 row > ls
    s p3 | flex-wrap:nowrap;gap:8px;padding:3px 0;border-top:1px solid var(--border)
    + p3a > p3 | Choir spring concert
    s p3a | font-weight:600;white-space:nowrap
    + p3b quiet > p3 | ⚡ Print the programme
    s p3b | flex:1;white-space:nowrap
    + p3d quiet > p3 | 3/7
    w 1200
    o o ls below
    w 900
    o o ls below | New: a project and its next action, one line each
    w 3600
    o o p2c+p1c below
    w 800
    o o p2c+p1c below | Only what is wrong shows: late, or nothing to do next
    w 3600
    o o cn below
    w 800
    o o cn below | Needs you: only late, or no next action
    w 2800
    p cn
    - o
    c cn +sel
    s cn | background:var(--fg);color:var(--bg)
    c p3 +gone
    w 2000
    o o cn below
    w 600
    o o cn below | Press it again for all of them
    w 2400
    p cn
    - o
    c cn -sel
    s cn | background:var(--bg2);color:var(--fg)
    c p3 -gone
    w 900
    o o cf below
    w 700
    o o cf below | Filter: area and sort, right here
    w 2800
    p cf
    - o
    c fp -gone
    w 900
    o o fp below
    w 700
    o o fp below | Pick an area, or how to sort
    w 3200
    - o
    say | Timeline, report and export are under ⋯. Weekly review is always in the sidebar.
    w 4500`,
  "1.263.0#502": `
    cap | A task's panel, laid out like To Do
    say | Click a task to open its panel. One row each for Today, Remind me, Due and Repeat.
    # Examples here (bike insurance) are used by no other animation. The
    # stage is 190px. Every press comes right after a callout on that same
    # part. Rows match showTaskDetail: Remind me stays open until pressed
    # again; Repeat closes on the word picked.
    + pn card
    s pn | width:400px;font-size:12px;padding:6px 10px
    + tl row > pn
    s tl | flex-wrap:nowrap;gap:8px;align-items:center;padding:2px 0 4px
    + tk > tl | ○
    s tk | font-size:16px;color:var(--accent)
    + tt > tl | Renew the bike insurance
    s tt | flex:1
    + r1 row > pn | ☀  Add to Today
    + r2 row > pn | 🔔  Remind me
    + pk row gone > pn
    s pk | gap:8px;padding:3px 4px 5px 24px;flex-wrap:nowrap
    + pd btn > pk | Starts: dd.mm.yyyy
    + pt btn > pk | Time: --:--
    + pr btn gone > pk | Reminder: At the time
    + r3 row > pn | ⚑  Add due date
    + r4 row > pn | ↻  Repeat
    + rk row gone > pn
    s rk | gap:3px;padding:3px 4px 5px 20px;flex-wrap:nowrap
    + k0 btn > rk | Never
    + k1 btn > rk | Daily
    + k5 btn > rk | Weekdays
    + k2 btn > rk | Weekly
    + k3 btn > rk | Monthly
    + k4 btn > rk | Yearly
    + k6 btn > rk | Custom…
    s k0 | font-size:10.5px;padding:2px 5px
    s k1 | font-size:10.5px;padding:2px 5px
    s k5 | font-size:10.5px;padding:2px 5px
    s k2 | font-size:10.5px;padding:2px 5px
    s k3 | font-size:10.5px;padding:2px 5px
    s k4 | font-size:10.5px;padding:2px 5px
    s k6 | font-size:10.5px;padding:2px 5px
    s r1 | padding:3px 4px;border-top:1px solid var(--border)
    s r2 | padding:3px 4px;border-top:1px solid var(--border)
    s r3 | padding:3px 4px;border-top:1px solid var(--border)
    s r4 | padding:3px 4px;border-top:1px solid var(--border)
    w 1200
    o o r1+r2+r3+r4 right
    w 900
    o o r1+r2+r3+r4 right | New: the rows you know from To Do
    w 3600
    o o r2 right | Remind me: a day and a time, in one place
    w 3600
    p r2
    - o
    c pk -gone
    w 700
    o o pd below | Pick a day
    w 2400
    p pd
    - o
    t pd | Starts: 16.12.2026
    t pt | Time: 09:00
    c pr -gone
    t r2 | 🔔  Remind me tomorrow, 09:00
    s r2 | padding:3px 4px;border-top:1px solid var(--border);color:var(--accent);font-weight:600
    w 600
    o o pt+pr below | A day alone reminds you at 09:00
    w 3400
    o o r2 right | Press the row again to close it
    w 3000
    p r2
    - o
    c pk +gone
    w 600
    o o r4 right | Repeat, in To Do's words
    w 2800
    p r4
    - o
    c rk -gone
    w 700
    o o k4 below
    w 1800
    p k4
    - o
    c rk +gone
    t r4 | ↻  Yearly · next Thu, 16 Dec 2027
    s r4 | padding:3px 4px;border-top:1px solid var(--border);color:var(--accent);font-weight:600
    w 2400
    say | State, who does it, priority and chat wait under More. Delete is at the foot.
    w 4500`,
  "1.262.0#516": `
    cap | Catch up with an AI settles what you wait for
    say | In the weekly review, an AI reads your mail. Answers to what you wait for come first.
    # Examples here (caterer, menu, seating plan) are used by no other
    # animation. The stage is 190px. Every press comes right after a callout
    # on that same part; the part is lit first, then its words.
    + st card
    s st | width:350px
    + sh h > st | Empty your inboxes
    + it row > st
    s it | justify-content:space-between;flex-wrap:nowrap;padding:5px 0;border-top:1px solid var(--border)
    + ia ln box > it | Catch up with an AI
    + ib btn > it | Start
    + iq quiet > st | finds answers, finished work and new tasks in your mail
    + e1 ln box > st | Email
    w 1000
    o o ib below
    w 900
    o o ib below | New: the first item of Empty your inboxes
    w 3600
    p ib
    - o
    c st +gone
    + cu card
    s cu | width:350px
    + ch h > cu | Catch up with an AI
    + c1 quiet > cu | 1. Copy the prompt to an AI that reads your mail and meetings
    + cb row > cu
    + cbk btn > cb | Since last review ▾
    + cp btn pri > cb | Copy and open Copilot for work
    + c2 quiet > cu | 2. Paste its answer
    + ca field > cu | Paste the AI's answer here
    s ca | color:var(--fg3);display:block;min-height:1.4em
    + cs btn > cu | See the changes
    s cs | margin-top:6px
    w 1500
    o o cp below
    w 1000
    o o cp below | Copies the prompt and opens your AI
    w 3200
    p cp
    - o
    c cp -pri
    w 600
    o o ca above | Paste its answer here
    w 2400
    s ca | color:var(--fg);display:block;min-height:1.4em
    t ca | CATCHUP 7KQ2 · REPLY T3 ALL · DID …
    c cs +pri
    - o
    w 800
    o o cs above | See what it found
    w 2600
    p cs
    - o
    c cu +gone
    + ls card
    s ls | width:350px;font-size:12px
    + lh h > ls | Answers you were waiting for (1)
    + r1 > ls | Caterer to confirm the menu
    + r1s quiet > ls | Caterer, Fri: menu attached
    + sg row > ls
    + g1 btn > sg | Got it
    + g2 btn sel > sg | Still waiting
    + g3 btn > sg | Wrong message
    + dh h > ls | Done (1)
    s dh | margin:6px 0 0
    + dr row > ls
    s dr | justify-content:space-between;flex-wrap:nowrap
    + dn ln box done > dr | Sent the seating plan · Thu
    s dn | text-decoration:none;color:var(--fg)
    + ap btn pri > dr | Apply 1 change
    w 800
    o o g2 below
    w 800
    o o g2 below | Each answer waits for your choice
    w 3400
    o o g1 below | Got it settles it, on the day it came
    w 3400
    p g1
    - o
    c g2 -sel
    c g1 +sel
    t ap | Apply 2 changes
    w 1200
    o o dn above | Work you did goes on the day you did it
    w 3600
    o o ap above | Apply makes both changes
    w 2200
    p ap
    - o
    c ls +gone
    say | After Apply: Waiting for and the Journal.
    # What Apply did to both: the waiting-for settled with its answer, the work on its day.
    + rs row
    s rs | gap:12px;align-items:flex-start;flex-wrap:nowrap
    + wa card > rs
    s wa | width:52%;min-width:0;font-size:12px
    + wh h > wa | Waiting for
    + wl ln box done > wa | Caterer to confirm the menu
    s wl | text-decoration:none;color:var(--fg)
    + wm quiet d1 > wa | Caterer, Fri: menu attached
    + wd card > rs
    s wd | width:44%;min-width:0;font-size:12px
    + dd h > wd | Journal · Thursday
    + dl ln box done > wd | Sent the seating plan
    s dl | text-decoration:none;color:var(--fg)
    + ts card row abs
    s ts | right:10px;bottom:8px;font-size:11.5px;gap:8px;flex-wrap:nowrap
    + tt > ts | 1 waiting-for settled, 1 done.
    + tu btn > ts | Undo
    w 700
    o o wm+wl below | Settled on Friday. The answer is kept under it
    w 3400
    o o dl below | Done on Thursday's page, the day you did it
    w 3000
    - o
    c rs +gone
    c st -gone
    c ia +done
    w 1200
    o o ia below | Apply ticks the item
    w 2400
    o o tu above | Undo takes it all back
    w 2800
    - o`,
};
