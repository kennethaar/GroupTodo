/* Animations in help (#471), one per topic where words are not enough: a
   thing that moves, changes by itself, or is in two places at once. Keyed by
   topic; a script as in newsSteps, or the NEWS_ANIM key of one that already
   shows it. Not every topic: each has to be kept true to its screen. */
const HELP_ANIM = {
  "waiting-list": "1.270.0#501",
  horizons: "1.274.0#507",
  "review-days": "1.257.0#523",
  links: `
    cap | Link a name you just wrote
    say | Write as you always do. A wavy line marks a name that has a page.
    # One idea a scene: the wavy name, the link, the same line on their page.
    + pg col
    s pg | width:430px;gap:6px
    + l1 ln > pg
    + w1 > l1 | Borrow a canoe from
    + w2 > l1 | ~Hedda~
    w 1400
    o o w2 below
    w 600
    o o w2 below | Hedda has a page. Click the name
    w 2600
    p w2
    - o
    + mn card > pg
    s mn | align-self:flex-start;margin-left:120px;padding:5px 10px;font-size:12px
    + m0 quiet > mn | Link to
    + m1 > mn | Hedda Strand
    s m1 | font-weight:600
    + m2 quiet > mn | Enter links it · Esc leaves the word
    w 900
    o o m1 right
    w 600
    o o m1 right | Press Enter if it is them
    w 2600
    k Enter
    w 700
    - o
    - mn
    t w2 | [[Hedda]]
    k
    w 900
    say | Click a link to go there. The line shows on their page too, and you copy nothing.
    o o w2 below
    w 600
    o o w2 below | A link now. Click it
    w 2200
    p w2
    - o
    - l1
    + h2 h > pg | Hedda Strand
    + q1 ln fold > pg | Linked References  1
    w 900
    o o q1 right
    w 600
    o o q1 right | Open it
    w 1600
    p q1
    - o
    c q1 -fold +open
    + l2 ln d1 > pg | Borrow a canoe from [[Hedda]]
    w 900
    o o l2 below
    w 600
    o o l2 below | The same line, found from their page
    w 3400`,
  dates: `
    cap | Write the day, and it becomes the date
    say | Type when, in plain words, at the end of a task.
    + pg col
    s pg | width:430px;gap:6px
    + l1 ln task > pg
    + w1 > l1 | Return the trailer
    w 700
    ty w1 |  friday 2pm
    w 400
    + mn card > pg
    s mn | align-self:flex-start;margin-left:110px;padding:5px 10px;font-size:12px
    + m1 > mn | friday 2pm   Fri 8 Jan 14:00
    s m1 | font-weight:600
    + m2 quiet > mn | Enter takes it · keep typing to ignore
    w 900
    o o m1 right
    w 600
    o o m1 right | A day and a time. Press Enter
    w 3200
    k Enter
    w 700
    - o
    - mn
    t w1 | Return the trailer
    + c1 chip > l1 | Fri 8 Jan 14:00 🔔
    k
    w 1000
    say | The words leave the line, and a pill takes their place.
    o o c1 right
    w 600
    o o c1 right | Due Friday. The bell reminds you
    w 3200
    o o c1 below
    w 600
    o o c1 below | Click the pill to move it
    w 3000`,
  hold: `
    cap | Out of sight until a day
    say | Too early for a task? Put it on hold until a day, and it comes back by itself.
    + pg col
    s pg | width:430px;gap:5px
    + h1 h > pg | Next
    + l1 ln task > pg | Prune the apple trees
    + l2 ln task > pg | Sharpen the shears
    w 1200
    o o l1 below
    w 600
    o o l1 below | Too early. Right-click its box
    w 2400
    p l1
    - o
    + mn card > pg
    s mn | align-self:flex-start;margin-left:24px;padding:4px 11px;font-size:12px
    + m1 > mn | Doing
    + m2 > mn | Waiting for…
    + m3 > mn | On hold…
    w 700
    o o m3 right
    w 600
    o o m3 right | Not now? Put it on hold
    w 1600
    p m3
    - o
    - mn
    + cd card > pg
    s cd | align-self:flex-start;padding:7px 11px;font-size:12px
    + c1 > cd | On hold until when?
    s c1 | font-weight:700
    + c2 field > cd | 1 March
    + c3 row > cd
    s c3 | margin-top:5px
    + b1 btn > c3 | No date
    + b2 btn pri > c3 | Save
    w 900
    o o b2 right
    w 600
    o o b2 right | Pick the day, and Save
    w 2400
    p b2
    - o
    - cd
    - l1
    say | It leaves your lists. On hold, at the bottom of Next, still has it.
    + f1 ln fold > pg | On hold  1
    w 1200
    o o f1 right
    w 600
    o o f1 right | Kept here. Click to look
    w 2400
    p f1
    - o
    c f1 -fold +open
    + f2 ln task d1 > pg | Prune the apple trees
    + f3 chip > f2 | on hold → Mon 1 Mar
    w 900
    o o f3 below
    w 600
    o o f3 below | The day it comes back
    w 2600
    - o
    - f1
    - f2
    t h1 | Next, on 1 March
    - l2
    + l3 ln task lit > pg | Prune the apple trees
    + l4 ln task > pg | Sharpen the shears
    say | On the day, it is back among your next actions.
    w 900
    o o l3 right
    w 600
    o o l3 right | It came back by itself
    w 3400`,
  repeat: `
    cap | Tick it, and the next one comes
    say | A repeat is one task at a time. The next comes when you tick this one.
    + pg col
    s pg | width:430px;gap:6px
    + l1 ln task > pg | Descale the kettle
    + c1 chip > l1 | Mon 4 Jan
    + c2 chip > l1 | ↻ monthly
    w 1400
    o o c2 right
    w 600
    o o c2 right | Write monthly at the end of a task
    w 2800
    o o l1 below
    w 600
    o o l1 below | Tick it
    w 1600
    p l1
    - o
    c l1 +done
    w 600
    + ag card > pg
    s ag | align-self:flex-start;padding:7px 11px;font-size:12px
    + a1 > ag | Again?
    s a1 | font-weight:700
    + a2 > ag | Put the next one on Thu 4 Feb?
    + a3 row > ag
    s a3 | margin-top:5px
    + b1 btn > a3 | Leave it
    + b2 btn pri > a3 | Yes, Thu 4 Feb
    w 1000
    o o b2 right
    w 600
    o o b2 right | Yes puts the next one in
    w 2600
    p b2
    - o
    - ag
    + l2 ln task lit > pg | Descale the kettle
    + d1 chip > l2 | Thu 4 Feb
    + d2 chip > l2 | ↻ monthly
    say | Skip two months, and there is still only one waiting.
    w 900
    o o l2 below
    w 600
    o o l2 below | One task, with its new date
    w 3400`,
  queries: `
    cap | A list that updates itself
    say | A query shows lines from other pages. Nothing is copied or moved.
    + tp row
    s tp | align-items:flex-start;gap:10px;flex-wrap:nowrap;width:440px
    + a card > tp
    s a | flex:1;padding:7px 10px;font-size:12px;min-width:0
    + a0 quiet > a | Page: Cellar
    + a1 ln task > a | Put up shelves
    + a2 ln task > a | Fix the stairs
    + b card > tp
    s b | flex:1;padding:7px 10px;font-size:12px;min-width:0
    + b0 quiet > b | Page: Plans
    + b1 ln > b | /query
    w 1500
    o o b1 below
    w 600
    o o b1 below | Type /query and press Enter
    w 2400
    k Enter
    w 700
    - o
    k
    + q card
    s q | margin-top:8px;width:300px;padding:7px 11px;font-size:12px
    + q0 > q | A live list
    s q0 | font-weight:700
    + q1 > q | Task in state  ☑ TODO  ☑ DOING
    + q2 btn pri > q | Put it in the line
    s q2 | display:inline-block;margin-top:5px
    w 900
    o o q2 right
    w 600
    o o q2 right | Say what to look for
    w 2600
    p q2
    - o
    - q
    t b1 | 🔍 (task TODO DOING)  2
    + b2 ln task > b | Put up shelves
    + b3 ln task > b | Fix the stairs
    w 1000
    o o b2+b3 above
    w 600
    o o b2+b3 above | Open tasks, shown here too
    w 2800
    o o b2 below
    w 600
    o o b2 below | Tick one in the list
    w 2000
    p b2
    - o
    c b2 +done
    c a1 +done
    w 800
    say | It is the same line, so it is ticked on its own page too.
    o o a1 above
    w 600
    o o a1 above | Ticked here as well
    w 2600
    - o
    - b2
    t b1 | 🔍 (task TODO DOING)  1
    w 700
    say | Write a new one on its page, and the list has it.
    + a3 ln task > a
    ty a3 | Order a dehumidifier
    + b4 ln task lit > b | Order a dehumidifier
    t b1 | 🔍 (task TODO DOING)  2
    w 900
    o o b4 below
    w 600
    o o b4 below | In the list by itself
    w 3200`,
  present: `
    cap | Show a page as slides
    say | Each top line is a slide. The lines under it come one by one.
    + tp row
    s tp | align-items:flex-start;gap:10px;flex-wrap:nowrap;width:440px
    + a col > tp
    s a | flex:1;min-width:0;font-size:12.5px
    + a0 h > a | Bees
    + pb btn > a | ▶ Present
    s pb | align-self:flex-start
    + a1 ln > a | Why bees matter
    + a2 ln d1 > a | They pollinate
    + a3 ln d1 > a | They need flowers
    + a4 ln task > a | Bring honey
    w 1500
    o o pb right
    w 600
    o o pb right | Opens the page as slides
    w 2200
    p pb
    - o
    + sl card > tp
    s sl | flex:1;min-width:0;height:130px;background:#111;color:#fff;padding:12px 14px;border-color:#111
    + s0 > sl | Bees
    s s0 | font-size:16px;font-weight:700
    w 900
    o o a0+s0 below
    w 600
    o o a0+s0 below | The page's name comes first
    w 2400
    - o
    k →
    w 500
    t s0 | Why bees matter
    k
    w 700
    o o a1+s0 below
    w 600
    o o a1+s0 below | Then each top line, as a title
    w 2600
    - o
    say | → shows the next line. The one before it fades back.
    k →
    w 500
    + s1 > sl | • They pollinate
    s s1 | margin-top:8px;font-size:13px
    c a2 +lit
    w 1300
    k
    w 400
    k →
    w 400
    + s2 > sl | • They need flowers
    s s2 | margin-top:5px;font-size:13px
    s s1 | opacity:.5
    c a2 -lit
    c a3 +lit
    w 700
    o o a3+s2 below
    w 600
    o o a3+s2 below | One line for each →
    w 3000
    k
    c a3 -lit
    o o a4 below
    w 600
    o o a4 below | A task stays off the slides
    w 3400`,
  "present-layouts": `
    cap | One word changes the drawing
    say | Lines that end in a number are drawn as a chart by themselves.
    + tp row
    s tp | align-items:flex-start;gap:14px;flex-wrap:nowrap;width:440px
    + a col > tp
    s a | flex:1;min-width:0;font-size:12.5px
    + a1 ln > a | Eggs a week
    + a2 ln d1 > a | 2024 40
    + a3 ln d1 > a | 2025 70
    + a4 ln d1 > a | 2026 110
    + sl card > tp
    s sl | flex:1;min-width:0;height:140px;background:#111;color:#fff;padding:10px 14px;border-color:#111;position:relative
    + s0 > sl | Eggs a week
    s s0 | font-size:14px;font-weight:700
    + g1 abs > sl
    s g1 | left:24px;top:108px;width:66px;height:3px;background:#5b9cf5;transform:rotate(-18deg);transform-origin:left
    + g2 abs > sl
    s g2 | left:86px;top:88px;width:76px;height:3px;background:#5b9cf5;transform:rotate(-32deg);transform-origin:left
    + g3 abs > sl | 110
    s g3 | left:156px;top:32px;font-size:12px
    w 1500
    o o a2+a3+a4 below
    w 600
    o o a2+a3+a4 below | Numbers at the end: a line chart
    w 3000
    - o
    say | Put a word in front to choose another: (bar), (pie), (pyramid), (steps).
    o o a1 below
    w 600
    o o a1 below | Type ( in front, and pick a layout
    w 2600
    - o
    t a1 | ()Eggs a week
    + mn card > a
    s mn | align-self:flex-start;margin-left:20px;padding:3px 10px;font-size:12px
    + m1 > mn | ⌁ Line  numbers over time
    + m2 > mn | ▮ Bar  numbers side by side
    w 700
    o o m2 right
    w 600
    o o m2 right | Bars this time
    w 1600
    p m2
    - o
    - mn
    t a1 | (bar) Eggs a week
    - g1
    - g2
    - g3
    + r1 abs > sl | 2024
    s r1 | left:14px;top:46px;font-size:11px
    + b1 abs > sl | 40
    s b1 | left:50px;top:47px;width:36px;height:14px;line-height:14px;text-indent:42px;white-space:nowrap;font-size:11px;background:#5b9cf5
    + r2 abs > sl | 2025
    s r2 | left:14px;top:72px;font-size:11px
    + b2 abs > sl | 70
    s b2 | left:50px;top:73px;width:64px;height:14px;line-height:14px;text-indent:70px;white-space:nowrap;font-size:11px;background:#5b9cf5
    + r3 abs > sl | 2026
    s r3 | left:14px;top:98px;font-size:11px
    + b3 abs > sl | 110
    s b3 | left:50px;top:99px;width:100px;height:14px;line-height:14px;text-indent:106px;white-space:nowrap;font-size:11px;background:#5b9cf5
    w 1200
    o o a2+a3+a4 below
    w 600
    o o a2+a3+a4 below | The same lines, now bars
    w 3400`,
  "people-board": `
    cap | Drag a person onto the work
    say | Names on the left, your work on the right.
    + tb row
    + tb0 quiet > tb | Drag a person to:
    + tb1 btn pri > tb | Projects
    + tb2 btn > tb | Organisations
    + tb3 btn > tb | Tasks
    + tp row
    s tp | align-items:flex-start;gap:14px;flex-wrap:nowrap;width:440px;margin-top:8px
    + a col > tp
    s a | width:130px;font-size:12.5px;gap:6px
    + a0 quiet > a | Others
    + p1 btn > a | Ravi Menon
    + p2 btn > a | Elsa Dahlin
    + b card > tp
    s b | flex:1;min-width:0;padding:8px 11px;font-size:12.5px
    + b0 > b | Autumn fair
    s b0 | font-weight:700
    w 1400
    o o tb3 below
    w 600
    o o tb3 below | Pick Tasks to hand over a task
    w 2400
    p tb3
    - o
    c tb1 -pri
    c tb3 +pri
    + b1 ln task > b | Rent a marquee
    + b2 ln task > b | Paint the signs
    w 900
    o o p1 below
    w 600
    o o p1 below | Drag Ravi onto a task
    w 2600
    p p1
    - o
    c p1 +lit
    s p1 | position:relative;z-index:5;transform:translate(190px,14px)
    w 900
    c b1 +sel
    w 900
    s p1 | transform:none;z-index:auto
    c p1 -lit
    c b1 -sel
    + w1 chip wait > b1 | RM
    w 1000
    say | On a task, you hand it over. With Projects picked, you involve them in the project.
    o o b1 below
    w 600
    o o b1 below | Ravi has it now
    w 2600
    - o
    - tp
    - tb
    say | Open Waiting for, and it is under their name.
    + w col
    s w | width:430px
    + wh h > w | Waiting for
    + w2 quiet > w | Ravi Menon  1
    + w3 ln task > w | Rent a marquee
    w 900
    o o w3 right
    w 600
    o o w3 right | And you see it under Waiting for
    w 3400`,
  "contexts-sort": `
    cap | Put one context inside another
    say | A context can hold others, like a home has rooms. Drop one on another.
    + pg col
    s pg | width:300px;gap:5px
    + t0 quiet > pg | ↑ Top
    + c1 card > pg | ⠿ @garage
    s c1 | padding:5px 10px;align-self:flex-start;width:120px
    + c2 card > pg | ⠿ @lathe
    s c2 | padding:5px 10px;align-self:flex-start;width:120px
    + c3 card > pg | ⠿ @workshop
    s c3 | padding:5px 10px;align-self:flex-start;width:120px
    w 1400
    o o c2 right
    w 600
    o o c2 right | Drag it by its row
    w 2200
    p c2
    - o
    s c2 | position:relative;z-index:5;transform:translate(30px,24px)
    w 900
    c c3 +sel
    o o c3+c2 below
    w 600
    o o c3+c2 below | Let go on the one it belongs in
    w 2400
    - o
    c c3 -sel
    - c2
    + c4 card lit > pg | ⠿ @lathe
    s c4 | padding:5px 10px;align-self:flex-start;width:120px;margin-left:24px
    say | It is @workshop/lathe now. Its tasks and links came along.
    w 900
    o o c4 right
    w 600
    o o c4 right | Inside @workshop
    w 2800
    o o t0 right
    w 600
    o o t0 right | Drop it here to take it out again
    w 3400`,
};
