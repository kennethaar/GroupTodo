/* What's new animations (#471), one per new thing with something new to see,
   keyed by newsAnimKey (version, and "#issue" when it has one). Each is a
   text script, one step a line, read by newsSteps. Keep only the newest 30: new users never saw the old
   look, so an older one is deleted when a new one comes. */
const NEWS_ANIM = {
  "1.283.0#345": `
    cap | Names are hidden in the AI's prompt
    say | Copy for AI, Plan. People, organisations and addresses go as placeholders.
    # Examples here (Petra Lind, Kornblomst, VELORA, the tasting menu) are used
    # by no other animation. The parts match aiDialog and aiHideRow: the count,
    # Hide this too?, the copy button, the folded prompt, then step 2.
    + pg col
    s pg | width:430px;font-size:11.5px;gap:5px
    + tt > pg | Plan it with an AI
    s tt | font-weight:700
    + s1 quiet > pg | 1. COPY THIS TO YOUR AI
    s s1 | font-size:10px
    + hd > pg | ▸ 2 names and contact details hidden
    + ms row > pg
    s ms | gap:6px;align-items:center
    + mq > ms | Hide this too?
    + mc btn > ms | VELORA
    s mc | padding:1px 9px;border-radius:99px
    + cp btn pri > pg | Copy the prompt
    s cp | align-self:flex-start
    + rd > pg | ▸ Read the prompt: a name may be missed
    + pr card gone > pg
    s pr | padding:5px 9px;font-family:var(--mono);font-size:10.5px
    + p1 > pr | TODO Agree the tasting menu with #person1
    + p2 > pr | at #org1, for the #name1 evening
    + s2 quiet gone > pg | 2. PASTE ITS ANSWER HERE
    s s2 | font-size:10px
    + an card gone > pg
    s an | padding:5px 9px;font-size:11px
    + a0 quiet > an | Paste the AI's answer here
    + a1 > an
    + sy quiet gone > pg | The names are back.
    + cr btn gone > pg | Create
    s cr | align-self:flex-end
    + ts card gone > pg
    s ts | padding:6px 10px;font-size:11px
    + tst > ts | Made the project “Evening at Kornblomst” with its next action. Ctrl+Z takes it back.
    + tso btn > ts | Open
    w 900
    o o mc below
    w 600
    o o mc below | It missed one. Click to hide it too
    w 2600
    p mc
    - o
    c ms +gone
    t hd | ▸ 3 names and contact details hidden
    w 1300
    o o rd below
    w 600
    o o rd below | See what the AI gets
    w 2200
    p rd
    - o
    t rd | ▾ Read the prompt: a name may be missed
    c pr -gone
    w 800
    o o pr above
    w 600
    o o pr above | #person1 stands for a name. The AI can still follow
    w 3500
    o o cp below
    w 600
    o o cp below | Copy it and paste it in your AI
    w 2400
    p cp
    - o
    c s1 +gone
    c hd +gone
    c cp +gone
    c rd +gone
    c pr +gone
    c s2 -gone
    c an -gone
    c cr -gone
    w 1200
    o o an below
    w 600
    o o an below | The AI answers about #person1. Paste it here
    w 3000
    p an
    - o
    c a0 -quiet
    t a0 | Evening at Kornblomst
    t a1 | TODO Call Petra Lind about the tasting menu
    c sy -gone
    c cr +pri
    w 2600
    o o cr left
    w 600
    o o cr left | Create makes the project, with the real names
    w 2800
    p cr
    - o
    c tt +gone
    c s2 +gone
    c an +gone
    c sy +gone
    c cr +gone
    c ts -gone
    w 2200
    say | Let AI write it and Slides hide names the same way.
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
};
