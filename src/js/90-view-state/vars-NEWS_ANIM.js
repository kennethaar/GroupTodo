/* What's new animations (#471), one per new thing with something new to see,
   newest first, keyed by newsAnimKey (version, and "#issue" when it has one).
   Each is a text script, one step a line, read by newsSteps. The newest 30 are
   kept, also after their version has left HELP_NEWS: Settings plays them all
   (newsAllDialog). When a 31st comes, the oldest is deleted. */
const NEWS_ANIM = {
  "1.288.0#579": `
    cap | A tick that lands
    say | Tick a to do: the circle fills, the check draws and a little confetti flies.
    # Examples here (Wax the skis, Hang the mirror) are used by no other
    # animation. n-tk/n-land/n-bit copy tickFx and confetti; the big burst comes
    # from the two bottom corners, as confetti(true) does in the app.
    + pg col
    s pg | width:430px;gap:6px;position:relative;min-height:190px
    + hd > pg | Tasks · 2 open
    s hd | font-weight:700;font-size:13px
    + cd card > pg
    s cd | padding:0;font-size:12.5px;overflow:visible
    + r1 row > cd
    s r1 | flex-wrap:nowrap;gap:9px;padding:7px 10px
    + t1 tk > r1
    + w1 > r1 | Wax the skis
    + r3 row > cd
    s r3 | flex-wrap:nowrap;gap:9px;padding:7px 10px;border-top:1px solid var(--border)
    + t3 tk > r3
    + w3 > r3 | Hang the mirror
    + ql > pg
    s ql | position:absolute;left:0;bottom:0;width:1px;height:1px
    + qr > pg
    s qr | position:absolute;right:0;bottom:0;width:1px;height:1px
    w 1000
    o o t1 right
    w 500
    o o t1 right | Tap the circle when it is done
    w 2800
    - o
    p t1
    c t1 +land
    s w1 | text-decoration:line-through;color:var(--fg3)
    + a0 bit > t1
    s a0 | --dx:-5px;--dy:-24px;background:#e53935
    + a1 bit > t1
    s a1 | --dx:32px;--dy:-4px;background:#fb8c00
    + a2 bit > t1
    s a2 | --dx:1px;--dy:-26px;background:#fdd835
    + a3 bit > t1
    s a3 | --dx:-27px;--dy:-13px;background:#43a047
    + a4 bit > t1
    s a4 | --dx:14px;--dy:-29px;background:#1e88e5
    + a5 bit > t1
    s a5 | --dx:-28px;--dy:-3px;background:#8e24aa
    + a6 bit > t1
    s a6 | --dx:-40px;--dy:-10px;background:#ec407a
    + a7 bit > t1
    s a7 | --dx:12px;--dy:-8px;background:#e53935
    + a8 bit > t1
    s a8 | --dx:48px;--dy:-5px;background:#fb8c00
    + a9 bit > t1
    s a9 | --dx:15px;--dy:-23px;background:#fdd835
    + a10 bit > t1
    s a10 | --dx:-19px;--dy:-2px;background:#43a047
    + a11 bit > t1
    s a11 | --dx:2px;--dy:-11px;background:#1e88e5
    + a12 bit > t1
    s a12 | --dx:-22px;--dy:-8px;background:#8e24aa
    + a13 bit > t1
    s a13 | --dx:-34px;--dy:0px;background:#ec407a
    t hd | Tasks · 1 open
    w 900
    - r1
    + dn row > cd | › 1 done today
    s dn | padding:6px 10px;font-size:11.5px;color:var(--fg3);border-top:1px solid var(--border)
    w 1200
    o o t3 below
    w 500
    o o t3 below | The last one on Today: a big burst
    w 3200
    - o
    p t3
    c t3 +land
    s w3 | text-decoration:line-through;color:var(--fg3)
    + b0 bit big > ql
    s b0 | --dx:132px;--dy:-110px;background:#e53935
    + b1 bit big > ql
    s b1 | --dx:152px;--dy:-119px;background:#fb8c00
    + b2 bit big > ql
    s b2 | --dx:183px;--dy:-135px;background:#fdd835
    + b3 bit big > ql
    s b3 | --dx:147px;--dy:-61px;background:#43a047
    + b4 bit big > ql
    s b4 | --dx:189px;--dy:-81px;background:#1e88e5
    + b5 bit big > ql
    s b5 | --dx:137px;--dy:-131px;background:#8e24aa
    + b6 bit big > ql
    s b6 | --dx:124px;--dy:-81px;background:#ec407a
    + b7 bit big > ql
    s b7 | --dx:201px;--dy:-125px;background:#e53935
    + b8 bit big > ql
    s b8 | --dx:100px;--dy:-118px;background:#fb8c00
    + b9 bit big > ql
    s b9 | --dx:151px;--dy:-133px;background:#fdd835
    + b10 bit big > ql
    s b10 | --dx:27px;--dy:-77px;background:#43a047
    + b11 bit big > ql
    s b11 | --dx:164px;--dy:-87px;background:#1e88e5
    + b12 bit big > ql
    s b12 | --dx:122px;--dy:-87px;background:#8e24aa
    + b13 bit big > ql
    s b13 | --dx:94px;--dy:-158px;background:#ec407a
    + b14 bit big > ql
    s b14 | --dx:37px;--dy:-64px;background:#e53935
    + b15 bit big > qr
    s b15 | --dx:-195px;--dy:-60px;background:#fb8c00
    + b16 bit big > qr
    s b16 | --dx:-74px;--dy:-113px;background:#fdd835
    + b17 bit big > qr
    s b17 | --dx:-33px;--dy:-180px;background:#43a047
    + b18 bit big > qr
    s b18 | --dx:-116px;--dy:-161px;background:#1e88e5
    + b19 bit big > qr
    s b19 | --dx:-127px;--dy:-78px;background:#8e24aa
    + b20 bit big > qr
    s b20 | --dx:-164px;--dy:-110px;background:#ec407a
    + b21 bit big > qr
    s b21 | --dx:-219px;--dy:-129px;background:#e53935
    + b22 bit big > qr
    s b22 | --dx:-106px;--dy:-82px;background:#fb8c00
    + b23 bit big > qr
    s b23 | --dx:-99px;--dy:-145px;background:#fdd835
    + b24 bit big > qr
    s b24 | --dx:-23px;--dy:-164px;background:#43a047
    + b25 bit big > qr
    s b25 | --dx:-214px;--dy:-90px;background:#1e88e5
    + b26 bit big > qr
    s b26 | --dx:-54px;--dy:-123px;background:#8e24aa
    + b27 bit big > qr
    s b27 | --dx:-200px;--dy:-85px;background:#ec407a
    + b28 bit big > qr
    s b28 | --dx:-22px;--dy:-75px;background:#e53935
    + b29 bit big > qr
    s b29 | --dx:-139px;--dy:-184px;background:#fb8c00
    t hd | Tasks
    w 900
    - r3
    t dn | › 2 done today
    say | Every tenth tick this week is a big one too.
    w 3400
    - cd
    t hd | Settings › Preferences
    say | Too much? Turn the confetti off in Settings.
    + st card > pg
    s st | padding:8px 10px;font-size:12.5px
    + sr row > st
    s sr | justify-content:space-between;flex-wrap:nowrap
    + sl > sr | Celebrations
    + sv btn > sr | On ▾
    + sx quiet > st | Confetti when you tick, the starfield after the review
    s sx | font-size:11px;margin-top:2px
    w 2200
    o o sv below
    w 500
    o o sv below | Off: no confetti. The circle still fills.
    w 3600
    - o
    w 800`,
  "1.283.0#345": `
    cap | Names are hidden from your AI
    say | Why: an AI can help with a plan without knowing who it is about.
    # One idea a scene: why, the swap, what the AI sees, the names back.
    # Examples here (Petra Lind, Kornblomst, the tasting menu) are used by no
    # other animation. Alt+A opens AI_COPY_CHOICES; the dialog is aiDialog, its
    # list aiHideRow. The AI's own window is drawn as a box named Your AI.
    + pg col
    s pg | width:430px;gap:6px
    + l1 ln task > pg
    + w1 > l1 | Agree the tasting menu with
    + w2 > l1 | Petra Lind
    + w3 > l1 | at
    + w4 > l1 | Kornblomst
    w 1200
    o o w2+w4 below
    w 600
    o o w2+w4 below | Real names. Your AI does not need them
    w 3200
    o o l1 below
    w 600
    o o l1 below | Press Alt+A on the line: Copy for AI
    w 2600
    k Alt+A
    w 900
    - o
    + mn card > pg
    s mn | align-self:flex-start;padding:4px 10px;margin-left:24px
    + m1 > mn | Plan
    + m2 > mn | Slides
    w 500
    k
    o o m1 right
    w 600
    o o m1 right | Plan makes a project of it
    w 2400
    p m1
    - o
    - mn
    - l1
    say | How: each name is swapped for a placeholder before you copy.
    + tt > pg | Plan it with an AI
    s tt | font-weight:700
    + s1 quiet > pg | 1. COPY THIS TO YOUR AI
    s s1 | font-size:10px
    + hd > pg | ▸ 2 names and contact details hidden
    + ls col gone > pg
    s ls | margin-left:14px;align-self:flex-start
    + n1 > ls | Petra Lind → #person1
    + n2 > ls | Kornblomst → #org1
    + cp btn pri > pg | Copy the prompt
    s cp | align-self:flex-start
    w 1400
    o o hd below
    w 600
    o o hd below | Click to see who is who
    w 2200
    p hd
    - o
    t hd | ▾ 2 names and contact details hidden
    c ls -gone
    w 900
    o o ls right
    w 600
    o o ls right | This list stays on your device
    w 3000
    o o cp right
    w 600
    o o cp right | Copy, and paste it in your AI
    w 2600
    p cp
    - o
    c tt +gone
    c s1 +gone
    c hd +gone
    c ls +gone
    c cp +gone
    say | The AI gets the placeholders instead of the names.
    + ai card > pg
    s ai | padding:7px 11px
    + at quiet > ai | YOUR AI
    s at | font-size:10px
    + aq > ai | You: Agree the tasting menu with #person1 at #org1
    s aq | font-size:12px
    + aa > ai | AI: TODO Call #person1 to pick a date
    s aa | font-size:12px;font-weight:600;margin-top:5px
    w 1600
    o o aa below
    w 600
    o o aa below | It plans the call without the name
    w 3400
    - o
    - ai
    c tt -gone
    say | Paste its answer in GroupToDo, and your device puts the names back.
    + s2 quiet > pg | 2. PASTE ITS ANSWER HERE
    s s2 | font-size:10px
    + an card > pg
    s an | padding:6px 10px;font-size:12px
    + a1 quiet > an | Paste the AI's answer here
    + sy quiet gone > pg | The names are back.
    + cr btn > pg | Create
    s cr | align-self:flex-end
    w 1200
    o o an below
    w 600
    o o an below | Paste what the AI wrote about #person1
    w 2800
    p an
    - o
    c a1 -quiet
    t a1 | TODO Call Petra Lind to pick a date
    c sy -gone
    c cr +pri
    w 900
    o o a1 above
    w 600
    o o a1 above | #person1 is Petra Lind again
    w 3400
    - o
    say | GroupToDo can miss a name. Click it under Hide this too?, or read the prompt before you copy.
    w 4000`,
  "1.275.0#576": `
    cap | Lists from Microsoft To Do
    say | Email a To Do list to yourself and paste it in. Each list gets a card.
    # Examples here (Band, Record the demo, Rehearse the setlist, Hardware,
    # Wall anchors, Sandpaper) are used by no other animation. Every press
    # comes right after a callout on that same part. Chips match toDoChips,
    # the foot matches toDoCards (summary line, Add N lists), the toast toDoFinish.
    + pg col
    s pg | width:430px;font-size:11px;gap:3px
    + c1 card > pg
    s c1 | padding:4px 8px
    + c1n row > c1
    s c1n | gap:8px;align-items:baseline
    + c1t > c1n | 🎸 Band
    s c1t | font-weight:700
    + c1c quiet > c1n | 2 tasks · 3 steps
    + c1x row > c1
    s c1x | gap:3px;margin-top:2px;flex-wrap:nowrap
    + a1 btn sel > c1x | Each task a project
    s a1 | padding:1px 7px;border-radius:99px;font-size:10.5px;font-weight:600
    + a2 btn > c1x | One project
    s a2 | padding:1px 7px;border-radius:99px;font-size:10.5px
    + a3 btn > c1x | Tasks to do
    s a3 | padding:1px 7px;border-radius:99px;font-size:10.5px
    + a4 btn > c1x | Someday/Maybe
    s a4 | padding:1px 7px;border-radius:99px;font-size:10.5px
    + c2 card > pg
    s c2 | padding:4px 8px
    + c2n row > c2
    s c2n | gap:8px;align-items:baseline
    + c2t > c2n | 🧰 Hardware
    s c2t | font-weight:700
    + c2c quiet > c2n | 2 tasks
    + c2x row > c2
    s c2x | gap:3px;margin-top:2px;flex-wrap:nowrap
    + b1 btn > c2x | Each task a project
    s b1 | padding:1px 7px;border-radius:99px;font-size:10.5px
    + b2 btn sel > c2x | One project
    s b2 | padding:1px 7px;border-radius:99px;font-size:10.5px;font-weight:600
    + b3 btn > c2x | Tasks to do
    s b3 | padding:1px 7px;border-radius:99px;font-size:10.5px
    + b4 btn > c2x | Someday/Maybe
    s b4 | padding:1px 7px;border-radius:99px;font-size:10.5px
    + c2k quiet gone > c2 | Context for every task: @hardware
    s c2k | font-size:10px;margin-top:1px
    + c2e quiet > c2 | “Hardware” becomes one project with 2 tasks
    s c2e | font-size:10px;margin-top:1px
    + ft row > pg
    s ft | justify-content:space-between;align-items:center;gap:8px;flex-wrap:nowrap
    + sm quiet > ft | 3 projects to Active
    s sm | font-size:10.5px
    + ad btn pri > ft | Add 2 lists
    + ts card gone > pg
    s ts | padding:6px 10px;font-size:11px
    + tst > ts | Added 2 lists: 2 projects to Active, 2 tasks to your Journal, 2 tasks with a context.
    + tsu btn > ts | Undo
    + tsx btn > ts | ✕
    w 1000
    o o a1 below
    w 600
    o o a1 below | Steps in a list? Each task becomes a project
    w 3000
    o o b3 below
    w 600
    o o b3 below | A list for the shop is tasks to do
    w 2600
    p b3
    - o
    c b2 -sel
    s b2 | padding:1px 7px;border-radius:99px;font-size:10.5px;font-weight:400
    c b3 +sel
    s b3 | padding:1px 7px;border-radius:99px;font-size:10.5px;font-weight:600
    c c2k -gone
    t c2e | “Wall anchors @hardware” and 1 more go to your Journal
    t sm | 2 projects to Active · 2 tasks to your Journal · 2 tasks with a context
    w 1400
    o o c2e above
    w 600
    o o c2e above | The example shows what you will get
    w 3000
    o o ad above
    w 600
    o o ad above | Add puts both lists in
    w 2800
    p ad
    - o
    c c1 +gone
    c c2 +gone
    c ft +gone
    c ts -gone
    w 900
    o o tsu below
    w 600
    o o tsu below | Projects land in Active. Undo takes it all out again
    w 3400
    - o
    say | #tags can become contexts too. Pick Microsoft To Do in Bring your notes in, or just paste the email.
    w 4000`,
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
    + tr1q quiet > tr1 | check again Wed 23 Dec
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
    t fl | Follow up · 1
    t flt | Late 1
    s r1a | margin-left:auto;font-size:10.5px;font-weight:400;padding:1px 7px;border-radius:99px;color:var(--fg3);background:var(--bg3)
    c fb -gone
    c cd -gone
    w 500
    o o tk left
    w 600
    o o tk left | On a call? Talking to narrows to one person
    w 2600
    p tk
    - o
    + tp card abs
    s tp | right:10px;top:62px;font-size:11.5px;padding:4px 8px;z-index:4
    + tp1 row > tp | Kasper Nygard · 2 owed · 1 to raise
    + tp2 row > tp | Freja Lindholm · 1 owed
    w 700
    o o tp1 left | Pick who you are talking to
    w 2400
    p tp1
    - o
    - tp
    c fl +gone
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
    t ht | Next · @kitchen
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
    t ht | Next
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
    o o ag above
    w 600
    o o ag above | Late first, then day by day
    w 3500
    o o sm left
    w 600
    say | Month, List contexts, Sort contexts and Export to Excel wait under ⋯.
    w 3800
    - o`,
  "1.268.0#499": `
    cap | One look in every view
    say | The round tick everywhere, and Export under ⋯.
    # Examples here (Repot basil seedlings, Patch cedar bench) are used by no
    # other animation.
    + hd row
    s hd | width:430px;justify-content:space-between;align-items:center;gap:8px;font-size:12px;flex-wrap:nowrap
    + ht > hd | Next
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
    w 1100
    o o r1t right
    w 800
    o o r1t right | New: the same round tick on every screen
    w 3200
    o o r2b right | Doing adds a quiet word beside it
    w 3400
    o o hm left | Export waits in ⋯ on Next, Waiting for and Projects
    w 2400
    p hm
    - o
    c mm -gone
    w 1200
    o o m1 left | It saves the list you see
    w 3200
    - o
    c mm +gone
    say | Cleaner outlines, calmer headings, one place to export.
    w 4000`,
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
  "1.259.0#568": `
    cap | Use GroupToDo as an app
    say | Its own window and icon, installed from the list or from Settings.
    # No example lines here: only the app's own labels. The stage is 190px.
    # Every press comes right after a callout on that same part. The last
    # question is the browser's own, so it is drawn plain.
    + pn card
    s pn | width:310px
    + hd h > pn | Getting started
    + r1 row > pn
    s r1 | justify-content:space-between;flex-wrap:nowrap;padding:5px 0;border-top:1px solid var(--border)
    + r1a > r1 | Bring notes from another app
    + r1b btn > r1 | Open
    + r2 row > pn
    s r2 | justify-content:space-between;flex-wrap:nowrap;padding:5px 0;border-top:1px solid var(--border)
    + r2a > r2 | Use as an app
    + r2b btn > r2 | Install or open
    + r3 row > pn
    s r3 | justify-content:space-between;flex-wrap:nowrap;padding:5px 0;border-top:1px solid var(--border)
    + r3a > r3 | Write a line and press Enter
    + r3b btn > r3 | Go
    w 1500
    o o r2b below
    w 1200
    o o r2b below | New: GroupToDo in a window of its own
    w 3600
    p r2b
    - o
    c pn +gone
    + dl card
    s dl | width:250px;margin:14px auto 0;box-shadow:var(--shadow)
    + dh h > dl | Install app
    + dn > dl | GroupToDo
    + db row > dl
    s db | margin-top:12px;justify-content:flex-end
    + dy btn pri > db | Install
    + dc btn > db | Cancel
    w 1500
    o o dy below | Your browser asks first
    w 3200
    p dy
    - o
    c dl +gone
    + wn win
    s wn | width:310px
    + wb bar > wn | GroupToDo
    + wt h > wn | Journal
    s wt | padding:8px 12px 44px
    w 1500
    o o wb below | No tabs, no address bar
    w 3400
    - o
    say | Back in the browser? Press Install or open in Settings to open it again.
    w 4500`,
  "1.258.1#567": `
    cap | Play a recording from a time
    say | A ▶ time on a line plays its recording from there, as in a video.
    # Examples here (allotment, rain barrel, seed potatoes, compost bin) are
    # used by no other animation. The stage is 190px: at most 6 lines at once.
    # Every press comes right after a callout on that same part.
    + pg col
    + h h > pg | 🎙 08:14 Allotment · rain barrel · seeds
    + l1 ln task > pg
    + l1a > l1 | Empty the rain barrel
    + l1b link > l1 | ▶ 0:04
    + l2 ln task > pg
    + l2a > l2 | Order seed potatoes
    + l2b link > l2 | ▶ 0:11
    + l3 ln task > pg
    + l3a > l3 | Mend the compost bin lid
    + l3b link > l3 | ▶ 0:19
    w 1200
    o o l2b right
    w 1200
    o o l2b right | New: where in the recording you said it
    w 3800
    p l2b
    - o
    s l2b | font-weight:700;text-decoration:underline
    + bar row > pg
    s bar | gap:10px;align-items:center;padding:4px 10px;border:1px solid var(--border);border-radius:12px;font-size:12px
    + bp > bar | ⏸
    + bl > bar
    s bl | display:inline-block;width:120px;height:4px;border-radius:2px;background:linear-gradient(90deg,var(--accent) 40%,var(--border) 40%)
    + bt quiet > bar | 0:11 / 0:27
    + bx btn > bar | ✕
    w 1200
    o o bar above | It plays from 0:11, in a player at the bottom
    w 4200
    - o
    o o l3b right | Another time jumps there
    w 3400
    p l3b
    - o
    s l2b | font-weight:400;text-decoration:none
    s l3b | font-weight:700;text-decoration:underline
    t bt | 0:19 / 0:27
    s bl | display:inline-block;width:120px;height:4px;border-radius:2px;background:linear-gradient(90deg,var(--accent) 70%,var(--border) 70%)
    w 2500
    o o bx left | ✕ closes the player
    w 3200
    p bx
    - o
    - bar
    s l3b | font-weight:400;text-decoration:none
    say | A recording dropped on a line plays from the start instead of downloading.
    w 4000`,
  "1.257.0#523": `
    cap | Notes, with the lines under it, in Simple
    say | Clarify Simple: one answer for a line and every line under it.
    # Examples here (book club, chapter twelve, cake tin, library hall,
    # winter tyres) are used by no other animation. The stage is 190px: at
    # most 6 lines at once. Every press comes right after a callout on it.
    + pg col
    + l0 ln > pg | Book club night
    + l1 ln > pg | read chapter twelve next
    s l1 | margin-left:18px
    + l2 ln > pg | the cake tin goes back
    s l2 | margin-left:18px
    + l3 ln > pg | library hall in March
    s l3 | margin-left:18px
    + f row > pg
    s f | gap:6px;margin-top:6px
    + bn btn > f | Just a note  N
    + ba btn > f | Notes, with the 3 under it  0
    + bt btn pri > f | Something to do  T
    w 1500
    o o ba below
    w 1200
    o o ba below | New: the line and all 3 under it, in one go
    w 3800
    p ba
    - o
    - l0
    - l1
    - l2
    - l3
    + l4 ln > pg | Swap the winter tyres
    - ba
    w 1500
    say | One Undo takes all four back. All answers has it on 0 too.
    w 3500`,
  "1.247.0#555": `
    cap | The Report opens on projects
    say | The Report now lists the projects worked on, not each task.
    # Examples here (greenhouse, choir concert, yearly tax return, bicycle
    # shed) are used by no other animation. The stage is 190px: at most
    # 6 lines at once. Every press comes right after a callout on that part.
    + pg col
    + f row > pg
    s f | gap:6px
    + fw field > f | Month
    + sgt btn > f | Tasks
    + sgp btn pri > f | Projects
    + s1 quiet > pg | 3 projects worked on · 1 finished · 9 tasks done
    w 1200
    o o sgp below
    w 1200
    o o sgp below | New: the Report opens on Projects
    w 3800
    - o
    + hf quiet > pg | FINISHED  1
    + r1 ln > pg | Yearly tax return
    + r1s quiet > pg | ✓ Finished 2 Dec
    s r1s | margin-left:14px;font-size:12px
    w 1200
    o o r1+r1s right
    w 1200
    o o r1+r1s right | Finished: the day it closed
    w 3800
    - o
    - hf
    - r1
    - r1s
    + hg quiet > pg | STILL GOING  2
    + r2 ln > pg | Greenhouse frame
    + r2s row > pg
    s r2s | margin-left:14px;font-size:12px;gap:6px;align-items:center
    + r2b > r2s
    s r2b | display:inline-block;width:60px;height:5px;border-radius:3px;background:linear-gradient(90deg,var(--ok) 60%,var(--border) 60%)
    + r2t quiet > r2s | 6 done · 4 to do
    + r3 ln > pg | Choir spring concert
    + r3s row > pg
    s r3s | margin-left:14px;font-size:12px;gap:6px;align-items:center
    + r3b > r3s
    s r3b | display:inline-block;width:60px;height:5px;border-radius:3px;background:linear-gradient(90deg,var(--ok) 25%,var(--border) 25%)
    + r3t quiet > r3s | 2 done · 6 to do
    w 1200
    o o r2s right
    w 1200
    o o r2s right | Still going: done, and what is left
    w 4200
    - o
    o o sgt below
    w 1200
    o o sgt below | Tasks shows each task, as before
    w 3200
    p sgt
    - o
    c sgt +pri
    c sgp -pri
    - s1
    - hg
    - r2
    - r2s
    - r3
    - r3s
    + t1 ln task > pg | Glue the bicycle shed hinges
    + t2 ln task > pg | Print the concert programme
    w 1500
    say | Copy as text and Export to Excel give the list you see.
    w 3500`,
  "1.244.0#546": `
    cap | Search inside attached files
    say | A word that is only in a file on a line now finds the line.
    # Examples here (heating engineer, boiler pressure, service report,
    # November) are used by no other animation. The stage is 190px: at most
    # 6 lines at once. Every press comes right after a callout on that part.
    + pg col
    + h h > pg | Flat upkeep
    + l1 ln task > pg
    + l1a > l1 | Call the heating engineer
    + l1b link > l1 | 📎 Service report.pdf
    w 1200
    o o l1b right
    w 1200
    o o l1b right | The file says the boiler pressure dropped
    w 3800
    - o
    k /
    w 900
    k
    - h
    - l1
    + f field > pg
    ty f | boiler pressure
    w 600
    k Enter
    w 700
    k
    + wl row > pg
    s wl | font-size:12px;gap:4px
    + wla quiet > wl | 1 PDF is not searched yet.
    + rb link > wl | Read it
    + h1 quiet > pg | RESULTS  0
    + e1 quiet > pg | No matches.
    w 1200
    o o rb right
    w 1200
    o o rb right | A PDF is read in a tab of its own, once
    w 4000
    p rb
    - o
    - wl
    - h1
    - e1
    + tb card > pg
    + tb1 h > tb | Reading PDFs for Search
    + tb2 quiet > tb | Reading Service report.pdf (1 of 1)…
    w 1800
    t tb1 | Done
    t tb2 | 1 PDF read. Search finds their words now.
    w 1800
    - tb
    + h1 quiet > pg | RESULTS  1
    + r1 ln task > pg | Call the heating engineer
    + x1 row > pg
    s x1 | margin-left:24px;font-size:12px;gap:4px
    + x1a quiet > x1 | 📎 Service report.pdf ·
    + x1b > x1 | …the
    + x1c mark > x1 | boiler
    + x1d mark > x1 | pressure
    + x1e > x1 | dropped twice in November…
    w 1200
    o o x1 below
    w 1500
    o o x1 below | New: which file, and its words around the find
    w 4500
    - o
    say | Text, Word, LibreOffice, PowerPoint and Excel files are read when attached; PDFs when you say Read.
    w 4500`,
  "1.243.0#545": `
    cap | Close matches in Search
    say | Search no longer leaves out a line that lacks one of your words.
    # Examples here (violin strings, recital, ukulele, Saturday) are used by
    # no other animation. The stage is 190px: at most 6 lines at once.
    + pg col
    + f field > pg
    ty f | violin strings
    w 600
    k Enter
    w 700
    k
    + h1 quiet > pg | RESULTS  1
    + r1 ln task > pg
    + r1a > r1 | Buy
    + r1b mark > r1 | violin
    + r1c mark > r1 | strings
    + r1d > r1 | before the recital
    + h2 quiet > pg | CLOSE MATCHES  2 · most of the words
    + c1 ln task > pg
    + c1a > c1 | Spare
    + c1b mark > c1 | strings
    + c1c > c1 | for the ukulele
    + c2 ln > pg
    + c2a mark > c2 | Violin
    + c2b > c2 | lesson moves to Saturday
    w 1200
    o o h2 below
    w 1500
    o o h2 below | New: lines with most of your words, under the results
    w 4200
    o o c1b right
    w 1200
    o o c1b right | The words each line has are marked
    w 4200
    - o
    say | When no line has every word, Results says so and the close matches come right under it.
    - r1
    - c1
    - c2
    - h1
    - h2
    t f |
    w 600
    ty f | violin recital Saturday
    w 600
    k Enter
    w 700
    k
    + h1 quiet > pg | RESULTS  0
    + e1 quiet > pg | No line has every word.
    + h2 quiet > pg | CLOSE MATCHES  2 · most of the words
    + c1 ln task > pg
    + c1a > c1 | Buy
    + c1b mark > c1 | violin
    + c1c > c1 | strings before the
    + c1d mark > c1 | recital
    + c2 ln > pg
    + c2a mark > c2 | Violin
    + c2b > c2 | lesson moves to
    + c2c mark > c2 | Saturday
    w 1200
    o o e1 below
    w 1200
    o o e1 below | Never a dead end
    w 4000
    - o
    w 1500`,
  "1.241.0#543": `
    cap | Save a talk as an Impress file
    say | Present ▾ now saves the whole talk as a file for LibreOffice Impress.
    # Examples here (harbour festival, ferry, lanterns, volunteers) are used by
    # no other animation. The stage is 190px: at most 6 lines at once.
    # Every press comes right after a callout on that same part.
    + pg col
    + hd row > pg
    + h h > hd | Harbour festival
    + pr btn > hd | ▶ Present
    + mo btn > hd | ▾
    + l1 ln > pg | Ferry times
    + l2 ln > pg | Lanterns at dusk
    + l3 ln > pg | Thank the volunteers
    w 1500
    o o mo below
    w 1500
    o o mo below | ▾ opens the options for presenting
    w 3600
    p mo
    - o
    - l1
    - l2
    - l3
    + m menu > pg
    + i1 item > m | With presenter window
    + i2 item > m | Full screen in this tab
    + i3 item > m | Count down to the start…
    + i4 item > m | Save as Impress file (.odp)
    + i5 item > m | Save as PowerPoint file (.pptx)
    w 1200
    o o i4 right
    w 1500
    o o i4 right | New: the whole talk as a file
    w 4200
    p i4
    - o
    - m
    + cd card > pg
    + c1 h > cd | Saved: Harbour festival.odp
    + c2 quiet > cd | 4 slides, in your downloads.
    w 1500
    o o cd below
    w 1500
    o o cd below | A tab of its own writes it, then says what it saved
    w 4500
    - o
    say | Open it in Impress: each click lights what it lights here, and the words stay words you can edit.
    w 1500
    o o c1 below | Your notes come along as speaker notes
    w 4800
    - o`,
  "1.240.0#274": `
    cap | Copy a line with every line below it
    say | A line with lines under it can now be copied whole, from its ☰ menu.
    # Examples here (birthday picnic, lemon cake, cousins, folding chairs) are
    # used by no other animation. The stage is 190px: at most 6 lines at once.
    # Every press comes right after a callout on that same part.
    + pg col
    + l1 ln task > pg | Plan the birthday picnic
    + g1 chip > l1 | #Summer
    + m1 btn > pg | ☰
    s m1 | position:absolute;top:4px;left:0
    s l1 | margin-left:30px
    + l2 ln > pg | Bake the lemon cake
    s l2 | margin-left:52px
    + l3 ln task > pg | Invite the cousins
    s l3 | margin-left:52px
    + l4 ln > pg | Note any allergies
    s l4 | margin-left:74px
    + l5 ln > pg | Borrow folding chairs
    s l5 | margin-left:52px
    w 1500
    o o l1+l2+l3+l4+l5 right
    w 1500
    o o l1+l2+l3+l4+l5 right | A line, and the lines under it
    w 3900
    o o m1 below
    w 1500
    o o m1 below | ☰ opens the line's menu
    w 3300
    p m1
    - o
    + m menu > pg
    s m | top:34px;left:0
    + i1 item > m | Copy embed
    + i2 item > m | Copy text
    + i3 item > m | Copy with lines below
    + i4 item > m | Refile
    w 1200
    o o i3 right
    w 1500
    o o i3 right | New: the line and every line under it
    w 4200
    p i3
    - o
    - m
    + cp quiet > pg | Copied with the lines below.
    w 2200
    - l1
    - l2
    - l3
    - l4
    - l5
    - cp
    say | Paste it in a mail or another app: the same lines, as plain bullets.
    + cd card > pg
    + p1 > cd | - TODO Plan the birthday picnic
    s p1 | white-space:pre;font-family:var(--mono);font-size:12px
    + p2 > cd |   - Bake the lemon cake
    s p2 | white-space:pre;font-family:var(--mono);font-size:12px
    + p3 > cd |   - TODO Invite the cousins
    s p3 | white-space:pre;font-family:var(--mono);font-size:12px
    + p4 > cd |     - Note any allergies
    s p4 | white-space:pre;font-family:var(--mono);font-size:12px
    + p5 > cd |   - Borrow folding chairs
    s p5 | white-space:pre;font-family:var(--mono);font-size:12px
    w 1500
    o o cd right
    w 1500
    o o cd right | Each level two spaces deeper
    w 4200
    o o p1 right
    w 1500
    o o p1 right | Its state comes along. #tags and properties stay behind
    w 5100
    - o`,
  "1.239.0#536": `
    cap | Chores: the next round goes in wherever you tick
    say | Tick a chore on any page, and its next round is set up at once.
    # Examples here (bathroom floor, freezer, Jonas) are used by no other animation.
    # The stage is 190px: at most 6 lines at once. Every press comes right
    # after a callout on that same part.
    + pg col
    + h h > pg | Week 49
    + c1 ln task > pg | Mop the bathroom floor
    + x1 chip > c1 | @home/bathroom
    + r1 chip > c1 | ↻ weekly
    + c2 ln task > pg | Defrost the freezer
    + x2 chip > c2 | @home/kitchen
    + r2 chip > c2 | ↻ every 3 months
    w 1500
    o o c1 right
    w 1500
    o o c1 right | Tick it off, here on the week page
    w 3900
    p c1
    c c1 +done
    - o
    + t1 row > pg
    + tt quiet > t1 | ✓ Mop the bathroom floor · next Mon 7 Dec, Jonas
    + u btn > t1 | Undo
    w 900
    o o t1 below
    w 1500
    o o t1 below | The next round is in, for whose turn it is. Undo takes both back
    w 5100
    - o
    - t1
    say | A chore you sometimes skip can ask each time instead.
    o o r2 right
    w 1500
    o o r2 right | Its ↻ opens Repeats
    w 3600
    p r2
    - o
    - h
    - c1
    - c2
    + dt h > pg | Repeats
    + dq quiet > pg | How often
    + dp row > pg
    + d0 btn > dp | Never
    + d1 btn > dp | Daily
    + d2 btn > dp | Every weekday
    + d3 btn > dp | Weekly
    + d4 btn > dp | Monthly
    + d5 btn > dp | Yearly
    + d6 btn on > dp | Custom…
    + pv quiet > pg | “every 3 months on the 2nd” — next Today, Tue 2 Mar, Wed 2 Jun, Thu 2 Sep
    + ab ln box > pg | Ask each time before the next one goes in
    + dr row > pg
    + dc btn > dr | Cancel
    + sv btn pri > dr | Save
    w 1200
    o o ab right
    w 1500
    o o ab right | New: tick Ask each time
    w 3900
    p ab
    c ab +done
    s ab | text-decoration:none;color:var(--fg)
    w 900
    o o sv right
    w 1500
    o o sv right | And Save
    w 2700
    p sv
    - o
    - dt
    - dq
    - dp
    - pv
    - ab
    - dr
    + h2 h > pg | Week 49
    + m2 ln task done > pg | Mop the bathroom floor
    + v2 chip > m2 | @home/bathroom
    + e2 ln task > pg | Defrost the freezer
    + y2 chip > e2 | @home/kitchen
    + z2 chip > e2 | ↻ every 3 months on the 2nd
    w 1200
    say | Ticked, that one asks Again?, and waits until you answer.
    o o e2 right
    w 1500
    o o e2 right | Tick it off
    w 3000
    p e2
    c e2 +done
    - o
    + ag col > pg
    + ah row > ag
    + at h > ah | Again?
    + ax quiet > ah | ✕
    + a1 quiet > ag | “Defrost the freezer” repeats every 3 months on the 2nd. Put the next one on Tue 2 Mar?
    + ar row > ag
    + al btn > ar | Leave it
    + ay btn pri > ar | Yes, Tue 2 Mar
    w 900
    o o ag above
    w 1500
    o o ag above | It stays until you answer, so no round is lost
    w 4500
    o o ay right
    w 1500
    o o ay right | Yes puts it in
    w 3000
    p ay
    - o
    - ag
    + nx quiet > pg | Next one on Tue 2 Mar, for Jonas.
    w 900
    o o nx right
    w 1500
    o o nx right | In for Tue 2 Mar
    w 3600
    - o`,
  "1.238.0#523": `
    cap | The review steps start in Simple
    say | Clarify, Review actions, Review projects and the calendar now start in Simple: one question at a time.
    # Examples here (dry cleaning, October) are used by no other animation.
    # The stage is 190px: at most 6 lines at once. Every press comes right
    # after a callout on that same part.
    + pg col
    + sw row > pg
    + sa btn > sw | All answers
    + ss btn pri > sw | Simple
    + nt row > pg
    + nts quiet > nt | This step starts in Simple now: one question at a time. To see every answer at once, press All answers.
    + nx btn > nt | ✕
    + dh h > pg | Tuesday, October 6
    + l ln lit > pg | Collect the dry cleaning
    + r row > pg
    + n btn > r | ✎ Just a note
    + t btn pri > r | ⚡ Something to do
    w 1500
    o o ss right
    w 1500
    o o ss right | Simple is where each step starts
    w 4200
    o o nt below
    w 1500
    o o nt below | Used All answers before? This is said once, beside the switch
    w 5400
    o o sa right
    w 1500
    o o sa right | Every answer at once is one press away
    w 4500
    p sa
    - o
    - nt
    - r
    c sa +pri
    c ss -pri
    s sa | background:var(--accent);color:#fff;border-color:var(--accent)
    say | All answers: every kind of answer for the line, side by side.
    + g1 quiet > pg | Something to do: To do · Waiting for · Project
    + g2 quiet > pg | Not now: Someday/maybe · Idea to explore
    + g3 quiet > pg | Nothing to do: Done already · Leave it as a note · …
    w 1500
    o o g1+g2+g3 right
    w 1500
    o o g1+g2+g3 right | All the answers, as before
    w 4200
    o o sw right
    w 1500
    o o sw right | Remembered: this step opens this way next time
    w 4800
    - o`,
  "1.237.0#534": `
    cap | Calendar, Simple: two weeks back, four ahead
    say | Look back and Look ahead can be Simple too: six weeks in a strip, then one meeting at a time.
    # Examples here (broker, Lisbon…) are used by no other animation.
    # The stage is 190px: at most 6 lines at once. Every press comes right
    # after a callout on that same part.
    + pg col
    + st row > pg
    + w1 chip > st | W10
    + w2 chip acc > st | W11
    s w2 | background:var(--accent);color:#fff;border-color:var(--accent)
    + w3 chip > st | W12
    + w4 chip > st | W13
    + w5 chip > st | W14
    + w6 chip > st | W15
    + h h > pg | Thursday 12 March
    + m1 ln dim > pg | 09:00 Team stand-up
    + m2 ln lit > pg | 14:00 Insurance review with the broker
    + q quiet > pg | Anything left to do from it?
    + r row > pg
    + n btn > r | Nothing
    + t btn pri > r | A to do
    w 1500
    o o st below
    w 1500
    o o st below | Two weeks back, four ahead. The week asked about is marked
    w 5100
    o o m2 right
    w 1500
    o o m2 right | Back: each meeting, its notes left out
    w 4200
    o o t below
    w 1500
    o o t below | Something came out of it? Type the to do
    w 4200
    p t
    - o
    - q
    - r
    + f field > pg
    ty f | Send the broker the meter photos
    k Enter
    w 700
    k
    - f
    + k1 ln task > pg | Send the broker the meter photos
    s k1 | margin-left:22px
    w 900
    o o k1 right
    w 1500
    o o k1 right | A to do, under the meeting
    w 3900
    - o
    say | Then ahead: each week asks if anything needs preparing.
    - m1
    - m2
    - k1
    c w2 -acc
    s w2 | background:none;color:var(--fg2);border-color:var(--border2)
    c w3 +acc
    s w3 | background:var(--accent);color:#fff;border-color:var(--accent)
    t h | 16 to 22 March
    + a1 ln > pg | Tue 19:00 Parents' evening
    + a2 ln > pg | Fri 07:30 Flight to Lisbon
    + q2 quiet > pg | Anything to prepare for this week?
    + r2 row > pg
    + n2 btn > r2 | Nothing
    + t2 btn pri > r2 | A to do
    w 1500
    o o w3+h right
    w 1500
    o o w3+h right | The week and what is on it
    w 3900
    o o n2 below
    w 1500
    o o n2 below | Nothing to get ready? On to the next week
    w 4200
    p n2
    - o
    c w3 -acc
    s w3 | background:none;color:var(--fg2);border-color:var(--border2)
    c w4 +acc
    s w4 | background:var(--accent);color:#fff;border-color:var(--accent)
    t h | 23 to 29 March
    - a1
    - a2
    - q2
    - r2
    + e quiet > pg | No meetings on the calendar.
    + q4 quiet > pg | Anything to prepare for this week?
    + r4 row > pg
    + n4 btn > r4 | Nothing
    + t4 btn pri > r4 | A to do
    w 2500`,
  "1.236.0#533": `
    cap | Review projects, Simple: what done looks like, then Someday or Active
    say | The full project review can be Simple too: one project at a time, with its page.
    # Examples here (allotment, compost, seed potatoes…) are used by no other animation.
    # The stage is 190px: at most 6 lines at once. Every press comes right
    # after a callout on that same part.
    + pg col
    + h h > pg | Allotment plot
    + nb chip acc > h | New from Clarify
    s nb | display:inline-block;width:auto;margin-left:8px;vertical-align:2px
    + l1 ln > pg | Turn the compost
    + l2 ln > pg | Order seed potatoes
    + l3 ln > pg | Fix the gate latch
    + q quiet > pg | What does done look like?
    + f field > pg
    w 1500
    o o h right
    w 1500
    o o h right | New projects from Clarify come first
    w 4200
    o o l1+l2+l3 right
    w 1500
    o o l1+l2+l3 right | Its page, to scroll for the context
    w 4200
    o o q+f right
    w 1500
    o o q+f right | First: what does done look like?
    w 4200
    - o
    ty f | Beds dug, seeded and watered
    k Enter
    w 700
    k
    - q
    - f
    + o2 quiet > pg | Done when: Beds dug, seeded and watered
    + r row > pg
    + n btn > r | Someday
    + t btn pri > r | Active
    say | Enter keeps it. Then one question: Someday, or Active?
    w 1200
    o o t right
    w 1500
    o o t right | Active: on this week
    w 3900
    p t
    - o
    - h
    - l1
    - l2
    - l3
    - o2
    - r
    say | It is marked reviewed, and the next project comes.
    + h2 h > pg | Loft insulation
    + x1 ln > pg | Order the joists
    + x2 ln > pg | Hire a skip for the old boards
    + o3 quiet > pg | Done when: Warm loft, boarded over
    + r3 row > pg
    + n3 btn > r3 | Someday
    + t3 btn pri > r3 | Active
    + lt quiet > pg | ✓ Last: “Allotment plot” → Active · Undo that
    w 1200
    o o o3+r3 right
    w 1500
    o o o3+r3 right | It knows what done looks like, so only its status is asked
    w 5100
    - x1
    - x2
    o o lt right
    w 1500
    o o lt right | What the last answer did, and Undo
    w 4200
    - o`,
  "1.235.0#532": `
    cap | Review actions, Simple: only what is missing
    say | Review actions can be Simple: one action at a time, in its page, and only what it lacks is asked.
    # Examples here (electrician, fuse box, water pipes) are used by no other animation.
    # The stage is 190px: at most 6 lines at once. Every press comes right
    # after a callout on that same part.
    + pg col
    + h h > pg | Holiday cottage
    + a ln dim > pg | Drain the water pipes
    + b ln lit > pg | the electrician about the fuse box
    + q quiet > pg | Missing: a verb · then a context
    + r row > pg
    + n btn > r | Another verb…
    + t btn pri > r | Ask: “Ask the electrician about the fuse box”
    w 1500
    o o b right
    w 1500
    o o b right | The action, lit in its page
    w 3900
    o o q right
    w 1500
    o o q right | Only what it lacks: a verb, then a context
    w 4500
    o o t below
    w 1500
    o o t below | Enter: the likeliest, shown as the line will read
    w 4500
    p t
    - o
    t b | Ask the electrician about the fuse box
    t q | Missing: a context
    t n | Another context…
    t t | @computer
    w 1500
    o o n below
    w 1500
    o o n below | A: another, from a short list
    w 3900
    p n
    - o
    + m menu > pg | Another context
    s m | top:60px;left:40px
    + m1 item > m | @calls
    + m2 item > m | @errands
    + m3 item > m | @home
    + m4 item quiet > m | New context…
    w 1200
    o o m1 right
    w 1500
    o o m1 right | The one that fits
    w 3600
    p m1
    - o
    - m
    + bc chip ctx > b | @calls
    - q
    - r
    + lt quiet > pg | ✓ Last: “Ask the electrician about the fuse box” → @calls · Undo that
    c b -lit +dim
    c a +lit -dim
    + q3 quiet > pg | Missing: a context
    say | Both are written on the line. The next action without a context is asked.
    w 1500
    o o a+q3 right
    w 1500
    o o a+q3 right | It has its verb, so only the context is asked
    w 4500
    - o
    w 300
    o o lt right
    w 1500
    o o lt right | What the last answer did, and Undo
    w 4500
    - o`,
  "1.233.0#540": `
    cap | Getting started: learn each page by using it
    say | Getting started sits at the foot of the sidebar: a short list of first jobs.
    # Examples here (piano tuner) are used by no other animation.
    # The stage is 190px: at most 6 lines at once. Every press comes right
    # after a callout on the same button, and the way from page to page is shown.
    + pg col
    + lb btn > pg | Getting started · 0 of 10
    s lb | align-self:flex-start
    w 1500
    o o lb right
    w 1500
    o o lb right | 10 first jobs. Click to see them
    w 4200
    p lb
    - o
    - lb
    say | One job for each page. Each one ticks itself when you do it.
    + h h > pg | Getting started
    + i ln box > pg | Bring notes from another app
    + io btn > i | Open
    + ix btn > i | ✕
    + a ln box > pg | Write a line and press Enter
    + ag btn > a | Go
    + b ln box > pg | Tick an action off
    + bg btn > b | Go
    + c ln box > pg | Chase one: ask for an update
    + cg btn > c | Go
    w 1500
    o o i right
    w 1500
    o o i right | First, if you have notes in another app. ✕ if not
    w 5100
    o o a+ag right
    w 1500
    o o a+ag right | Go opens the page where the job is done
    w 4800
    p ag
    - o
    - h
    - i
    - a
    - b
    - c
    say | The first time you open a page, it offers to show you round.
    + dn h > pg | ‹  Monday 7 December  ›
    + rq quiet > pg | Add a task on top. Write your day below.
    + rr row > pg
    + rn btn > rr | Not now
    + rs btn pri > rr | Show me round (4 parts)
    w 1500
    o o rs below
    w 1500
    o o rs below | Lights up the page's parts, one at a time
    w 4500
    p rs
    - o
    - rq
    - rr
    + tk quiet > pg | Tasks
    + du ln > pg | + Add a task
    + jh quiet > pg | Journal
    w 900
    o o dn below
    w 1500
    o o dn below | 1 of 4 · The day. Step back or forward, or tap the date.
    w 5100
    o o du right
    w 1500
    o o du right | 2 of 4 · Add a task to today. Enter keeps you here for the next.
    w 5100
    o o tk+du right
    w 1500
    o o tk+du right | 3 of 4 · Tasks due today, plus Started earlier. Add a task at the top.
    w 5100
    o o jh right
    w 1500
    o o jh right | 4 of 4 · Your day page, one per area. Click a line to write.
    w 4200
    - o
    say | Now the job itself: write a line and press Enter.
    + l1 ln > pg
    ty l1 | Book the piano tuner
    k Enter
    w 700
    k
    + lb btn > pg | Getting started · 1 of 10
    s lb | align-self:flex-start;margin-top:6px
    w 1200
    o o lb right
    w 1500
    o o lb right | Counted: 1 of 10. Open the list again
    w 4500
    p lb
    - o
    - dn
    - du
    - tk
    - jh
    - l1
    - lb
    say | Write a line is ticked. Nothing to press. The next job is waiting.
    + h h > pg | Getting started
    + i ln box > pg | Bring notes from another app
    + io btn > i | Open
    + ix btn > i | ✕
    + a ln box done > pg | Write a line and press Enter
    + ad quiet > a | Done · Journal
    s ad | text-decoration:none;display:inline-block;margin-left:8px
    + b ln box > pg | Tick an action off
    + bg btn > b | Go
    + sec quiet > pg | Lines inside lines
    + r1 ln box > pg | Tab puts a line under the one above
    + r1s btn > r1 | Show
    w 1500
    o o a right
    w 1500
    o o a right | Done when you did it, and it says where
    w 4500
    o o sec+r1 right
    w 1500
    o o sec+r1 right | The four outline rules. Show plays each on its page
    w 5400
    - o`,
  "1.232.0#539": `
    cap | Weekly review: a checklist inside a step
    say | Some steps cover several places. Loose papers are in the tray, your notebook, your wallet.
    # Examples here (glovebox, tray, wallet…) are used by no other animation.
    # The stage is 190px: at most 6 lines at once. Every press comes right
    # after a callout on that same part.
    + pg col
    + b ln > pg | 1  Collect loose papers
    + sl col > pg
    + s1 ln box > sl | Inbox tray
    + s2 ln box > sl | Notebook or paper journal
    + s3 ln box > sl | Wallet and pockets
    s sl | margin-left:22px
    + ad btn > pg | + Add a substep
    s ad | margin-left:22px;align-self:flex-start
    + c btn pri > pg | Done · next: Empty your inboxes
    s c | align-self:flex-start
    w 1500
    o o b+s1+s2+s3 right
    w 1500
    o o b+s1+s2+s3 right | The step you are on shows its checklist
    w 4200
    say | Tick each place as you clear it.
    o o s1 right
    w 1500
    o o s1 right | Tick a place once it is clear
    w 3600
    p s1
    c s1 +done
    w 600
    o o s2 right
    w 1200
    o o s2 right | And the next one
    w 2700
    p s2
    c s2 +done
    w 900
    - o
    say | A place missing? Add it. It is there next week too.
    o o ad right
    w 1500
    o o ad right | A new line on this step's list
    w 3900
    p ad
    - o
    - c
    + s4 ln box > sl
    ty s4 | Glovebox
    w 900
    - ad
    say | Tick the rest. The last box ticks the step itself.
    o o s3 right
    w 1500
    o o s3 right | Tick the rest
    w 2700
    p s3
    c s3 +done
    w 600
    o o s4 right
    w 1200
    o o s4 right | The last box
    w 2700
    p s4
    c s4 +done
    w 500
    c b +done
    o o b right
    w 1200
    o o b right | And the step is ticked with it
    w 3600
    - o
    + c2 btn pri > pg | Done · next: Empty your inboxes
    s c2 | align-self:flex-start
    w 1200
    o o c2 right
    w 1500
    o o c2 right | Goes on to the next step
    w 4500
    - o`,
  "1.231.0#537": `
    cap | Weekly review: the step you are on stays on screen
    say | The weekly review is a list of steps. Some steps open another page to do the work.
    # The stage waits for Play, so the headline and this intro are read first.
    # Each callout: the part first, to read it (1.5 s), then its words
    # (1.5 s + 0.3 s a word).
    + pg col
    + h h > pg | Weekly review
    + r row > pg
    + bb btn pri > r | Continue at step 4 ›
    + a ln done > pg | 3  Empty your head
    + b ln > pg | 4  Clarify to zero
    + bn quiet > pg | Each Journal line of the last two weeks, one at a time.
    w 1500
    o o b+bn right
    w 1500
    o o b+bn right | You are on step 4 of 12
    w 3600
    o o bb right
    w 1500
    o o bb right | Opens Clarify, where you sort the lines
    w 3600
    p bb
    - o
    - h
    - a
    - b
    - bn
    - r
    say | The step stays on top while you work.
    + s card > pg
    s s | background:var(--accent-soft);border-color:color-mix(in srgb,var(--accent) 25%,transparent)
    + sk quiet > s | Step 4 of 12 · Get clear
    + st > s | Clarify to zero
    + sr row > s
    + sb btn > sr | ‹ Weekly review
    + sd btn pri > sr | Done · next: Review next actions
    + h2 h > pg | 1 note from your Journal to clarify
    + j1 ln lit > pg | Call the dentist
    w 1500
    o o st+sk right
    w 1500
    o o st+sk right | The step you are on, and how far you have come
    w 4800
    - o
    say | Do the step here, as always.
    o o j1 right
    w 1500
    o o j1 right | Sort each line
    w 3600
    c j1 -lit +task
    w 1200
    say | Done · next ticks step 4 and opens step 5.
    o o sd below
    w 1500
    o o sd below | Ticks this step and opens the next
    w 4200
    p sd
    - o
    t sk | Step 5 of 12 · Get current
    t st | Review next actions
    t sd | Done · next: Look back: last 2 weeks
    t h2 | 1 action without a verb or context
    - j1
    + c3 ln > pg | Call the plumber
    w 2500
    say | ‹ Weekly review takes you back to the list of steps.
    w 1200
    o o sb below
    w 1500
    o o sb below | Back to the list, any time
    w 4200
    - o`,
  "1.230.0#516": `
    cap | Catch up with an AI: a short review after
    say | Apply puts the AI's new lines on today's page.
    # One spotlight from the first callout to the end: it moves from part to
    # part, never back to everything. A part first, to read it, then its words,
    # 1.5 s + 0.3 s a word (callout and part). After a click it moves to the result.
    + pg col
    + h h > pg | Friday 27 November
    + hd ln > pg | ✦ Catch-up from AI · 14:05
    + a ln d1 > pg | Book the venue [[Office move]]
    + b ln d1 > pg | Client liked the draft [[Website refresh]]
    + c ln d1 > pg | Renew the parking permit
    w 2500
    o o hd right
    w 1500
    o o hd right | One heading: the AI wrote these
    w 4800
    o o a right
    w 1500
    o o a right | Linked to its project
    w 4500
    say | Then Clarify asks about each line, the Simple way: something to do, or a note?
    o o a right
    c a +lit
    + ai chip acc > a | ✦ Written by AI
    + r row > pg
    + n btn > r | ✎ Just a note
    + t btn pri > r | ⚡ Something to do
    w 1500
    o o ai below | Says who wrote it
    w 3900
    o o t+a right
    w 1000
    o o t+a right | Makes this line a to-do
    w 5000
    p t
    - ai
    c a -lit +task
    o o a right
    w 1200
    c b +lit
    o o n+b right
    w 1000
    o o n+b right | Keeps this line as a note
    w 5000
    p n
    c b -lit
    o o b right
    w 1200
    c c +lit
    o o t+c right
    w 1200
    p t
    c c -lit +task
    o o c right
    w 1200
    say | Then each to-do gets only what it still lacks, such as a context.
    - r
    c c +lit
    + q col > pg
    + qq quiet > q | Where, or with what, can you do it?
    + r2 row > q
    + x chip ctx > r2 | @Phone
    + y chip ctx > r2 | @Errands
    o o q right
    w 1500
    o o q right | Only what is missing is asked
    w 4500
    p y
    + cc chip ctx > c | @Errands
    c c -lit
    o o c right
    w 1500
    say | It ends with what became of them.
    - q
    + s card > pg | 3 lines sorted: 2 to-dos, 1 note
    o o s above
    w 1500
    o o s above | A summary of what you sorted
    w 5100`,
  "1.229.0#527": `
    cap | Waiting for: + who
    say | Point at a waiting-for that names nobody, and it shows + who.
    + pg col
    + h h > pg | Waiting for
    + ga quiet > pg | Person A  1
    + a ln task > pg | Quote from the printer
    + aw chip wait > a | 3 days
    + gb quiet > pg | Unassigned  1
    + b ln task > pg | Reply on the offer
    + bw chip acc > b | + who
    w 2500
    o o b right
    w 1500
    o o bw+b right | Nobody is named: who owes it?
    w 4500
    p bw
    + m menu > pg | Waiting on whom?
    s m | top:54px;left:150px
    + mf field > m | Filter people
    + m1 item > m | Person A
    + m2 item > m | Person B
    + m3 item quiet > m | someone else…
    o o m right
    w 1500
    o o m right | Pick from your people, or type a name
    w 4800
    p m2
    - m
    - bw
    t gb | Person B  1
    say | The line is under Person B now and asks for no context.
    o o gb+b right
    w 1200
    o o gb+b right | Waiting on Person B
    w 4000`,
};
