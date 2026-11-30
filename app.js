'use strict';
/*
 * Day log page. Increment 003 (2026-10-07): the Intraday screen, showing only
 * the parts that work (D47), the green bar with Undo (D48), and the lines about
 * entries waiting to send (D24) or turned away by the sheet (D45).
 * 004: Shake, Medicine, Coffee, Other. 005: Workout with Start and End.
 * 007 (2026-10-07): the Morning and Evening screens (R39 to R41, R44, mockup
 * round 2) with times typed then AM or PM (D75), and the question about a
 * walk or workout still running (R69, R80, D76).
 * 009 (2026-10-07): Liquids in place of Coffee, with Coffee, Water and Something
 * else, any that apply (R85, D82, D84); Food on the main row (R84, D81); a new
 * version of a usual one (R51 as changed, D83).
 * 012 (2026-10-08): the usual ones are copied once into the phone's own storage
 * and used from there (D93, D98).
 * 013 (2026-10-08): the page's files carry no usual ones; it uses only the ones
 * stored on the phone, checked more strictly, and says so when there are none
 * (D93, D98, D102). Uses DL from send.js.
 * 015 (2026-10-08): the six things kept on the phone are read one by one when
 * the page opens, and anything that could not be read is never written over or
 * deleted while the page is open (Q37, D101, D113); a link arriving is taken
 * even then. 015-2: answers about the end of a walk that could not be read are
 * kept, the red line stays up to date, no automatic reload while a screen could
 * not be read, and a second full read when storage opens late (Agent N).
 * 015-3: Undo keeps the End walk tick too, the red line says which screen holds
 * an end that cannot be saved yet, and stops naming the green bar once a Save
 * has replaced it (Agent N's recheck).
 * 016 (2026-10-08): the page open twice on the phone (Q40, D116, D119). The page
 * remembers what it last read or wrote of the five things it changes (the three
 * half-filled screens, the walk running, the green bar), compares them inside the
 * same storage step before writing, and never writes over one that another open
 * copy changed: it takes the stored one and says so. It also takes them again
 * when it comes back to the front or another copy says it wrote. A damaged stored
 * value is treated as one that could not be read (Agent N, note 7).
 * 016-2 (Agent P): storage steps start at once again, as on 015-3, and the screens
 * are copied when their write is asked for; the page compares with what it wrote
 * itself, so its own writes are never taken for another copy's (a Save right after
 * typing could be lost on 016-1); a comparison read that fails writes nothing; a red
 * line saying what to do is not replaced by the general one, and says what changed;
 * Undo undoes only the green bar it was tapped on; odd usual-one picks are put right
 * as since 013, not treated as damaged.
 * 016-3 (Agent P's recheck): an Undo stopped because the other copy's green bar was
 * taken in meanwhile says "Not undone"; a working Undo takes away a "Not undone" line;
 * when the page is closed, his changes not yet stored are written at once, as on 015-3.
 * 016-4: at closing, only screens holding a tap or typing of his not yet stored are
 * written that way, not ones the page only put right by itself (Agent P, W-d).
 * 016-5 (Agent T): when the page goes to the back, his changes not yet stored are
 * written at once as at closing, before the comparing write, so they are not lost if
 * the page is stopped in the moment the comparing read takes; the lines after a Save
 * that was not made say to enter again anything missing (the screen may show the
 * other copy's version).
 * 018 (2026-10-09): today's list under Everything else (R34, R43, R86, R87).
 * 019 (2026-10-09): tapping an Intraday entry in today's list opens it on the Intraday
 * screen, filled in as it stands; "Save changes" makes the next version of that entry,
 * "Cancel" leaves it (R60, R76, R88, R89, R90: no Undo after Save changes). A change in
 * progress is kept on the phone as "draft-fix", compared before writing like the other
 * half-filled screens (016); the half-filled new entry waits in "draft" meanwhile.
 * 019-2 (Agent W): the "Changes saved" bar keeps its own end time (fixUntil) and has its
 * until in the past, so an earlier page put back by the way back never shows it or offers
 * an Undo for it (F1); taps just after the screen jumps are ignored for a moment (W1); the
 * Evening End box cannot end a walk while that walk is being changed (W2); an entry turned
 * away by the sheet is no longer shown as turned away once a newer version of it has gone
 * (W3); the check that the entry was not changed meanwhile reads two versions, not all (W4);
 * the green bar after changing a walk says what it is (W5); entries missing a part are
 * opened as their day and Screen say (N3); opening an entry counts as touching the page (N5).
 * 019-3: the green bar is hidden while an entry is being changed (it showed the last Save
 * above the banner); it comes back after Save changes or Cancel.
 * 020 (2026-10-09): a little harder to change an entry (R91 to R94). A tap on an entry only
 * shows a "Change this entry" button under it (R92); the button opens it. While an entry is
 * being changed the screen is pale yellow, the box naming it is pinned under the headings,
 * and the button reads "Save changes to 2:05 PM entry" (R93). No extra question (R94).
 * 020-2 (Agent W): the Change button opens the entry only once it has been showing for
 * 0.7 seconds, so a slow second tap cannot land on a button that just moved under the finger
 * (W1); the "another day" question goes when Edit changes the time again (W3).
 * 021 (2026-10-09): Morning and Evening entries can be changed too, on their own screens, the
 * same way (R88, R92, R93): the Change button opens them there, yellow, with "Save changes" and
 * "Cancel"; afterwards the app goes back to Intraday (G021-1). The end of an ended walk or
 * workout can be changed to another time or to "Don't know", never taken off (R95, D141).
 * A Morning or Evening change in progress is kept in "draft-fix" with dr null and its screen in
 * sdr, so page 020-2 (the way back) treats it as unreadable and never opens or writes over it.
 * 021-2 (Agent X): a walk or workout made longer than 12 hours by a changed start (Edit) or end is
 * asked about once more at Save changes (X1); "Saved when you tap Save changes" (N6).
 * 021-3 (Agent X's recheck): the red lines about the entry being changed (12 hours, another day,
 * start after end) go after Cancel, and after Edit or a new end changes what they were about.
 * 022 (2026-10-09): earlier days (R64, R73, R78, R96). Arrows on today's list's heading show an earlier
 * day in the same spot, read only until Edit (R78); after Edit, entries change as today's do (R92, R93).
 * The day shown and the Edit unlock are kept in memory only, never stored (G022-1), so nothing new is
 * stored and the way back to 021-3 is unaffected. A time typed with Edit for an earlier day's entry
 * stays on that day (R97); for today's entries Edit works as before. A normal Save brings the list
 * back to today (G022-3).
 * 022-3 (Agent Y): an entry opens only if it is of the day the list shows and that day is not read only, so a
 * Change button left showing across 5:00 AM or from the day before a quick arrow tap opens nothing (1, 12);
 * Edit unlocks only the day drawn; Edit's time on an earlier day takes the later 1:30 AM when the clocks go
 * back, as today's Edit does, and says when the clocks skipped the time typed (2, 3); an earlier day's entry
 * given a time before 5:00 AM asks once more (4, G022-7); the "another day" line says it can't be moved back
 * (5); "changed" on an earlier day's list carries its date (6); the line after changing an earlier day's
 * entry says where it is (7); a clock set back no longer leaves the tap shield on for that long (8); an empty
 * earlier day shows no read-only box (11).
 * 022-4 (Agent Y's recheck, R1): the night question is not asked when the Log day changes too, so it and the
 * "another day" question can no longer take turns at Save changes without saving.
 * 023 (2026-10-10): once today's Morning or Evening entry is saved, that screen shows it greyed, and taps on it do
 * nothing, with a grey box "Today's Morning entry is saved. Tap Edit to change it." and Edit; no Save button (R98,
 * D155). Edit opens it on the yellow changing screen as "Change this entry" does; Save changes or Cancel puts the
 * screen back to grey (G023-2). Blank again when the day turns at 5:00 AM. With a walk or workout still running, the
 * Evening box asking when it ended works as before above the grey part, and Save saves only its end (D156). What the
 * screens show is worked out from the stored entries (state.shown, memory only); where a change was opened from (from)
 * is kept in memory only, never stored, so nothing new is stored and the way back to 022-4 is unaffected.
 * 023-2 (Agent Z): a half-filled screen keeps the screen from greying only when it holds something Save would save
 * (W2); Edit tapped just after 5:00 AM, before the page noticed the new day, shows the new day at once (W3); Cancel
 * also takes away the red lines about a Save changes that was not made (W4).
 * 023-3 (D157; Agent Z, W1): before 5:00 AM the grey box names the day ("Saturday's Morning entry is saved") and on
 * Morning says a new Morning can be saved from 5:00 AM.
 * 023-4 (Agent Z's recheck, W5): Cancel also takes away the line saying another entry is being changed (G023-5).
 * 024 (2026-10-12): tapping Other opens "Other: tick any" with Shower, Alcohol, Chores and Something else, like
 * Liquids (R100, D163, D165). The three have no box of their own; words about them go in Comments (D166). Something
 * else shows the Other box as before, its words kept apart from Comments (R61). Saved as "Yes" in the sheet's Shower,
 * Alcohol and Chores columns. Tapping Other again takes the ticks off and keeps the Other words. Stored on the phone
 * inside the draft's "other" part (panel, shower, alcohol, chores); a screen kept by 023-4 with Other tapped opens
 * with the panel and Something else; page 023-4 reads a screen kept by 024 without the ticks (the way back).
 * 024-2 (Agent AA, W1): a change in progress stored by 023-4 or earlier (its Other part has no ticks) takes the ticks
 * from the entry being changed, so a Save changes never takes off ticks he did not touch.
 * 025 (2026-10-12): My usual ones (D170 to D175; mockup round 3, picture 6; increment 025's pictures 1 to 6). "Change my
 * usual ones" under Shake and Medicine opens a screen listing the usual shakes and medicine sets; Change opens one with
 * its name and one row per item (Amount, Unit, What; for medicine What, Amount, Unit), filled from its stored line the
 * first time (a line like "pill A 40 units (2 x 20 units)" as pill A, 2, "x 20 units", D172); Save changes stores the next version
 * (from then on; saved entries keep what they recorded, G40); Add makes a new one; Stop using asks once and takes it
 * off the choices, sending a version marked "removed" (D174). The sheet gets each version on the Usual ones tab as
 * before. With two or more of a kind none is ticked until he picks, and Save stops until he does (D173). Stored in kv
 * "usuals" as before, each usual one with "items" and "savedAt" added and a "removed" list beside Shake and Medicine,
 * which page 024-2 ignores (the way back). The writing is compared first, as the half-filled screens are (016). What is
 * typed on My usual ones is kept in memory only (G025-1).
 * 025-2: nothing of his in these files (D93): no medicine name, recipe, dose or usual-one ID in comments or examples; the
 * old single "usualsSent" flag counts for version 1 of a usual one without "savedAt" (the ones pages 004 to 012 wrote).
 * 026 (2026-10-12): a usual shake or medicine set changed for one entry (R53, R68, G38; round 3 pictures 4 and 5; D180 to
 * D184). Under the ticked usual one, "Change this shake" ("Change this set") opens one row per item with a box for its
 * amount and Leave out / Put back; shakes also have Half (half of the usual amounts, G026-1); Back to usual puts it all
 * back and closes the rows. Save records the name, what was in it this time ("<kind> contents") and what was different
 * ("<kind> changed", G026-7), columns the sheet has had since 001. The change lasts for that entry only. Kept in the
 * half-filled screen's Shake or Medicine part as chg { id, base, rows } (the usual one's ID and rows when Change was
 * tapped, and the amount and left-out mark of each row) and touched; page 025-2 (the way back) ignores both and saves
 * the usual one unchanged. On the yellow screen an entry recorded with a change opens with its rows; the entry keeps
 * exactly what it recorded unless its rows are touched.
 * 026-2 (Agent AC): an entry recorded with a change is kept as recorded only while its rows are shown, or when they cannot
 * be shown on the usual one as it is now, in which case the screen says what it recorded (W2, W6); such an entry's Save
 * changes is never stopped by its rows (W1); a stored change with gaps in its lists, or that cannot be read back, is
 * dropped, keeping a changed entry as recorded (W3, W4); a change left open while that usual one is changed in My usual
 * ones is taken off with a red line (W5); long names wrap (W7); amounts in plain form, Put back and Half on an item at 0,
 * Half of very small amounts (N1, N3, N4, N9).
 * 026-3 (Agent AC's recheck): the red line about a change taken off only when a change of his is lost (R-W1); plain-form
 * amounts never in exponent form (R-W2); on the yellow screen a change taken off leaves the entry as recorded (R-N1); a
 * kept change compared with its usual one by What, Amount and Unit only (R-N2).
 * 026-4 (Agent AC's second recheck, R2-W1): Half worked out exactly on the digits, then rounded half-up to 3 decimals
 * unless that gives 0, when the exact half is kept.
 * 028 (2026-10-13): the Workout screen (step 7, first part; D199 to D206; round 3 pictures 1 to 3; increment 028's drawings 1
 * to 6). Workout offers Walk and "Make it up as I go" (recorded as "Made up as I go", D204); Weights or resistance, Stretch
 * and Bike, rower or similar are kinds of move (R52, R57 to R59). While a workout that is not a walk runs, Open shows the
 * Workout screen: its moves, + Add a move (the kind, the name with names used before, D205, and only that kind's boxes),
 * a move tapped to change or take out, and End workout, which saves at once (R67, G028-1) with Undo (G028-5). The moves
 * are kept on the phone as they are typed, in "draft-workout" { id, moves, edit }, compared before writing like the
 * half-filled screens (016); however the workout ends, its moves are saved with it (G028-2): the sheet's Moves column, one
 * move per line, and the copy for the app carries them as data (G028-8). Page 026-4 (the way back) ignores
 * "draft-workout" and ends such a workout without its moves.
 * 028-2: up to 40 moves in a workout and names of up to 60 characters, and the moves as data left out of the copy for the app
 * if that copy would be longer than the sheet takes, so an entry is never turned away for its moves (the Moves column has them).
 * 028-3 (Agent AE): an end made on Intraday or at Evening while a move is half-typed on the Workout screen is stopped with a line
 * saying so, as End workout there is (W1); a stored list of moves is put right when read (moves or a half-typed move the page
 * could not use are left out), and only a value that is not a list of moves at all counts as unreadable; that never stops a walk
 * from ending, and a workout ends without its moves at a second Save (W2); what is typed in a box is cut to its length (W2);
 * the Workout screen says when the phone could not keep the moves (N4); a workout with moves cannot be changed to a walk on the
 * yellow screen (N5); End workout on the Workout screen asks once more for a workout begun on an earlier day (N6); the "Changes
 * saved" bar says Workout for one made up as he went (N8a); Running since gets its date after midnight (N8b); "12." is 12 (N8c).
 * 028-4 (Agent AE's recheck): the note that the moves could not be kept is put on the screen without drawing it again, so typing
 * goes on (1); a move opened and not changed no longer stops an end, and a changed one is named as a change not kept yet (2); a
 * half-typed move counts as a move for "cannot be changed to a walk" (3); a stored half-typed change is dropped when a move it
 * could point at was left out as unusable (4).
 * 029 (2026-10-13, session 27): a usual shake or medicine set changed for one entry is recorded as "Custom shake" or "Custom
 * medicine", the usual one's name in a new column "Shake from" or "Medicine from" (R114, D211, D212, D216); today's list
 * reads "Shake · Custom shake", then "from <its usual one>; changed for this shake: ..." (D217), and the green bar "Shake · Custom shake"
 * (G029-4). On the yellow screen a custom entry opens on the usual one it started from, as 026 does (G029-2). An entry
 * recorded the old way (the usual one's name with its "changed" column filled) reads the new way in the list and is saved the
 * new way in a new version (G029-3); saved untouched it is not a change. "Custom shake" and "Custom medicine" cannot be names of
 * usual ones (G029-5). Tapping Medicine ticks nothing, however many sets are stored (R104 as changed, G029-6); Shake is as
 * before. The draft's form is unchanged, so page 028-4 (the way back) reads it.
 * 029-2 (Agent AF): a change in progress kept by page 028-4 (the way back) with its yellow screen's "Custom shake" or "Custom
 * medicine" choice ticked is read as this page opens that entry, on the usual one it started from with its change, so Save
 * changes keeps what it recorded (W1); a "from" left by page 028-4 on an entry that is not custom does not make an untouched
 * Save changes a change (N3).
 * 030 (2026-10-14, session 28): Medicine is "tick any that apply" (R115; D214, D215, D225, D226). Tapping Medicine ticks
 * nothing; any of his sets can be ticked, and Something else along with them; a ticked one tapped again is unticked. The
 * sheet reads "Set A + Set B" (and "+ Something else", his words after the sets' contents) in the order the sets are listed
 * (G030-1). "Change this time" under the sets shows one row per medicine in every set ticked; a set ticked while it is open
 * gets its usual rows and keeps what was typed for the others, a set unticked takes only its rows away (D225); a change is
 * saved as Custom medicine, from "Set A + Set B" (G030-3). Save stops with nothing ticked (G030-2). The yellow screen opens
 * with what the entry recorded ticked (G030-4). A set's name cannot hold a + standing alone (G030-5). Shake is unchanged.
 * Kept in the draft's Medicine part as names, se and chgs (one change per set, by its ID), with pick, what and chg kept as
 * page 029-3 reads them (the way back, G030-6) and sig, their fingerprint, so a part last written by 029-3 is read from them.
 * 030-2 (Agent AG): a tick or untick counts as touching Medicine, so on the yellow screen what the screen shows is saved, never a
 * change it no longer shows (W1); an entry opens with its sets in the order it recorded them, so it is kept as recorded and a
 * change it recorded shows even after the sets' order changed (W2); a stored Medicine part that is not an object reads as
 * Something else, as on 029-3, instead of stopping the page (W3); the note when everything is left out says to untick (N1); a
 * set already named with a + on its own can be changed without renaming it (N4).
 * 030-3 (Agent AG's recheck): ticks no longer count as touching Medicine (W4: an entry whose ticks end as recorded is kept as
 * recorded, G40); instead, on the yellow screen a recorded change is kept only while the rows show it (W1 as fixed in 030-2 by
 * other means). The ticks are compared as sets of names, whatever their order, and the entry opens with its sets in screen order,
 * its recorded change read in the order it was recorded (N5, N6; W2 stays fixed).
 * 030-4 (Agent AG, N9): page 029-3 (the way back) is handed the recorded name only while this page would keep the entry as
 * recorded, so a change taken away on the yellow screen is not brought back there.
 * Increment 031 (2026-10-19, D233 to D238, R119 to R122): Poop is a tick under Other, just above Something else, saved
 * as "Yes" in a Poop column like Shower (G031-1). Ticking Notable opens no box: the why goes in Comments; the Why notable
 * box shows only while it holds words (an older entry being changed, or words typed before this page) or is being typed
 * in, so no saved words are hidden (G031-3); unticking Notable leaves the why out of the new version, as before (G031-4).
 * Notable and Personal, then Comments, sit right above Save, on the yellow screen too (G031-2). A walk or workout running:
 * its End button light red until tapped (style.css; G031-5). Evening, Morning and the Food and Other boxes unchanged.
 * Increment 032 (2026-11-01, D250 to D261): workout moves. A fourth kind of move, PT: Sets, Reps, Band color, How long
 * (minutes and seconds, whole numbers, seconds up to 59) and Each side; "Weights or resistance" is called Weights (k 'w'
 * kept; saved entries keep what they recorded, G032-7). + Add a move offers every name used before, of every kind, newest
 * first, the same name in other capitals once, as last typed (G032-1); a tap fills in the name, its kind and every box from
 * the last time, emptying the others (G032-2, G032-3); a change of kind keeps the boxes the new kind also has. Band colors
 * used before are offered newest first; a color reads in small letters followed by "band" (G032-4); how long reads
 * "1 min 30 sec" (G032-5). Each move records the time Add this move is tapped (t, HH:MM), kept when it is changed (G032-6);
 * it reads first on the Workout screen ("1:10 PM · 2 × 20 · green band") and in the Moves column ("1:10 PM Heel slides,
 * 2 × 20, green band"; D260). The copy for the app carries the kind's name, bandColor, howLongMinutes, howLongSeconds and
 * time. Page 031-2 (the way back) leaves out a PT move it reads (its kinds do not include PT) and the times and colors.
 */
// 032-2 (Agent AI): a color typed with the word "band" reads once (F1); names used before: the 12 newest, then
// "Show all N names" (F2, D263); a stored time is used only if it is a real time of day (N6).
// Increment 033 (2026-11-01, R129, D247, D266 to D271): the Pause button. While a made-up workout runs, the Workout
// screen's blue box has Pause; paused, the box is yellow ("Paused since 12:53 PM") with Resume. Resume ends the break,
// kept with the moves in "draft-workout" as breaks [{ i: its place (the moves before it), a: paused at, b: resumed at }]
// (milliseconds); a break under a minute is not kept (G033-1). It reads in the list ("Break", "12:53 PM to 1:03 PM ·
// 10 min") and in the Moves column ("12:53 PM Break, 10 min (to 1:03 PM)") in time order; the copy for the app carries
// breaks [{ from, to, minutes }] (G033-6). Adding a move while paused resumes first (D268); ending while paused ends at the
// pause, no break kept (D269), on Intraday too unless a time was set with Edit (G033-2); the ended-when box offers the
// pause time (G033-3); Undo brings back the breaks and the pause (G033-4); taking a move out keeps each break in its
// place (G033-5); the yellow screen keeps them (G033-7). Walks unchanged (D270). Page 032-2 (the way back) ignores the
// breaks and the pause: it shows the workout running, and the breaks and the pause are lost at its first store (opening
// the Workout screen, or typing on Intraday; Agent AJ).
// 033-2 (Agent AJ): a paused workout, or one with breaks, is not changed to a walk, and a walk never ends at a pause or
// carries breaks (F1); a pause earlier than the start or later than now is not used as the end (F2); stored times that are
// not real dates are left out (F3); a move refused at 40 moves does not resume (F4); a 41st break says it is not kept; the
// pause button and the stale note name the day when it is not today.
// Increment 034 (2026-11-01, R128, G39, G42, D275 to D281): entering a routine in My usual ones. A third part, Workout
// routines, under Shakes and Medicine; New routine: a name, the 5 newest made-up workouts to start from (D277), the moves in
// order with their kinds (D276, D278), + Add a move (names used before, the four kinds, no numbers; G034-3), Save routine;
// Change and Stop using (G034-5). Kept in kv "routines" (pages before 034 never read it) and sent to the Usual ones tab
// as Kind "Workout routine" (G034-6). "Change my usual ones" under Workout's choices (G034-7). Routines are not offered
// under Workout until 035 (G034-8).
// 034-2 (Agent AK): routines read again when another open copy changes things (F1); a past workout fills in the moves
// only while nothing would be lost, and not while a move is half-typed (F2); a 101st routine says so (F3); the 5 newest
// past workouts with moves (F4); no routine called Walk, Made up as I go or Make it up as I go; damaged routines get their
// own line; one ID twice, or a name of only spaces, is damage.
// 035 (session 32): a routine started from Workout and tapped through (R128, D276, D286 to D290, G035-1 to G035-10). Workout's
// choices offer his routines first; started like any workout, the routine's moves are copied into the running workout (kv
// "running": plan [{ k, name }], planName, rt), so a change to the routine later does not change it. The Workout screen
// shows Done (the moves done, in the order done) and Still to do (the plan's moves not done, each with the numbers from the
// last time a move of that name was done, in any workout, and a Done button); a move done carries rj, its place in the plan
// (kv "draft-workout"). Its name tapped opens its box filled in from last time. Only the moves done are saved; the green bar
// says how many were not done and left out. Pages before 035 do not know plan or rj.
// 035-2 (Agent AL): a double tap on a box's Done, Take this move out or Cancel does not reach the row below (F1); last time
// goes by when a workout happened, not when it was saved or changed (F2); a box opened from a routine move's name is an
// ordinary box once the workout is no longer that routine's, and its move is kept (F3); a long routine name wraps (F4);
// paused, "1 of 5 done"; nothing done, "no moves" on Intraday too; last time unreadable: the box says so, a stretch can
// still be done; a box opened from a name and left as it was does not hold up End or another Done.
// 036 (session 34, R131, D297 to D299): the time set with Edit at the top of Intraday, Morning and Evening is taken as
// today (5:00 AM to 5:00 AM, R75): before 5:00 AM it is the early morning after the day's date, otherwise the day's date.
// A time that has not come yet is turned away on the number pad, and the entry is never moved to the day before (it was,
// by editedTime, the most recent moment with that clock time). An earlier day's entry keeps its day (timeOnDay, R97).
// In the hour that repeats when the clocks go back, the later one if it has come, else the earlier (todayMoment).
// 036-2 (Agent AM): a time before 5:00 AM typed after 5:00 AM is said to belong to the night, not to be still to come
// (F2); a time the clocks will skip tonight is still to come.
// 037 (session 34, D305, D307, D308; R132, R135 to R137): + Add a move shows the four kinds first and, once one is picked,
// only the moves used before of that kind (the Workout screen and My usual ones' routine box). Weights moves have a
// "While on the bike" tick (m.bike; "while on the bike" in the Moves column; whileOnBike in the app copy). PT's How long is
// the planned time ("Planned time"; "1 min 30 sec planned"; plannedMinutes and plannedSeconds in the app copy for moves
// saved from now on). On the Workout screen of a made-up workout with moves, "Save these moves as a routine" keeps their
// names and kinds, in the order done, as a new routine (the same rules as My usual ones; numbers come from last time).
// The way back (036-2) drops the bike tick from a running workout's moves at its first store; saved entries keep the text.
// 037-2 (Agent AN): each kind lists the names used with that kind, each filled in from its newest use of that kind (F1);
// a box opened by 036-2 and left as it was does not hold up End (F3); "Planned time:" in the message (F4).
// 038 (session 34, R133, R134, R138, D306): a move's start and end. In the move box, Start (beside Add this move) adds the
// move running (s: true, t its start); one runs at a time (w.cur), starting another stops it first. Above the list, "Now:"
// with a box per set (sets 1 to 10 on Weights and PT; sd sets done, st their times); the last box ends the move (e its
// end), a done box tapped again takes it back; Stop here, or Stop for a move without boxes. Pause, End workout and the
// other ends stop it at that time; a move ended with no time known reads "(not stopped)". The Moves column reads
// "7:15 PM to 7:18 PM Squats, 3 × 20, 5 lb" and "2 of 3 sets × 20" when stopped early; the app copy has end, timed,
// setsDone and setTimes. A routine's Still to do rows have Start beside Done; a move's box from its name has "Leave out
// today" (w.out), shown under "Left out today" with Put back; saved as a last line "Left out: ..." (leftOut in the app
// copy); the green bar counts them apart. Undo brings them back. Pages before 038 drop the start, end, set boxes and
// left-out moves of a running workout at their first store (the way back).
// 038-2 (Agent AO): Undo of an end brings the running move back running (F1, F2); every started move with no end gets the
// workout's end (F2); a finished move with its sets changed up stays finished (F3); held sets stopped early (F4); plain set
// numbers (F5); a box not done never shows a tick (F6); a tap shield after Start.
// 040 (R139, R146; D316, D317, D320, D322): his exercise list. My usual ones gets a part "Exercises": every exercise with
// the boxes it shows in a workout, Change, "+ Add an exercise" and Stop using. The list is kept on the phone under
// "exercises" and arrives by one scan of a picture (a link starting "#list="); nothing is added until "Add them", and an
// exercise already there, by ID or by name, is left as it is. Every version goes to the sheet's Exercises tab as kind
// "exercise", laid out like his spreadsheet. Workout and Workout routines are unchanged. Pages before 040 ignore the list.
// 041 (R142, R143; D314, D315, D331 to D334): the workout screen for his list. Workout offers Walk and "My Exercises" only
// (Make it up as I go and the routines are kept for a draft, a running workout or an entry being changed that has them, and
// are otherwise not shown); My usual ones no longer shows Workout routines (kept on the phone and in the sheet). A My
// Exercises workout shows every exercise of his list as a row with its own boxes, filled from the last time it was done;
// Start and Done stamp its start and end (both kept to the second); at the end each exercise started goes to the sheet's
// Workouts tab as kind "workout", one row each, and an Undo of the end sends each again marked "undone". Kept in
// "draft-workout" as xs; pages before 041 drop xs at their first store of that draft (the way back). Q64 6 fixed.
// 042 (D335, D338, D339): routines made from his exercise list. My usual ones gets "Routines" (a name and ticks on the list),
// kept on the phone under "xroutines" and copied to the Usual ones tab as "Workout routine"; each routine is its own choice
// under Workout, first; a workout started from one is a My Exercises workout under the routine's name (myEx) holding a copy
// of its exercises (xplan), and shows only those, the ones touched, and the ones added for today ("+ Add an exercise from my
// list", xadd). Pages before 042 see such a running workout as an older kind (the way back: end it first).
var PAGE_VERSION = '042-2';
var SCREENS = ['Morning', 'Intraday', 'Evening'];
var SCORE_ROWS = ['Mind', 'Body', 'Balance'];
var MORNING_SCORES = [{ label: 'Quality', key: 'Sleep quality' }, { label: 'Amount', key: 'Sleep amount' }];
var EVENING_SCORES = [{ label: 'Mind', key: 'Whole day Mind' }, { label: 'Body', key: 'Whole day Body' },
                      { label: 'Balance', key: 'Whole day Balance' }];
var MORNING_TIMES = ['Went to sleep', 'Woke up', 'Got out of bed'];   // R44
var EVENING_TIMES = ['Got in bed'];                                    // R40
var SCORE_VALUES = [-3, -2, -1, 0, 1, 2, 3];
var WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
var WEEKDAYS_FULL = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];   // the grey box before 5:00 AM (023-3)
var DAY_STARTS_AT = 5;            // before 05:00 an entry belongs to the day before (R75)
var COMMENT_MAX = 20000;          // the sheet takes up to 40,000 characters in a cell
var WHY_MAX = 2000;               // and up to 45,000 for the whole copy for the app
var OTHER_MAX = 2000;
var WHAT_MAX = 2000;              // "Something else" for Shake, Medicine or Liquids
var FOOD_MAX = 2000;              // the Food box
var WORDS_MAX = 20000;            // Sleep in your own words
var END_NOT_KNOWN = 'not known';  // Workout ended, after "Don't know" (D76)
var LONG_HOURS = 12;              // a typed end making a walk longer than this is asked about again

// The usual ones (R50, R51) are kept in the phone's own storage ("usuals" in
// kv), where page 012 put them, and used from there (D93, D98). From 013 the
// page's files carry none. Changing them comes with the My usual ones screen
// (step 8); until then a phone with none stored offers only Something else.
var USUAL_KINDS = ['Shake', 'Medicine'];
var USUAL_MAX = 2000;             // a usual one's contents: no longer than a Something else line (WHAT_MAX)
var USUAL_NAME_MAX = 200;
var USUAL_ID = /^[A-Za-z0-9_-]{8,64}$/;   // the sheet's rule for IDs (program 001-5)
var USUAL_VERSION_MAX = 1000000;          // and for versions
// My usual ones (025): a name typed there, the rows of one usual one, What or Unit of a row, an Amount.
var USUAL_NAME_TYPED_MAX = 60;
var ITEMS_MAX = 30;
var ITEM_TEXT_MAX = 200;
var AMOUNT_RE = /^(\d+(\.\d+)?|\.\d+)$/;
var AMOUNT_TYPED_MAX = 10;          // an amount typed for one entry (026)
var REMOVED_MAX = 1000;
// The usual ones first written into phones by pages 004 to 012 have no "savedAt"; their version 1 was marked sent by
// pages up to 007-3 with one flag for both ("usualsSent-real"), which counts only for them (025-2). Every usual one made
// on My usual ones has "savedAt".
// Characters that show as nothing, taken out of what is typed on My usual ones (Q38), as well as INVISIBLE below.
var INVISIBLE_TYPED = /[\u034F\u061C\u115F\u1160\u17B4\u17B5\u180B-\u180F\u2065-\u2069\u2800\u3164\uFE00-\uFE0F\uFFA0]|\uDB40[\uDC00-\uDDEF]/g;
// Characters that show as nothing: a name made only of them is blank.
var INVISIBLE = /[\u00AD\u180E\u200B-\u200F\u202A-\u202E\u2060-\u2064\u206A-\u206F\uFEFF]/g;
// The ones in use: none until storage has been read, then the stored ones.
var USUALS = { Shake: [], Medicine: [] };
var SOMETHING_ELSE = 'Something else';
// 029 (R114, D211, D212, D216): a usual one changed for one entry is recorded under these, with the name it started
// from in "<kind> from".
var CUSTOM = { Shake: 'Custom shake', Medicine: 'Custom medicine' };
// Whether an entry recorded a usual one changed for that entry: the new way, or the old way (the usual one's name with
// its "changed" column filled; G029-3).
function recCustom(o, kind) {
  return typeof o[kind] === 'string' && o[kind] !== SOMETHING_ELSE && (o[kind] === CUSTOM[kind] || o[kind + ' changed'] !== undefined);
}
// The usual one an entry recorded: for a custom one, the name it started from (G029-2); else the name recorded.
function recName(o, kind) {
  return o[kind] === CUSTOM[kind] && typeof o[kind + ' from'] === 'string' ? o[kind + ' from'] : o[kind];
}
// An entry recorded the old way read the new way, for comparing (G029-3: saved untouched it is not a change).
function asNewForm(o) {
  var y = clone(o);
  ['Shake', 'Medicine'].forEach(function (kind) {
    if (recCustom(y, kind)) { if (y[kind] !== CUSTOM[kind]) { y[kind + ' from'] = y[kind]; y[kind] = CUSTOM[kind]; } }
    else delete y[kind + ' from'];          // a "from" left by page 028-4 on an entry that is not custom (029-2; Agent AF, N3)
  });
  return y;
}
// A change in progress kept by page 028-4 (the way back), whose yellow screen offers a custom entry's label as a choice: that
// choice read as this page opens the entry, on the usual one it started from with its change (029-2; Agent AF, W1).
function customPickBack(v) {
  if (!isObj(v) || !isObj(v.dr) || !isObj(v.orig)) return;
  ['Shake', 'Medicine'].forEach(function (kind) {
    var p = v.dr[kind], o = v.orig, nm = recName(o, kind);
    if (!isObj(p) || p.pick !== CUSTOM[kind] || o[kind] !== CUSTOM[kind] || typeof nm !== 'string' || nm === CUSTOM[kind]) return;
    var part = { pick: nm, what: '' };
    if (o[kind + ' changed'] !== undefined) {
      var m = cxFromRecorded(kind, nm, o[kind + ' contents']);
      if (m && !cxSame(m)) part.chg = m;
    }
    v.dr[kind] = part;
  });
}
// ------------------------------------------------------------------ Medicine: tick any (030)
// The draft's Medicine part: names (the sets ticked, in screen order), se (Something else ticked), what (its words), chgs
// (Change this time: one { id, base, rows } per set, by its ID; open while it holds any), touched and chgLost as 026. pick,
// what and chg are kept as page 029-3 reads them (G030-6): pick the first set ticked (or Something else, or null), chg that
// set's change when it is the only one; on the yellow screen, untouched and still as recorded, pick is the recorded name, so
// page 029-3 keeps the entry as recorded. sig is their fingerprint: a part whose pick, what or chg were since written by an
// older page is read from them alone.
var JOIN = ' + ';
function medSig(p) {
  return stable([typeof p.pick === 'string' ? p.pick : null, typeof p.what === 'string' ? p.what : '', isObj(p.chg) ? p.chg : null, p.touched === true]);
}
// Whether the ticks are the ones a recorded Medicine names, in any order (030-3; Agent AG's recheck, N6).
function medSameAs(p, label) {
  if (typeof label !== 'string') return false;
  var mine = medLabel(p);
  if (mine === label) return true;
  if (mine === null) return false;
  var parts = label.split(JOIN), se = false;
  if (parts.length > 1 && parts[parts.length - 1] === SOMETHING_ELSE) { se = true; parts.pop(); }
  if (se !== p.se || parts.length !== p.names.length) return false;
  var a = parts.slice().sort(), b = p.names.slice().sort();
  return a.every(function (n, i) { return n === b[i]; });
}
function medLabel(p) {
  if (!p.names.length) return p.se ? SOMETHING_ELSE : null;
  return p.names.join(JOIN) + (p.se ? JOIN + SOMETHING_ELSE : '');
}
function medSync(p, orig, kept) {
  if (!isObj(p)) return p;
  var seen = {};
  p.names = (Array.isArray(p.names) ? p.names : []).filter(function (n) {
    if (typeof n !== 'string' || n === SOMETHING_ELSE || seen['n:' + n]) return false;
    seen['n:' + n] = true;
    return true;
  });
  p.se = p.se === true;
  if (typeof p.what !== 'string') p.what = '';
  if (!isObj(p.chgs)) p.chgs = {};
  Object.keys(p.chgs).forEach(function (id) {
    if (!chgOk(p.chgs[id]) || p.chgs[id].id !== id) { delete p.chgs[id]; p.chgLost = true; }
  });
  if (p.touched !== undefined && typeof p.touched !== 'boolean') delete p.touched;
  var label = medLabel(p);
  if (isObj(orig) && kept !== false && p.touched !== true && typeof orig['Medicine'] === 'string' && label !== null && medSameAs(p, recName(orig, 'Medicine')) &&     // 030-4 (N9)
      (p.names.length > 1 || (p.se && p.names.length))) p.pick = recName(orig, 'Medicine');      // 030-3: as recorded
  else p.pick = p.names.length ? p.names[0] : (p.se ? SOMETHING_ELSE : null);
  var ids = Object.keys(p.chgs);
  if (p.names.length === 1 && ids.length === 1 && p.pick === p.names[0]) p.chg = p.chgs[ids[0]]; else delete p.chg;
  p.sig = medSig(p);
  return p;
}
// A stored Medicine part read: as this page wrote it, or (written or changed by an older page) from pick and chg.
function medRead(p, orig) {
  if (!isObj(p)) return p;
  var mine = Array.isArray(p.names) && typeof p.sig === 'string' && p.sig === medSig(p);
  if (!mine) {
    var r = isObj(orig) && typeof p.pick === 'string' && p.pick !== SOMETHING_ELSE && p.pick === recName(orig, 'Medicine') &&
            p.pick.indexOf(JOIN) >= 0 ? medOpen(orig) : null;
    if (r) { p.names = r.names; p.se = r.se; p.what = r.what; p.chgs = r.chgs; if (r.chgLost) p.chgLost = true; }
    else {
      p.names = typeof p.pick === 'string' && p.pick !== SOMETHING_ELSE ? [p.pick] : [];
      p.se = p.pick === SOMETHING_ELSE;
      p.chgs = {};
      if (isObj(p.chg) && chgOk(p.chg)) p.chgs[p.chg.id] = p.chg;
    }
  }
  return medSync(p, orig);
}
function medPart(p) { if (isObj(p) && !Array.isArray(p.names)) medRead(p); return p; }
function medEmpty() { return medSync({ pick: null, what: '', names: [], se: !USUALS.Medicine.length, chgs: {} }); }
// The sets in use, ticked, in screen order.
function medSets(p) {
  return p && Array.isArray(p.names) ? p.names.map(function (n) { return usualOf('Medicine', n); }).filter(function (u) { return !!u; }) : [];
}
// Names in screen order (G030-1): the sets in use as listed, then any other (a recorded one, G40).
function medOrder(names) {
  var order = USUALS.Medicine.map(function (u) { return u.name; });
  return order.filter(function (n) { return names.indexOf(n) >= 0; }).concat(names.filter(function (n) { return order.indexOf(n) < 0; }));
}
function medOn(p, name) {
  if (!isObj(p)) return false;                                // 030-2 (Agent AG, W3)
  medPart(p);
  return name === SOMETHING_ELSE ? p.se === true : p.names.indexOf(name) >= 0;
}
// The label a Save gives the sets ticked (the sheet's Medicine, or Medicine from for a custom one).
function medFromLabel(p) {
  return medSets(p).map(function (u) { return u.name; }).join(JOIN) + (p.se ? JOIN + SOMETHING_ELSE : '');
}
function medFresh(u) {
  var base = rowsOf('Medicine', u);
  if (!itemsOk(base)) return null;
  return { id: u.id, base: base, rows: base.map(function (b) { return { amount: b.amount, out: false }; }) };
}
// Change this time, open: every set ticked with its rows, put together (rows are the sets' own, so typing changes them).
function medView(p) {
  if (!isObj(p) || !isObj(p.chgs)) return null;
  var sets = medSets(p);
  if (!sets.length) return null;
  var parts = sets.map(function (u) { var c = p.chgs[u.id]; return c && chgOk(c) && c.id === u.id ? c : null; });
  if (!parts.some(function (c) { return !!c; })) return null;
  var filled = false;
  for (var i = 0; i < sets.length; i++) {
    if (parts[i]) continue;
    parts[i] = medFresh(sets[i]);
    if (!parts[i]) return null;
    p.chgs[sets[i].id] = parts[i];
    filled = true;
  }
  if (filled) medSync(p);
  var base = [], rows = [];
  parts.forEach(function (c) { base = base.concat(c.base); rows = rows.concat(c.rows); });
  return { id: 'medicine', base: base, rows: rows };
}
// A recorded line as rows on the given sets as they are now: each recorded part in order on the next row it reads as,
// rows with no part left out; with Something else, the parts left after the rows are its words. Null if it cannot be read so.
function medRows(names, contents, se) {
  var sets = names.map(function (n) { return usualOf('Medicine', n); });
  if (!sets.length || sets.some(function (u) { return !u; })) return null;
  var bases = sets.map(function (u) { return rowsOf('Medicine', u); });
  if (bases.some(function (b) { return !itemsOk(b); })) return null;
  var parts = typeof contents === 'string' && contents !== '' ? contents.split(', ') : [], j = 0, chgs = {}, same = true;
  bases.forEach(function (base, k) {
    var rows = base.map(function (b) {
      if (j < parts.length) {
        var a = amountIn('Medicine', b, parts[j]);
        if (a === '' && b.amount !== '') a = null;
        if (a !== null) { j++; return { amount: a, out: false }; }
      }
      return { amount: b.amount, out: true };
    });
    var c = { id: sets[k].id, base: base, rows: rows };
    if (!cxSame(c)) same = false;
    chgs[c.id] = c;
  });
  var what = '';
  if (j < parts.length) { if (!se) return null; what = parts.slice(j).join(', '); }
  return { chgs: chgs, what: what, same: same };
}
// A recorded Medicine split into its sets and Something else: { names, se }, or null.
function medParts(label) {
  if (typeof label !== 'string' || label === '') return null;
  if (usualOf('Medicine', label)) return { names: [label], se: false };
  var parts = label.split(JOIN), se = false;
  if (parts.length > 1 && parts[parts.length - 1] === SOMETHING_ELSE) { se = true; parts.pop(); }
  if (!parts.length || parts.some(function (n) { return !usualOf('Medicine', n); })) return null;
  return { names: parts, se: se };              // 030-2 (Agent AG, W2): in the order recorded; a tick puts them in screen order
}
// How the yellow screen opens an entry's recorded Medicine with ticks (G030-4): { names, se, what, chgs, chgLost }, or null
// when it cannot (a set no longer in use, or Something else's words not found after the sets' contents), and the recorded
// one is then offered as one choice, as before (fixExtra).
function medOpen(f) {
  if (!isObj(f) || typeof f['Medicine'] !== 'string') return null;
  var label = recName(f, 'Medicine'), cu = recCustom(f, 'Medicine');
  var contents = typeof f['Medicine contents'] === 'string' ? f['Medicine contents'] : '';
  if (label === SOMETHING_ELSE) return cu ? null : { names: [], se: true, what: contents, chgs: {} };
  var t = medParts(label);
  if (!t) return null;
  var r = { names: medOrder(t.names), se: t.se, what: '', chgs: {} };      // 030-3 (N5): ticks and rows in screen order
  if (!cu) {
    if (t.se) {
      var pre = t.names.map(function (n) { return usualOf('Medicine', n).contents; }).filter(function (s) { return s !== ''; }).join(', ');
      if (contents === pre) r.what = '';
      else if (pre === '') r.what = contents;
      else if (contents.indexOf(pre + ', ') === 0) r.what = contents.slice(pre.length + 2);
      else return null;
    }
    return r;
  }
  var m = medRows(t.names, contents, t.se);
  if (!m) { r.chgLost = true; return r; }        // cannot be shown on the sets as they are now: kept as recorded (AC-W4)
  r.what = m.what;
  if (!m.same) r.chgs = m.chgs;
  return r;
}
// The recorded change as rows on the sets as they are now, when it differs from them (as recordedRows).
function medRecRows(o) {
  var t = medParts(recName(o, 'Medicine'));
  if (!t) return null;
  var m = medRows(t.names, o['Medicine contents'], t.se);
  return m && !m.same ? m : null;
}
// On the yellow screen: is Medicine saved exactly as the entry recorded it? (keptAsRecorded for 030)
function medKept(fx) {
  var o = fx.orig, p = fx.dr && fx.dr.Medicine;
  if (!isObj(p) || !Array.isArray(p.names) || typeof o['Medicine'] !== 'string' || p.touched === true) return false;
  var rl = recName(o, 'Medicine');
  if (rl === SOMETHING_ELSE && !recCustom(o, 'Medicine')) return false;
  if (!medSameAs(p, rl)) return false;                     // 030-3: in any order (N6)
  if (o['Medicine changed'] === undefined) return true;    // G40: kept as recorded, however the ticks got back there (W4)
  if (p.chgLost === true) return true;
  var rec = medRecRows(o), v = medView(p);
  if (!rec) return true;                                    // it cannot be shown on the sets as they are now (AC-W4, AC-W6)
  if (!v) return false;                                     // closed: the screen shows each set as it is (AC-W2)
  return medSets(p).every(function (u) {                    // open: only while the rows are the recorded change (W1)
    var a = p.chgs[u.id], b = rec.chgs[u.id];
    return !!a && !!b && a.rows.length === b.rows.length && a.rows.every(function (r, i) {
      return r.out === b.rows[i].out && (r.out || sameAmount(amountNorm(r.amount), amountNorm(b.rows[i].amount)));
    });
  });
}
// A set ticked or unticked (D215, D225); the recorded one (fixExtra) stands alone.
function medTick(name, isExtra) {
  var dr = idr();
  if (!isObj(dr.Medicine)) dr.Medicine = medSync({ pick: null, what: '', names: [], se: false, chgs: {} });
  var p = medPart(dr.Medicine);
  var open = !!medView(p);
  var inUse = function (n) { return !!usualOf('Medicine', n); };
  if (name === SOMETHING_ELSE) {
    p.se = !p.se;
    if (p.se) p.names = p.names.filter(inUse);
  } else if (p.names.indexOf(name) >= 0) {
    p.names = p.names.filter(function (n) { return n !== name; });
    var u = usualOf('Medicine', name);
    if (u) delete p.chgs[u.id];
  } else if (isExtra) {
    p.names = [name]; p.se = false; p.chgs = {}; delete p.touched;
  } else {
    p.names = medOrder(p.names.filter(inUse).concat([name]));
    var u2 = usualOf('Medicine', name);
    if (open && u2) { var c = medFresh(u2); if (c) p.chgs[u2.id] = c; }
  }
  medSync(p);
}
// Change this time tapped: the rows of every set ticked; on the yellow screen, from what the entry recorded when it can be
// read that way (as cxStart).
function medStart(p) {
  var sets = medSets(p);
  if (!sets.length) return false;
  var fx = fixOn('Intraday') ? state.fix : null;
  var rt = fx ? medParts(recName(fx.orig, 'Medicine')) : null;
  if (fx && rt && medSameAs(p, recName(fx.orig, 'Medicine')) && p.touched !== true) {          // 030-3: in any order
    var m = medRows(rt.names, fx.orig['Medicine contents'], rt.se);
    if (m) { p.chgs = m.chgs; return true; }
  }
  var chgs = {};
  for (var i = 0; i < sets.length; i++) {
    var c = medFresh(sets[i]);
    if (!c) return false;
    chgs[sets[i].id] = c;
  }
  p.chgs = chgs;
  return true;
}
// Names a usual one cannot have (G025-2; G029-5): the one it matches, or ''.
function reservedName(name) {
  var k = String(name).toLowerCase();
  return [SOMETHING_ELSE, CUSTOM.Shake, CUSTOM.Medicine].filter(function (x) { return x.toLowerCase() === k; })[0] || '';
}
// Liquids (R85): each pick has its own column; Something else also keeps his words.
var LIQUIDS = [{ name: 'Coffee', key: 'coffee', column: 'Coffee' },
               { name: 'Water', key: 'water', column: 'Water' },
               { name: SOMETHING_ELSE, key: 'other', column: 'Other liquid' }];
// 028: Workout offers Walk and Make it up as I go (D201, D203); the kinds of R52 other than walks are kinds of move.
// A walk or workout kept with an older kind (pages up to 026-4) keeps it (G028-6).
var MADE_UP = 'Made up as I go';                                                   // D204
var MY_EX = 'My Exercises';                                                        // 041 (D332: his words and capitals)
var WORKOUT_KINDS = ['Walk', MY_EX, MADE_UP];                                      // 041: Make it up as I go shows only when picked
var WORKOUT_WORDS = { 'Walk': ['Walk', 'start and End only'], 'My Exercises': ['My Exercises', 'your exercise list, Start and Done on each'],
                      'Made up as I go': ['Make it up as I go', 'start with no moves, add them as you go'] };
// The kinds of move (R57 to R59) and the boxes each shows (G032); numbers kept as typed text.
var MOVE_KINDS = [{ k: 'w', name: 'Weights', boxes: [['sets', 'Sets'], ['reps', 'Reps'], ['lb', 'Pounds'], ['sec', 'Seconds held']], each: true, bike: true },     // bike: 037
                  { k: 'p', name: 'PT', boxes: [['sets', 'Sets'], ['reps', 'Reps'], ['hm', 'Minutes'], ['hs', 'Seconds']], each: true, band: true },     // 032
                  { k: 's', name: 'Stretch', boxes: [], each: false },
                  { k: 'b', name: 'Bike, rower or similar', boxes: [['min', 'Minutes'], ['level', 'Level'], ['speed', 'Speed']], each: false }];
var MOVE_FIELDS = ['sets', 'reps', 'lb', 'sec', 'min', 'level', 'speed', 'hm', 'hs'];
var WHOLE_FIELDS = { hm: true, hs: true };     // how long (032, G032-5): whole numbers
var BAND_MAX = 20;                             // band color (032, G032-4)
var NAMES_FIRST = 12;                          // names used before shown before "Show all" (032-2, D263)
var BREAKS_MAX = 40;                           // breaks in one workout (033)
var SETBOX_MAX = 10;                           // set boxes on a move (038)
function brMin(br) { return Math.floor(br.b / 60000) - Math.floor(br.a / 60000); }
var MS_LOW = Date.UTC(2020, 0, 1), MS_HIGH = Date.UTC(2100, 0, 1);      // a stored time that is a real date (033-2, AJ F3)
function msOk(x) { return isNum(x) && x >= MS_LOW && x <= MS_HIGH; }
function breakOk(br) { return isObj(br) && isNum(br.i) && br.i >= 0 && br.i === Math.floor(br.i) && msOk(br.a) && msOk(br.b) && br.b > br.a && br.b - br.a <= 48 * 3600000; }
// The pause as the end of the workout (D269): only if it is no earlier than the start's minute and not later than now (033-2, AJ F2).
function pauseEnd(run, w) {
  if (!run || run.kind === 'Walk' || !w || !msOk(w.pausedAt)) return null;
  if (Math.floor(w.pausedAt / 60000) < Math.floor(run.startAt / 60000) || w.pausedAt > Date.now() + 60000) return null;
  return w.pausedAt;
}
function breaksOk(bs) { return Array.isArray(bs) && bs.length <= BREAKS_MAX && bs.every(breakOk); }
function hmAt(ms) { return ampm(timeStr(new Date(ms))); }
// One break as it reads in the Moves column (033, D267): "12:53 PM Break, 10 min (to 1:03 PM)".
function breakText(br) { return hmAt(br.a) + ' Break, ' + brMin(br) + ' min (to ' + hmAt(br.b) + ')'; }
// The moves and breaks in time order: each break before the move at its place, or after the last (033).
function wkLines(ms, bs, mf, bf) {
  var out = [];
  bs = bs || [];
  for (var i = 0; i <= ms.length; i++) {
    bs.forEach(function (br) { if (Math.min(br.i, ms.length) === i) out.push(bf(br)); });
    if (i < ms.length) out.push(mf(ms[i], i));
  }
  return out;
}
function wkText(ms, bs) { return wkLines(ms, bs, moveText, breakText).join('\n'); }
function breakData(br) { return { from: timeStr(new Date(br.a)), to: timeStr(new Date(br.b)), minutes: brMin(br) }; }
function hmOk(s) { return isHM(s) && Number(s.slice(0, 2)) < 24 && Number(s.slice(3, 5)) < 60; }     // a move's time (032-2)
var MOVES_MAX = 40;               // moves in one workout (with names of up to 60, the entry stays well within what the sheet takes)
var MOVE_NAME_MAX = 60;
var MOVE_NUM_MAX = 7;             // characters in one number box
var KEY_WK = 'draft-workout';     // the moves of the workout running, as typed (028)
// The ticks under Other (024, R100); Something else is the Other box (other.on), as before.
var OTHER_TICKS = [{ name: 'Shower', key: 'shower', column: 'Shower' },
                   { name: 'Alcohol', key: 'alcohol', column: 'Alcohol' },
                   { name: 'Chores', key: 'chores', column: 'Chores' },
                   { name: 'Poop', key: 'poop', column: 'Poop' }];                    // 031 (R119, D235)

var state = {
  screen: 'Intraday',             // the page always opens on Intraday (R74)
  draft: null,                    // the half-filled Intraday screen
  mdraft: null,                   // the half-filled Morning screen
  edraft: null,                   // the half-filled Evening screen
  lastSaved: null,
  link: null,
  test: false,
  interacted: false,
  reloadWhenHidden: false,
  linkNote: '',
  ex: null,                       // his exercise list as this page last read it (040): { read, ok, value, known }
  listAsk: null,                  // an exercise list from a scanned picture, waiting for "Add them" or "No" (040)
  loaded: false,
  saving: false,
  done: { Morning: false, Evening: false },
  doneDay: null,
  tpadFor: null,
  usualsFrom: null,               // once read: 'phone', 'none', 'unreadable' or 'not read' (013)
  reading: true,                  // the opening read of the phone's storage has not finished
  unread: {},                     // things kept on the phone that could not be read at opening (015):
                                  // never written over or deleted while the page is open
  known: {},                      // what this page last read or wrote of each of GUARDED, as fp() (016)
  gen: {},                        // how often each of GUARDED was taken in from storage (016-2)
  closeWrite: {},                 // screens written at closing without comparing, not yet known done (016-3)
  edits: {},                      // his taps and typing on each screen, counted (016-4)
  storedEdits: {},                // how many of those the stored screen holds
  noStorage: false,               // the phone's storage could not be opened at all when the page opened
  fix: null,                      // an entry being changed (019): { id, base, test, orig, dr, opened }
  fixConfirm: null,               // a change to another day, asked about once (019, G019-5)
  shown: null,                    // today's saved Morning and Evening entries, shown greyed (023): { day, Morning, Evening }
  mu: null,                       // My usual ones while open (025), in memory only (G025-1): { view: 'list' | 'edit', ... }
  usualsKnown: '-',               // the stored usual ones as this page last read or wrote them, as stable() (025)
  usualsStored: null,             // that stored value, when readable (025): { Shake, Medicine, removed }
  wkd: null,                      // the moves of the workout running (028): { id, moves, edit }, kept as "draft-workout"
  wk: null                        // the Workout screen while open (028), in memory only: { rev, note, bad, names }
};
var KEY_FIX = 'draft-fix';        // where a change in progress is kept (019)

// ------------------------------------------------------------------ dates and times

function p2(n) { return (n < 10 ? '0' : '') + n; }
function dateStr(d) { return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); }
function timeStr(d) { return p2(d.getHours()) + ':' + p2(d.getMinutes()); }
function offsetStr(d) {
  var o = -d.getTimezoneOffset();
  var sign = o < 0 ? '-' : '+';
  o = Math.abs(o);
  return sign + p2(Math.floor(o / 60)) + ':' + p2(o % 60);
}
function parts(s) { return { y: Number(s.slice(0, 4)), m: Number(s.slice(5, 7)), d: Number(s.slice(8, 10)) }; }
function dayBefore(s) { var p = parts(s); return dateStr(new Date(p.y, p.m - 1, p.d - 1, 12)); }
function weekday(s) { var p = parts(s); return WEEKDAYS[new Date(p.y, p.m - 1, p.d, 12).getDay()]; }
function momentOf(date, time) {
  var p = parts(date);
  return new Date(p.y, p.m - 1, p.d, Number(time.slice(0, 2)), Number(time.slice(3, 5)));
}
// On the screen: MM-DD-YYYY and h:mm AM/PM (R83). The sheet keeps YYYY-MM-DD and HH:MM (D54).
function usDate(s) { return s.slice(5, 7) + '-' + s.slice(8, 10) + '-' + s.slice(0, 4); }
function ampm(time) {
  var H = Number(time.slice(0, 2));
  return (H % 12 || 12) + ':' + time.slice(3, 5) + ' ' + (H < 12 ? 'AM' : 'PM');
}
function logDayOf(date, time) { return Number(time.slice(0, 2)) < DAY_STARTS_AT ? dayBefore(date) : date; }
function currentLogDay() { var n = new Date(); return logDayOf(dateStr(n), timeStr(n)); }

// Edit (R65 as changed) and the Morning and Evening times (D75): the time as he
// would say it, then AM or PM: 2 or 02 is 2:00, 205 is 2:05, 1130 is 11:30;
// hours 1 to 12, minutes 00 to 59.
function typedTime(digits, half) {
  if (!/^\d{1,4}$/.test(digits)) return null;
  var h, m;
  if (digits.length <= 2) { h = Number(digits); m = 0; }
  else { h = Number(digits.slice(0, digits.length - 2)); m = Number(digits.slice(-2)); }
  if (h < 1 || h > 12 || m > 59) return null;
  var H = (h % 12) + (half === 'PM' ? 12 : 0);
  return p2(H) + p2(m);
}

// Then: four numbers, 24-hour. The most recent moment with that clock time,
// at or before now (S1): at 00:30, 2345 is 23:45 the evening before. Found by
// walking back a minute at a time, so the hour that repeats when the clocks
// go back gives the later one, and a time the clocks skipped that day gives
// the day before.
function editedTime(four, now) {
  if (!/^\d{4}$/.test(four)) return null;
  var H = Number(four.slice(0, 2)), M = Number(four.slice(2, 4));
  if (H > 23 || M > 59) return null;
  var time = p2(H) + ':' + p2(M);
  var t = new Date(now.getTime());
  t.setSeconds(0, 0);
  for (var k = 0; k <= 50 * 60; k++) {
    if (timeStr(t) === time) return { date: dateStr(t), time: time, at: t.getTime() };
    t = new Date(t.getTime() - 60000);
  }
  return null;
}

// The end of a running walk or workout typed in the End box (R69, R80): the
// first moment with that clock time at or after the minute it started. It has
// to be no later than now; otherwise the typed time cannot be right.
function endMoment(run, hhmm, now) {
  var t = new Date(run.startAt);
  t.setSeconds(0, 0);
  for (var k = 0; k <= 26 * 60; k++) {
    if (timeStr(t) === hhmm) break;
    t = new Date(t.getTime() + 60000);
  }
  if (timeStr(t) !== hhmm) return { ok: false, msg: 'Not a time. Type it like 1130 or 645, then tap AM or PM.' };
  if (t.getTime() > now.getTime()) {
    return { ok: false, msg: 'An end at ' + ampm(hhmm) + ' doesn’t fit: the ' + (run.kind === 'Walk' ? 'walk' : 'workout') +
             ' started ' + whenOf(run.startDate, run.startTime, dateStr(now)) + ', and it’s now ' + ampm(timeStr(now)) +
             '. Check the time and AM or PM.' };
  }
  return { ok: true, at: t.getTime(), date: dateStr(t), time: hhmm };
}

// ------------------------------------------------------------------ the half-filled screens

function emptyDraft() {
  return { fixed: null, scores: { Mind: null, Body: null, Balance: null },
           comments: '', notable: false, why: '', personal: false,
           Shake: null, Medicine: null, liquids: null, liqWhat: '', food: { on: false, text: '' },
           other: { on: false, text: '', panel: false, shower: false, alcohol: false, chores: false, poop: false },
           workout: null, endTick: false, endAns: null };
}
function emptyMorning() {
  return { fixed: null, times: { 'Went to sleep': null, 'Woke up': null, 'Got out of bed': null },
           scores: { 'Sleep quality': null, 'Sleep amount': null }, phone: null, words: '' };
}
function emptyEvening() {
  return { fixed: null, scores: { 'Whole day Mind': null, 'Whole day Body': null, 'Whole day Balance': null },
           times: { 'Got in bed': null }, notable: false, why: '', endAns: null };
}
// A screen kept by an earlier page version gets the new parts, empty. orig: the entry being changed, if it is one (030).
function fillDraft(d, orig) {
  var e = emptyDraft();
  Object.keys(e).forEach(function (k) { if (d[k] === undefined) d[k] = e[k]; });
  if (!d.other || typeof d.other !== 'object') d.other = { on: false, text: '' };
  // 024: the panel and its ticks. A screen kept by 023-4 or earlier with Other tapped opens with the panel open and
  // Something else ticked, its words in the box. A tick never hides: any tick opens the panel.
  d.other.on = d.other.on === true;
  if (typeof d.other.text !== 'string') d.other.text = '';
  if (typeof d.other.panel !== 'boolean') d.other.panel = d.other.on;
  OTHER_TICKS.forEach(function (t) { if (typeof d.other[t.key] !== 'boolean') d.other[t.key] = false; });
  if (d.other.on || otherTicked(d)) d.other.panel = true;
  if (!d.food || typeof d.food !== 'object') d.food = { on: false, text: '' };
  // A screen kept by page 007-3 or earlier with Coffee tapped: Coffee is picked under Liquids.
  if (d.coffee === true && !d.liquids) d.liquids = { coffee: true, water: false, other: false, what: '' };
  delete d.coffee;
  if (d.liquids && typeof d.liquids !== 'object') d.liquids = null;
  // 026: a change for one entry kept in a shape this page cannot use is dropped; the pick stays.
  USUAL_KINDS.forEach(function (kind) {
    var p = d[kind];
    if (!isObj(p)) return;
    if (p.chg !== undefined && p.chg !== null && !chgOk(p.chg)) { delete p.chg; delete p.touched; p.chgLost = true; }
    if (p.touched !== undefined && typeof p.touched !== 'boolean') delete p.touched;
    if (p.chgLost !== undefined && p.chgLost !== true) delete p.chgLost;
  });
  if (d.Medicine && !isObj(d.Medicine)) d.Medicine = { pick: SOMETHING_ELSE, what: '' };     // 030-2 (Agent AG, W3)
  if (isObj(d.Medicine)) medRead(d.Medicine, orig);          // 030
  return d;
}
function otherTicked(dr) {
  return !!dr.other && OTHER_TICKS.some(function (t) { return dr.other[t.key] === true; });
}
// "A and B", "A, B and C" (as Liquids are named).
function joinAnd(a) { return a.length === 1 ? a[0] : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]; }
// How Other reads in the Saved bar and today's list (024): "Other · Shower and Chores"; Something else is named
// only next to a tick, so an entry with only Other words reads "Other", as before (G024-3). Null: nothing under Other.
function otherName(f) {
  var t = OTHER_TICKS.filter(function (x) { return f[x.column] === 'Yes'; }).map(function (x) { return x.name; });
  if (!t.length) return f['Other'] !== undefined ? 'Other' : null;
  if (f['Other'] !== undefined) t.push(SOMETHING_ELSE);
  return 'Other · ' + joinAnd(t);
}
function liquidsPicked(dr) {
  return !!dr.liquids && (dr.liquids.coffee || dr.liquids.water || dr.liquids.other);
}
function fillOther(d, empty) {
  if (!d || typeof d !== 'object' || !d.scores || !d.times) return empty;
  Object.keys(empty).forEach(function (k) { if (d[k] === undefined) d[k] = empty[k]; });
  Object.keys(empty.scores).forEach(function (k) { if (d.scores[k] === undefined) d.scores[k] = null; });
  Object.keys(empty.times).forEach(function (k) { if (d.times[k] === undefined) d.times[k] = null; });
  return d;
}

// The screen a change in progress is on (021): Morning, Evening or Intraday.
function fixScreenOf(fx) { return fx && (fx.screen === 'Morning' || fx.screen === 'Evening') ? fx.screen : 'Intraday'; }
function fixOn(screen) { return !!state.fix && fixScreenOf(state.fix) === screen; }
// What each screen shows: the entry being changed on that screen while there is one (019, 021).
function draftOf(screen) {
  if (fixOn(screen)) return state.fix.dr;
  return screen === 'Morning' ? state.mdraft : (screen === 'Evening' ? state.edraft : state.draft);
}
function idr() { return draftOf('Intraday'); }
// A change in progress as it is kept on the phone: on Morning or Evening its screen goes in sdr
// and dr is null, so page 020-2 (the way back) never takes it for an Intraday change (021).
function storedFix(f) {
  if (fixScreenOf(f) === 'Intraday') return f;
  return { id: f.id, base: f.base, test: f.test, orig: f.orig, screen: f.screen, dr: null, sdr: f.dr, opened: f.opened };
}
// The four things kept like half-filled screens, by their key in storage (019 adds KEY_FIX).
var SLOTS = ['draft', 'draft-Morning', 'draft-Evening', KEY_FIX, KEY_WK];     // 028 adds the moves of the workout running
function valueOfKey(k) {
  if (k === KEY_FIX && state.fix && fixScreenOf(state.fix) === 'Intraday' && state.fix.dr && isObj(state.fix.dr.Medicine)) {
    medSync(medPart(state.fix.dr.Medicine), state.fix.orig, medKept(state.fix));         // 030; 030-4 (N9)
  }
  if (k === 'draft' && state.draft && isObj(state.draft.Medicine)) medSync(medPart(state.draft.Medicine));     // 030
  if (k === KEY_FIX) return state.fix ? storedFix(state.fix) : undefined;
  if (k === KEY_WK) return state.wkd || undefined;
  return k === 'draft' ? state.draft : (k === 'draft-Morning' ? state.mdraft : state.edraft);
}
// The key his taps and typing on a screen change: the change in progress while there is one.
function screenKey(screen) { return fixOn(screen) ? KEY_FIX : draftKey(screen); }
function setDraftOf(screen, d) {
  if (screen === 'Morning') state.mdraft = d; else if (screen === 'Evening') state.edraft = d; else state.draft = d;
}
function emptyOf(screen) { return screen === 'Morning' ? emptyMorning() : (screen === 'Evening' ? emptyEvening() : emptyDraft()); }
function draftKey(screen) { return screen === 'Intraday' ? 'draft' : 'draft-' + screen; }
function cur() { return draftOf(state.screen); }

// Morning and Evening once today's entry is saved (023, R98): the screen shows that entry greyed, with Edit.
// Not while it is being changed there, and not while the screen holds something typed and not saved (a
// half-filled screen left from before, G023-4), so nothing typed is ever hidden. The Evening box about a walk
// still running is not part of the screen and keeps working (D156).
function typedOn(screen, dr) {
  if (!dr) return false;
  return contentOf(screen, dr);     // something Save would save; spaces only or a Why with Notable off do not count (023-2; Agent Z, W2)
}
function greyOn(screen) {
  if (screen !== 'Morning' && screen !== 'Evening') return false;
  var sh = state.shown;
  if (fixOn(screen) || !sh || sh.day !== currentLogDay() || !sh[screen]) return false;
  return !typedOn(screen, screen === 'Morning' ? state.mdraft : state.edraft);
}
// The grey box's words: "Today's" from 5:00 AM to midnight; after midnight, until 5:00 AM, the day's name (D157).
function savedBoxText(screen) {
  var ld = currentLogDay();
  if (ld === dateStr(new Date())) return 'Today’s ' + screen + ' entry is saved. Tap Edit to change it.';
  var p = parts(ld);
  return WEEKDAYS_FULL[new Date(p.y, p.m - 1, p.d, 12).getDay()] + '’s ' + screen + ' entry is saved. Tap Edit to change it.' +
         (screen === 'Morning' ? ' A new Morning can be saved from 5:00 AM.' : '');
}
// What a screen shows: the saved entry while greyed, else what draftOf gives.
function viewOf(screen) {
  return greyOn(screen) ? fixScreenDraftFrom(state.shown[screen].fields, screen) : draftOf(screen);
}
// Of two saved entries of one screen and day, the one with the later time (G023-3); the same time: the later saved.
function shownMoment(v) { var f = v.fields; return momentOf(calDateOf(f), f['Time']).getTime(); }
function laterThan(a, b) {
  var ma = shownMoment(a), mb = shownMoment(b);
  return ma !== mb ? ma > mb : (a.seq || 0) > (b.seq || 0);
}
// An entry this page can show greyed: its time and day can be read (else the screen stays as before).
function shownOk(v) {
  var f = v && v.fields;
  return !!f && isHM(f['Time']) && (isDay(f['Calendar date']) || isDay(f['Log day']));
}
function shownSig() {
  var sh = state.shown;
  return sh ? [sh.day, sh.Morning ? sh.Morning.key : '', sh.Evening ? sh.Evening.key : ''].join('|') : '';
}
// A Save or Save changes of a Morning or Evening entry shows at once, before the entries are read again.
function noteShown(screen, v) {
  var today = currentLogDay(), f = v.fields || {};
  if ((screen !== 'Morning' && screen !== 'Evening') || !shownOk(v) || !!v.test !== !!state.test) return;
  if (!state.shown || state.shown.day !== today) state.shown = { day: today, Morning: null, Evening: null };
  var cur0 = state.shown[screen];
  if (f['Log day'] !== today) { if (cur0 && cur0.id === v.id) state.shown[screen] = null; return; }
  if (!cur0 || cur0.id === v.id || laterThan(v, cur0)) state.shown[screen] = v;
}

function hasText(s) { return typeof s === 'string' && /\S/.test(s); }
function anyValue(o) { return Object.keys(o).some(function (k) { return o[k] !== null; }); }

// Anything on a screen at all (used to forget a time fixed by a tap, and to put
// an entry back on the screen if the phone's storage refuses it).
function hasAnythingOf(screen, dr) {
  if (screen === 'Morning') return anyValue(dr.times) || anyValue(dr.scores) || !!dr.phone || dr.words !== '';
  if (screen === 'Evening') return anyValue(dr.scores) || anyValue(dr.times) || dr.notable || dr.why !== '' || !!dr.endAns;
  return hasContent(dr) || dr.personal || dr.comments !== '' || (dr.notable && dr.why !== '') || dr.other.on || dr.other.panel ||
         !!dr.liquids || dr.food.on ||
         !!dr.workout || !!dr.endTick || !!dr.endAns;
}
function hasAnything(dr) { return hasAnythingOf('Intraday', dr); }

// What makes a new entry on each screen (the End of a workout is a version of its own row).
function contentOf(screen, dr) {
  if (screen === 'Morning') return anyValue(dr.times) || anyValue(dr.scores) || !!dr.phone || hasText(dr.words);
  if (screen === 'Evening') return anyValue(dr.scores) || anyValue(dr.times) || dr.notable;
  return hasContent(dr, true);
}

// A screen emptied again forgets the time fixed by a tap (not a time set with Edit).
function settleOf(screen, dr) {
  if (dr && dr.fixed && !dr.edited && !hasAnythingOf(screen, dr)) dr.fixed = null;
}
function settle() { settleOf(state.screen, cur()); }
// Personal alone is not something to save; Notable alone is (S2).
// withoutEnd: what makes a new entry (the End of a workout is a version of its own row).
function hasContent(dr, withoutEnd) {
  return SCORE_ROWS.some(function (k) { return dr.scores[k] !== null; }) || hasText(dr.comments) || dr.notable ||
         !!dr.Shake || !!dr.Medicine || liquidsPicked(dr) || dr.food.on || (dr.other.on && hasText(dr.other.text)) || otherTicked(dr) ||
         !!(dr.workout && dr.workout.kind) ||
         (!withoutEnd && (!!(dr.endTick && state.running) || endAnswered(dr)));
}

// The entry's time is fixed at his first tap on that screen (G2).
function touch() {
  state.interacted = true;
  var dr = cur();
  if (!dr.fixed) {
    var now = new Date();
    dr.fixed = { date: dateStr(now), time: timeStr(now), at: now.getTime() };
    renderWhen();
  }
}

var draftTimer = null;
function storeDraft(now) {
  if (draftTimer) { clearTimeout(draftTimer); draftTimer = null; }
  if (!state.loaded) return Promise.resolve();      // never overwrite a stored screen not yet read back
  var write = function () {
    draftTimer = null;
    // A stored screen that could not be read at opening is left as it is (015).
    // The screens are copied now, when the write is asked for, as on 015-3 (016-2; Agent P, F1).
    var w = SLOTS.filter(function (k) { return !state.unread[k]; }).map(function (k) {
      var v = valueOfKey(k);
      return { k: k, v: v === undefined ? undefined : clone(v), gen: state.gen[k], known: state.known[k], ed: state.edits[k] || 0 };
    }).filter(function (x) {
      // No change in progress, and none stored as far as this page knows: nothing to write (019).
      return !((x.k === KEY_FIX || x.k === KEY_WK) && x.v === undefined && (x.known === undefined || x.known === '-'));
    });
    if (!w.length) return Promise.resolve();
    var lostMine = false;
    return guarded(['kv'], function (s, got, missed) {
      var wrote = {};
      w.forEach(function (x) {
        // Not written: taken from another open copy since it was copied, changed there
        // since this page last saw it, or not readable just now (016).
        if (state.gen[x.k] !== x.gen || !unchanged(x.k, got, missed)) {
          if (fp(x.k, x.v) !== x.known) lostMine = true;      // it held a change of his not yet stored
          return;
        }
        if (x.v === undefined) s.kv.delete(x.k); else s.kv.put(x.v, x.k);
        wrote[x.k] = x.v;
      });
      return { wrote: wrote };
    }).then(function (res) {
      w.forEach(function (x) { if (res.wrote && Object.prototype.hasOwnProperty.call(res.wrote, x.k)) state.storedEdits[x.k] = x.ed; });
      afterGuarded(res, lostMine ? 'typed' : 'other');
    }).catch(function () { if (state.wk) wkNoteQuiet(WK_NOT_KEPT); /* else shown at Save */ });
  };
  if (now) return write();
  draftTimer = setTimeout(write, 300);
  return Promise.resolve();
}

// When the page is being closed, screens holding a change of his not yet stored are
// written at once, without first reading what is stored, as on 015-3: waiting for the
// reads can lose what he typed when the page goes at once (016-3; Agent P, W1, W-c).
// The page being closed is the one at the front, which took in the other copy's
// changes when it came there; another copy at the back does not write.
function storeAtClose() {
  if (!state.loaded) return;
  if (draftTimer) { clearTimeout(draftTimer); draftTimer = null; }
  // Only screens holding a tap or typing of his not yet stored: a screen the page only put
  // right by itself (an old usual one, an end answer dropped) is not written without
  // comparing (016-4; Agent P, W-d).
  var w = SLOTS.map(function (k) { var v = valueOfKey(k); return { k: k, v: v === undefined ? undefined : clone(v), ed: state.edits[k] || 0 }; })
                 .filter(function (x) {
                   return !state.unread[x.k] && x.ed !== (state.storedEdits[x.k] || 0) && fp(x.k, x.v) !== state.known[x.k];
                 });
  if (!w.length) return;
  // Until this write is known to be done, finding it in storage is not taken for another copy's change.
  w.forEach(function (x) { x.f = fp(x.k, x.v); state.closeWrite[x.k] = x.f; });
  DL.run(['kv'], 'readwrite', function (s) {
    w.forEach(function (x) { if (x.v === undefined) s.kv.delete(x.k); else s.kv.put(x.v, x.k); });
  }).then(function () {
    w.forEach(function (x) {
      if (state.closeWrite[x.k] === x.f) { state.known[x.k] = x.f; delete state.closeWrite[x.k]; state.storedEdits[x.k] = x.ed; }
    });
    tellKept();
  }, function () {
    w.forEach(function (x) { if (state.closeWrite[x.k] === x.f) delete state.closeWrite[x.k]; });
  });
}
// Whether a stored value is the one this page last read or wrote (or its own write at
// closing, which then counts as known).
function sameAsKnown(k, v) {
  var f = fp(k, v);
  if (f === state.known[k]) return true;
  if (state.closeWrite[k] === f) { state.known[k] = f; delete state.closeWrite[k]; return true; }
  return false;
}

// ------------------------------------------------------------------ the page open twice (016)

// The five things the page changes in the phone's storage. Before writing any of
// them it reads them all again in the same storage step and compares each with
// what it last read or wrote (state.known); one that another open copy of the
// page changed is never written over: the stored one is taken instead (Q40).
var GUARDED = ['draft', 'draft-Morning', 'draft-Evening', 'running', 'lastSaved', KEY_FIX, KEY_WK];   // 019 adds the change in progress, 028 the moves
// What is compared: the value written out with its parts in a fixed order. A half-filled
// screen is compared as the page would show it, so a screen never stored, an empty one
// and one kept by an older page without the newer parts count the same when they hold
// the same (another copy writing them back unchanged is not a change).
function stable(v) {
  if (v === undefined) return '-';
  if (v === null || typeof v !== 'object') return JSON.stringify(v);
  if (Array.isArray(v)) return '[' + v.map(function (x) { return x === undefined ? 'null' : stable(x); }).join(',') + ']';
  return '{' + Object.keys(v).sort().filter(function (k) { return v[k] !== undefined; })
                 .map(function (k) { return JSON.stringify(k) + ':' + stable(v[k]); }).join(',') + '}';
}
function fp(k, v) {
  if (v !== undefined && !kindOk(k, v)) return 'damaged ' + stable(v);
  if (k === 'draft') return stable(v && v.scores ? fillDraft(clone(v)) : emptyDraft());
  if (k === 'draft-Morning') return stable(fillOther(v === undefined ? undefined : clone(v), emptyMorning()));
  if (k === 'draft-Evening') return stable(fillOther(v === undefined ? undefined : clone(v), emptyEvening()));
  if (k === KEY_FIX) return v === undefined || v === null ? '-' : stable(normFix(clone(v)));
  if (k === KEY_WK) return v === undefined || v === null ? '-' : stable(normWk(clone(v)));
  return stable(v);
}
// A change in progress as the page uses it: its screen with every part (019).
// A change in progress stored by page 023-4 or earlier has no ticks under Other: they are taken from the entry being
// changed (orig), before fillDraft would read them as unticked (024-2; Agent AA, W1).
function ticksFromOrig(v) {
  var o = v.dr && v.dr.other;
  if (!o || typeof o !== 'object' || !isObj(v.orig)) return;
  // 031: tick by tick, so a change kept by 030-5 (no Poop) takes Poop from the entry, which 030-5 could not change.
  OTHER_TICKS.forEach(function (t) { if (typeof o[t.key] !== 'boolean') o[t.key] = v.orig[t.column] === 'Yes'; });
}
function normFix(v) {
  var scr = fixScreenOf(v);
  if (scr === 'Intraday') { ticksFromOrig(v); customPickBack(v); }          // 029-2
  var d = scr === 'Intraday' ? fillDraft(v.dr, v.orig) : fillOther(v.sdr !== undefined ? v.sdr : v.dr, emptyOf(scr));     // 030: orig
  var o = { id: v.id, base: v.base, test: !!v.test, orig: v.orig, screen: scr, dr: d, opened: v.opened === undefined ? null : v.opened };
  if (isNum(v.xr0)) o.xr0 = v.xr0;                                       // its exercises' first start (042, G042-10)
  if (isNum(v.xr1) && hmOk(v.xr1t)) { o.xr1 = v.xr1; o.xr1t = v.xr1t; o.xr1e = v.xr1e === true; }     // and latest start or end (042-2)
  return o;
}

// The page's own storage steps start at once, as on 015-3 (016-2; Agent P, W1): the
// phone's storage runs steps that touch the same things one after another, in the
// order they were started, and each step's results are taken in (afterGuarded) before
// the next one reads. state.gen counts, for each of the five, how often a stored value
// was taken in (take), so a step worked out before that is not written over it.
function queued(fn) {
  try { return Promise.resolve(fn()); } catch (e) { return Promise.reject(e); }
}

// One storage step: first reads the five (except any that could not be read at
// opening, which are never touched), then decide(stores, got, missed) queues the
// writes and returns { wrote: { key: value written, or undefined for one deleted },
// refused }. Resolves with that, got and missed, once everything in the step is
// written. A read that fails here does not stop the step: that item is listed in
// missed and cannot be compared, so it is not written (016-2), and a Save or Undo
// that needs it writes nothing (a failure seen only in tests so far).
function guarded(stores, decide, mode, extras) {
  // A step that writes entries makes today's list read them again (018): before it starts and once it is over.
  var touchesEntries = (mode || 'readwrite') === 'readwrite' && stores.indexOf('entries') >= 0;
  if (touchesEntries) listGen++;
  var over = function () { if (touchesEntries) listGen++; };
  return DL.db().then(function (d) {
    return new Promise(function (resolve, reject) {
      var t = d.transaction(stores, mode || 'readwrite');
      var s = {};
      stores.forEach(function (n) { s[n] = t.objectStore(n); });
      var keys = GUARDED.filter(function (k) { return !state.unread[k]; });
      // Further reads in the same step (019: every version of the entry being changed).
      var ex = extras || [], extra = {};
      var got = {}, missed = {}, left = keys.length + ex.length, res = null, failed = null, started = false;
      var go = function () {
        if (started) return;
        started = true;
        try { res = decide(s, got, missed, extra) || {}; res.got = got; res.missed = missed; if (!res.wrote) res.wrote = {}; }
        catch (err) { failed = err; try { t.abort(); } catch (e) { /* already done */ } }
      };
      var one = function () { if (--left === 0) go(); };
      keys.forEach(function (k) {
        try {
          var q = s.kv.get(k);
          q.onsuccess = function () { try { got[k] = q.result; } catch (e) { missed[k] = true; } one(); };
          q.onerror = function (e) { missed[k] = true; try { e.preventDefault(); e.stopPropagation(); } catch (x) { /* ignore */ } one(); };
        } catch (e) { missed[k] = true; left--; }
      });
      ex.forEach(function (x) {
        try {
          var q = x.key !== undefined ? s[x.store].get(x.key) : s[x.store].getAll(x.range);
          q.onsuccess = function () { extra[x.name] = q.result; one(); };
          q.onerror = function (e) { extra.failed = true; try { e.preventDefault(); e.stopPropagation(); } catch (y) { /* ignore */ } one(); };
        } catch (e) { extra.failed = true; left--; }
      });
      if (left === 0) go();
      // A step whose reads never all answered is treated as not readable (Agent P, note 8).
      t.oncomplete = function () { over(); resolve(res || { refused: true, unreadable: true, got: got, missed: missed, wrote: {} }); };
      t.onerror = function () { over(); reject(failed || t.error || new Error('storage error')); };
      t.onabort = function () { over(); reject(failed || t.error || new Error('storage aborted')); };
    });
  });
}
// The comparison for one item: true when it may be written, that is, unchanged since
// this page last saw it, or not read at opening (never written, 015). One whose read
// failed just now cannot be compared, so it is not written (016-2; Agent P, W2).
function unchanged(k, got, missed) {
  if (state.unread[k]) return true;
  if (missed[k]) return false;
  return sameAsKnown(k, got[k]);
}
function notReadable(keys, missed) { return keys.some(function (k) { return !state.unread[k] && missed[k]; }); }

// After a storage step: what was written is now what this page knows; anything
// else that another copy changed is taken (how: 'typed', 'save-walk', 'save-screen',
// 'undo' or 'other', for the red line). Another open copy is told when something really changed.
// Returns the keys taken.
function afterGuarded(res, how) {
  if (res.unreadable) return [];          // nothing was compared or written (016-2)
  var wrote = res.wrote || {}, got = res.got || {};
  var changed = false, taken = [];
  Object.keys(wrote).forEach(function (k) {
    if (fp(k, wrote[k]) !== fp(k, got[k])) changed = true;
    state.known[k] = fp(k, wrote[k]);
  });
  Object.keys(got).forEach(function (k) {
    if (Object.prototype.hasOwnProperty.call(wrote, k)) return;
    if (!sameAsKnown(k, got[k])) taken.push(k);
  });
  if (changed) tellKept();
  if (taken.length || res.refused) takeChanged(got, taken, how);
  return taken;
}

// Takes the stored values of keys, then brings the screen and the red line up to
// date (how 'none': the caller shows the line itself).
function takeChanged(got, keys, how) {
  keys.forEach(function (k) { take(k, got[k]); });
  // The time pad stays open unless what it was for was taken (016-2; Agent P, note 3).
  var t = state.tpadFor;
  if (t && keys.some(function (k) { return k === draftKey(t.screen) || (t.end && k === 'running'); })) closeTpad();
  tidyEnds();
  render();
  refreshDone();
  if (how !== 'none') showOtherLine(how);
}
// The red line about another open copy, followed by the one about anything not read (015).
// A line saying what to do (not saved, not undone, enter it again) is not replaced by the
// general one while it shows (016-2; Agent P, W3).
var specificShown = '';
function showOtherLine(how) {
  var e = el('error');
  if (how === 'other' && specificShown && !e.hidden && e.textContent === specificShown) return;
  var u = unreadText();
  showError(otherText(how) + (u ? ' ' + u : ''));
  specificShown = how === 'other' ? '' : e.textContent;
  unreadShown = '';
}

var OTHER_OPEN = 'The day log is also open somewhere else on this phone, for example in a Chrome tab, ';
var CLOSE_OTHER = 'To avoid this, close the other one and use only the home-screen icon.';
var LATEST_SAVE = 'This page now shows the latest; check it. If what you entered is still on the screen, tap Save again; if any of it is missing, enter it again first. ';
function otherText(how) {
  if (how === 'save-walk') return 'Not saved. ' + OTHER_OPEN + 'and a walk or workout was started or ended there. ' + LATEST_SAVE + CLOSE_OTHER;
  if (how === 'save-screen') return 'Not saved. ' + OTHER_OPEN + 'and this screen was saved or changed there. ' + LATEST_SAVE + CLOSE_OTHER;
  if (how === 'undo') {
    return 'Not undone. ' + OTHER_OPEN + 'and something was saved or undone there. ' +
           'This page now shows the latest; check the green bar, and tap Undo again if it still needs undoing. ' + CLOSE_OTHER;
  }
  if (how === 'typed') {
    return OTHER_OPEN + 'and something was changed there. This page now shows the latest; if something you just entered here is missing, enter it again. ' + CLOSE_OTHER;
  }
  return OTHER_OPEN + 'and something was changed there. This page now shows the latest. ' + CLOSE_OTHER;
}
// A comparison read that failed just now: nothing was written (016-2; Agent P, W2).
var NOT_READ_SAVE = 'Not saved: this phone could not read its own storage just now, so nothing was saved, and the entry is back on the screen. ' +
                    'Tap Save again; if this keeps happening, close the page and open it again, and tell Claude.';
var NOT_READ_UNDO = 'Not undone: this phone could not read its own storage just now, so nothing was changed. ' +
                    'Tap Undo again; if this keeps happening, close the page and open it again, and tell Claude.';

// Puts a value read from storage in use (at opening, and when another open copy
// changed it). A damaged value (a kind the page never writes) is treated like one
// that could not be read (015): not used, never written over (Agent N, note 7).
// Returns false for a damaged one.
function take(k, v) {
  if (v !== undefined && !kindOk(k, v)) {
    state.unread[k] = true;
    delete state.known[k];
    state.gen[k] = (state.gen[k] || 0) + 1;
    if (k === 'running') state.running = null;
    else if (k === 'lastSaved') state.lastSaved = null;
    else if (k === KEY_FIX) state.fix = null;
    else if (k === KEY_WK) state.wkd = null;
    else setDraftOf(k === 'draft' ? 'Intraday' : k.slice(6), emptyOf(k === 'draft' ? 'Intraday' : k.slice(6)));
    return false;
  }
  state.known[k] = fp(k, v);              // before fillDraft changes v
  state.gen[k] = (state.gen[k] || 0) + 1;
  state.storedEdits[k] = state.edits[k] || 0;     // what he had on that screen is replaced by what is stored
  if (k === 'running') state.running = v || null;
  else if (k === 'lastSaved') state.lastSaved = v || null;
  else if (k === 'draft') { state.draft = v ? fillDraft(v) : emptyDraft(); settleUsualPicks(state.draft); }
  else if (k === 'draft-Morning') state.mdraft = fillOther(v, emptyMorning());
  else if (k === 'draft-Evening') state.edraft = fillOther(v, emptyEvening());
  else if (k === KEY_FIX) { state.fix = v ? normFix(v) : null; state.fixConfirm = null; }
  else if (k === KEY_WK) { state.wkd = v ? normWk(v) : null; if (state.wk) state.wk.rev = wkRev(); }
  return true;
}

function isObj(o) { return !!o && typeof o === 'object' && !Array.isArray(o); }
function isDay(s) { return typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s); }
function isHM(s) { return typeof s === 'string' && /^\d{2}:\d{2}$/.test(s); }
function isNum(n) { return typeof n === 'number' && isFinite(n); }
function optStr(s) { return s === undefined || s === null || typeof s === 'string'; }
function optBool(b) { return b === undefined || b === null || typeof b === 'boolean'; }
function noneOr(v, ok) { return v === undefined || v === null || ok(v); }
function scoresOk(o, keys) {
  return isObj(o) && keys.every(function (k) { return noneOr(o[k], function (n) { return SCORE_VALUES.indexOf(n) >= 0; }); });
}
function timesOk(o, keys) { return isObj(o) && keys.every(function (k) { return noneOr(o[k], isHM); }); }
function fixedOk(f) { return noneOr(f, function (x) { return isObj(x) && isDay(x.date) && isHM(x.time) && noneOr(x.at, isNum); }); }
function endAnsOk(a) {
  return noneOr(a, function (x) { return isObj(x) && optBool(x.unknown) && noneOr(x.time, isHM) && optStr(x.forId); });
}
// A new end typed for an ended walk or workout being changed (021, R95).
function newEndOk(x) { return isObj(x) && (x.unknown === true || (isHM(x.time) && isNum(x.at) && noneOr(x.date, isDay) && noneOr(x.from, isNum))); }
// The moves of the workout running (028): what the page writes, and nothing else.
function numOk(x) { return x === undefined || (typeof x === 'string' && x.length <= MOVE_NUM_MAX + 5); }
function bandOk(x) { return x === undefined || (typeof x === 'string' && x.length <= BAND_MAX + 20); }
function moveOk(m) {
  return isObj(m) && moveKind(m.k) !== null && typeof m.name === 'string' && m.name.length <= MOVE_NAME_MAX + 20 &&
         MOVE_FIELDS.every(function (f) { return numOk(m[f]); }) && optBool(m.each) && optBool(m.bike) && bandOk(m.band) && noneOr(m.t, hmOk) &&
         noneOr(m.e, hmOk) && optBool(m.s) && (m.sd === undefined || (isNum(m.sd) && m.sd >= 0 && m.sd <= SETBOX_MAX && Math.floor(m.sd) === m.sd)) &&
         (m.st === undefined || (Array.isArray(m.st) && m.st.length <= SETBOX_MAX && m.st.every(hmOk)));     // 038
}
function editOk(e) {
  return isObj(e) && isNum(e.i) && (e.k === null || e.k === undefined || moveKind(e.k) !== null) && optStr(e.name) &&
         MOVE_FIELDS.every(function (f) { return optStr(e[f]) && (typeof e[f] !== 'string' || e[f].length <= 40); }) && optBool(e.each) && optBool(e.bike) &&
         optStr(e.band) && (typeof e.band !== 'string' || e.band.length <= 40);
}
function wkOk(v) {
  return isObj(v) && typeof v.id === 'string' && Array.isArray(v.moves) && v.moves.length <= MOVES_MAX &&
         v.moves.every(moveOk) && noneOr(v.edit, editOk);
}
function runningOk(r) {
  return isObj(r) && typeof r.id === 'string' && isNum(r.version) && typeof r.kind === 'string' && isObj(r.fields) &&
         isNum(r.startAt) && isDay(r.startDate) && isHM(r.startTime);
}
// The kinds of value the page writes (and pages since 003 wrote); anything else is damaged.
// Parts already put right when read are not checked: Food, Other and Liquids (fillDraft),
// and Shake and Medicine picks (settleUsualPicks, since 013: an odd pick shows as Something else).
function kindOk(k, v) {
  if (k === 'running') return runningOk(v);
  if (k === KEY_WK) return v === null || (isObj(v) && typeof v.id === 'string');      // the rest is put right when read (028-3; Agent AE, W2)
  if (k === 'lastSaved') {
    return isObj(v) && isDay(v.date) && isHM(v.time) && typeof v.summary === 'string' && noneOr(v.until, isNum) && noneOr(v.fixUntil, isNum) &&
           noneOr(v.savedDate, isDay) && noneOr(v.savedTime, isHM) && optStr(v.id) && optBool(v.undone) &&
           noneOr(v.ended, function (e) { return isObj(e) && isNum(e.version) && runningOk(e.before) && noneOr(e.moves, function (ms) { return Array.isArray(ms) && ms.every(moveOk); }) &&
                                                     noneOr(e.breaks, breaksOk) && noneOr(e.pausedAt, msOk) && noneOr(e.pausedI, isNum) &&
                                                     noneOr(e.xs, xsOk); });     // 041
  }
  if (k === 'draft') {
    return isObj(v) && scoresOk(v.scores, SCORE_ROWS) && fixedOk(v.fixed) && optStr(v.comments) && optStr(v.why) &&
           optBool(v.notable) && optBool(v.personal) && optStr(v.liqWhat) &&
           noneOr(v.workout, function (w) { return isObj(w) && optStr(w.kind); }) && optBool(v.endTick) && endAnsOk(v.endAns) &&
           noneOr(v.newEnd, newEndOk);
  }
  if (k === 'draft-Morning') {
    return isObj(v) && timesOk(v.times, MORNING_TIMES) && scoresOk(v.scores, MORNING_SCORES.map(function (s) { return s.key; })) &&
           fixedOk(v.fixed) && optStr(v.phone) && optStr(v.words);
  }
  if (k === 'draft-Evening') {
    return isObj(v) && timesOk(v.times, EVENING_TIMES) && scoresOk(v.scores, EVENING_SCORES.map(function (s) { return s.key; })) &&
           fixedOk(v.fixed) && optBool(v.notable) && optStr(v.why) && endAnsOk(v.endAns);
  }
  if (k === KEY_FIX) {
    if (v === null) return true;
    if (!(isObj(v) && typeof v.id === 'string' && isNum(v.base) && v.base >= 1 && isObj(v.orig) && optBool(v.test))) return false;
    if (v.screen !== undefined && v.screen !== 'Intraday' && v.screen !== 'Morning' && v.screen !== 'Evening') return false;
    var scr = fixScreenOf(v);
    if (scr === 'Intraday') return kindOk('draft', v.dr) && isObj(v.dr.fixed);
    var d = v.sdr !== undefined ? v.sdr : v.dr;          // as kept (dr null, sdr) or as used
    return (v.sdr === undefined || v.dr === null) && kindOk('draft-' + scr, d) && isObj(d.fixed);
  }
  return true;
}

// Reads the five again and takes any that another open copy changed: when the
// page comes back to the front, and when another copy says it wrote. A change of
// this page's own still waiting to be written goes first, compared as always.
function catchUp() {
  if (!state.loaded || state.noStorage) return Promise.resolve();
  return catchUpUsuals().then(catchUpRoutines).then(catchUpExercises).then(catchUpXRoutines).then(catchUpKept);     // routines too (034-2, AK F1); exercises (040)
}
// Another open copy may have changed the usual ones (025): taken before the half-filled screens, so a pick renamed
// there is found under its new name.
function catchUpUsuals() {
  if (state.usualsFrom === 'not read' || state.usualsFrom === 'unreadable' || muBusy) return Promise.resolve();
  return DL.get('kv', 'usuals').then(function (v) {
    if (muBusy || stable(v) === state.usualsKnown) return;
    loadUsuals({ ok: true, value: v });
    afterUsualsChanged(true);
  }, function () { /* read again next time */ });
}
function catchUpKept() {
  if (draftTimer) return storeDraft(true);
  return queued(function () {
    if (!GUARDED.some(function (k) { return !state.unread[k]; })) return null;
    return guarded(['kv'], function () { return { wrote: {} }; }, 'readonly')
      .then(function (res) { afterGuarded(res, 'other'); });
  }).catch(function () { /* read again next time */ });
}

var keptChannel = null;
function tellKept() { try { if (keptChannel) keptChannel.postMessage('kept'); } catch (e) { /* not available */ } }

// ------------------------------------------------------------------ a walk or workout still running

// The workout running now, if any (increment 005): { id, version, test, kind,
// fields (its current version's fields), startAt, startDate, startTime }.
function endLabel() { return state.running && state.running.kind === 'Walk' ? 'End walk' : 'End workout'; }
function clone(o) { return JSON.parse(JSON.stringify(o)); }
function whenOf(date, time, sameAsDate) {
  return (sameAsDate && date !== sameAsDate ? weekday(date) + ' ' + usDate(date) + ' ' : '') + ampm(time);
}
// Begun on a day that is now over: from 05:00 on the calendar day after it
// started (R75, R80). A walk begun between midnight and 05:00 is not asked
// about at 05:00 the same morning, so never mid-walk (Agent Q, F4).
function isStale() {
  var r = state.running;
  if (!r) return false;
  var s = new Date(r.startAt);
  var t = new Date(s.getFullYear(), s.getMonth(), s.getDate() + 1, DAY_STARTS_AT, 0, 0, 0);
  return Date.now() >= t.getTime();
}
// Where the End box shows: the Evening screen while anything runs (R69); Intraday
// once the day it began on is over (R80).
function endBoxOn(screen) {
  if (!state.running) return false;
  if (fixOn(screen)) return false;      // not while an entry is being changed on that screen (019; Evening from 021, G021-3)
  return screen === 'Evening' || (screen === 'Intraday' && isStale());
}
function endAnswered(dr) {
  var r = state.running;
  return !!(r && dr.endAns && dr.endAns.forId === r.id && (dr.endAns.unknown || dr.endAns.time));
}
// Answers and ticks about a workout that is no longer running are dropped,
// and a screen left empty by that forgets the time fixed by the tap (Agent Q,
// F1). A workout picked on the screen is dropped while another is running,
// which can only happen after Undo brings one back (F2).
function tidyEnds() {
  // While the walk or workout running could not be read, answers about its end are
  // kept as they are (015-2; Agent N, finding 1).
  if (state.unread.running) return;
  var r = state.running, stale = isStale();
  var e = state.edraft, d = state.draft;
  if (e && e.endAns && (!r || e.endAns.forId !== r.id)) { e.endAns = null; settleOf('Evening', e); }
  if (d) {
    var was = hasAnythingOf('Intraday', d);
    if (d.endAns && (!r || d.endAns.forId !== r.id || !stale)) d.endAns = null;
    if (d.endTick && !r) d.endTick = false;
    if (d.workout && r) d.workout = null;
    if (was) settleOf('Intraday', d);
  }
  // 028: moves kept for a workout that is no longer running go (it was ended or undone, here or in another copy).
  if (!state.unread[KEY_WK] && state.wkd && (!r || state.wkd.id !== r.id)) state.wkd = null;
  if (state.wk && (!r || r.kind === 'Walk' || state.unread[KEY_WK])) state.wk = null;
}

// ------------------------------------------------------------------ what a Save sends

function baseFields(dr, screen) {
  var f = {};
  f['Log day'] = logDayOf(dr.fixed.date, dr.fixed.time);
  f['Time'] = dr.fixed.time;
  f['Screen'] = screen;
  return f;
}
function tailFields(f, dr, savedAt) {
  f['Calendar date'] = dr.fixed.date;
  f['UTC offset'] = offsetStr(dr.fixed.at ? new Date(dr.fixed.at) : momentOf(dr.fixed.date, dr.fixed.time));
  f['Saved at'] = stampOf(savedAt);
  return f;
}

function fieldsFor(dr, savedAt) {
  var f = baseFields(dr, 'Intraday');
  SCORE_ROWS.forEach(function (k) { if (dr.scores[k] !== null) f[k] = dr.scores[k]; });
  if (hasText(dr.comments)) f['Comments'] = dr.comments;
  if (dr.notable) {
    f['Notable'] = 'Yes';
    if (hasText(dr.why)) f['Notable why'] = dr.why;
  }
  if (dr.personal) f['Personal'] = 'Yes';
  ['Shake', 'Medicine'].forEach(function (kind) {
    var pick = dr[kind];
    if (!pick || pick.pick === null) return;      // none picked yet (025, D173): Save stops before this
    if (kind === 'Medicine') { medFields(f, medPart(pick)); return; }          // 030
    var usual = USUALS[kind].filter(function (u) { return u.name === pick.pick; })[0];
    if (usual) {
      f[kind] = usual.name;
      var cx = cxResult(kind, pick);              // changed for this entry only (026, G026-7)
      if (cx && cx.contents !== undefined) {
        f[kind] = CUSTOM[kind];                   // 029 (R114, G029-1)
        f[kind + ' from'] = usual.name;           // D216
        f[kind + ' contents'] = cx.contents;
        f[kind + ' changed'] = cx.changed;
      } else {
        f[kind + ' contents'] = usual.contents;
      }
    } else {
      f[kind] = SOMETHING_ELSE;
      if (hasText(pick.what)) f[kind + ' contents'] = pick.what;
    }
  });
  if (dr.workout && dr.workout.kind) f['Workout'] = dr.workout.kind;
  if (dr.liquids) {
    LIQUIDS.forEach(function (l) { if (dr.liquids[l.key]) f[l.column] = 'Yes'; });
    if (dr.liquids.other && hasText(dr.liquids.what)) f['Other liquid, what'] = dr.liquids.what;
  }
  if (dr.food.on) {
    f['Food or snack'] = 'Yes';
    if (hasText(dr.food.text)) f['Food or snack, what'] = dr.food.text;
  }
  OTHER_TICKS.forEach(function (t) { if (dr.other[t.key] === true) f[t.column] = 'Yes'; });     // 024 (R100)
  if (dr.other.on && hasText(dr.other.text)) f['Other'] = dr.other.text;
  return tailFields(f, dr, savedAt);
}

// Medicine (030): one set as before; several as "Set A + Set B", their contents in order; with Something else, its words
// after them; changed with Change this time, Custom medicine from "Set A + Set B" (G030-3). A recorded one no longer in use
// (fixExtra) is saved as Something else, as on 029-3; untouched on the yellow screen it is kept as recorded (fixFields).
function medFields(f, p) {
  var sets = medSets(p);
  if (!sets.length) {
    f['Medicine'] = SOMETHING_ELSE;
    if (hasText(p.what)) f['Medicine contents'] = p.what;
    return;
  }
  var label = medFromLabel(p), words = p.se && hasText(p.what) ? p.what : '';
  var cx = cxResult('Medicine', p);
  if (cx && cx.contents !== undefined) {
    f['Medicine'] = CUSTOM.Medicine;
    f['Medicine from'] = label;
    f['Medicine contents'] = cx.contents + (words ? ', ' + words : '');
    f['Medicine changed'] = cx.changed;
    return;
  }
  f['Medicine'] = label;
  if (sets.length === 1 && !words) { f['Medicine contents'] = sets[0].contents; return; }
  var cs = sets.map(function (u) { return u.contents; }).filter(function (s) { return s !== ''; });
  if (words) cs.push(words);
  if (cs.length) f['Medicine contents'] = cs.join(', ');
}

function fieldsMorning(dr, savedAt) {
  var f = baseFields(dr, 'Morning');
  MORNING_TIMES.forEach(function (k) { if (dr.times[k]) f[k] = dr.times[k]; });
  MORNING_SCORES.forEach(function (s) { if (dr.scores[s.key] !== null) f[s.key] = dr.scores[s.key]; });
  if (dr.phone) f['Phone before bed'] = dr.phone;
  if (hasText(dr.words)) f['Sleep in own words'] = dr.words;
  return tailFields(f, dr, savedAt);
}

function fieldsEvening(dr, savedAt) {
  var f = baseFields(dr, 'Evening');
  EVENING_SCORES.forEach(function (s) { if (dr.scores[s.key] !== null) f[s.key] = dr.scores[s.key]; });
  EVENING_TIMES.forEach(function (k) { if (dr.times[k]) f[k] = dr.times[k]; });
  if (dr.notable) {
    f['Day notable'] = 'Yes';
    if (hasText(dr.why)) f['Day notable why'] = dr.why;
  }
  return tailFields(f, dr, savedAt);
}

function fieldsOf(screen, dr, savedAt) {
  if (screen === 'Morning') return fieldsMorning(dr, savedAt);
  if (screen === 'Evening') return fieldsEvening(dr, savedAt);
  return fieldsFor(dr, savedAt);
}

function stampOf(d) { return dateStr(d) + ' ' + timeStr(d) + ':' + p2(d.getSeconds()) + ' ' + offsetStr(d); }

function newId() {
  var b = new Uint8Array(16);
  crypto.getRandomValues(b);
  var s = btoa(String.fromCharCode.apply(null, b)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  return 'e' + s;
}

var seqCounter = 0;
function nextSeq() { seqCounter = (seqCounter + 1) % 1000; return Date.now() * 1000 + seqCounter; }

// The green bar and its Undo last until the next Save, and at most until the
// day he saved in has ended (05:00), so Undo is only for a Save just made (S3, R76).
// When a green bar goes. The "Changes saved" bar (019-2) keeps its own in fixUntil; its until is
// already past, so an earlier page put back by the way back shows no bar and no Undo (Agent W, F1).
function barUntil(b) { return b ? (b.fix ? b.fixUntil : b.until) : 0; }
function barGone(b) { var u = barUntil(b); return !!u && Date.now() >= u; }
function nextDayStart(d) {
  var t = new Date(d.getFullYear(), d.getMonth(), d.getDate(), DAY_STARTS_AT, 0, 0, 0);
  if (t.getTime() <= d.getTime()) t = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1, DAY_STARTS_AT, 0, 0, 0);
  return t;
}

function signed(n) { return n > 0 ? '+' + n : (n < 0 ? '−' + Math.abs(n) : '0'); }

function scoreBits(f, rows, bits) {
  var scored = rows.filter(function (r) { return typeof f[r.key] === 'number'; });
  scored.forEach(function (r) { bits.push(r.name + ' ' + signed(f[r.key])); });
  if (scored.length) rows.forEach(function (r) { if (scored.indexOf(r) < 0) bits.push(r.name + ' not scored'); });
}

function summary(f) {
  var bits = [];
  if (f['Screen'] === 'Morning') {
    MORNING_TIMES.forEach(function (k) { if (f[k] !== undefined) bits.push(k + ' ' + ampm(f[k])); });
    scoreBits(f, MORNING_SCORES.map(function (s) { return { key: s.key, name: s.key }; }), bits);
    if (f['Phone before bed'] !== undefined) bits.push('phone before bed ' + f['Phone before bed']);
    if (f['Sleep in own words'] !== undefined) bits.push('sleep words');
    return 'Morning: ' + bits.join(', ');
  }
  if (f['Screen'] === 'Evening') {
    scoreBits(f, EVENING_SCORES.map(function (s) { return { key: s.key, name: s.label }; }), bits);
    EVENING_TIMES.forEach(function (k) { if (f[k] !== undefined) bits.push(k + ' ' + ampm(f[k])); });
    if (f['Day notable'] === 'Yes') bits.push('day notable');
    return 'Evening: ' + bits.join(', ');
  }
  if (f['Shake'] !== undefined) bits.push('Shake · ' + (recCustom(f, 'Shake') ? CUSTOM.Shake : f['Shake']));             // 029 (G029-4)
  if (f['Workout'] !== undefined && f['Workout ended'] === undefined) bits.push(f['Workout'] === MADE_UP ? 'Workout started (made up as I go)' : f['Workout'] + ' started');
  if (f['Medicine'] !== undefined) bits.push('Medicine · ' + (recCustom(f, 'Medicine') ? CUSTOM.Medicine : f['Medicine']));     // 029
  var liq = LIQUIDS.filter(function (l) { return f[l.column] === 'Yes'; }).map(function (l) { return l.name; });
  // "Coffee, Water and Something else", so Food and Other after it do not read as drinks (Agent C, W1).
  if (liq.length) bits.push('Liquids · ' + (liq.length === 1 ? liq[0] : liq.slice(0, -1).join(', ') + ' and ' + liq[liq.length - 1]));
  if (f['Food or snack'] === 'Yes') bits.push('Food');
  var oName = otherName(f);
  if (oName) bits.push(oName);
  var scored = SCORE_ROWS.filter(function (k) { return typeof f[k] === 'number'; });
  scored.forEach(function (k) { bits.push(k + ' ' + signed(f[k])); });
  if (scored.length) SCORE_ROWS.forEach(function (k) { if (scored.indexOf(k) < 0) bits.push(k + ' not scored'); });
  if (f['Comments'] !== undefined) bits.push('comment');
  if (f['Notable'] === 'Yes') bits.push('notable');
  if (f['Personal'] === 'Yes') bits.push('personal');
  return bits.join(', ');
}

// "usuals" in the copy for the app says where the usual ones in use came from
// (012): "phone" shows the phone holds them in its own storage (D98).
function payloadFor(entry) {
  var pl = { kind: 'log', test: entry.test, id: entry.id, version: entry.version, state: entry.state,
             fields: entry.fields, app: { page: PAGE_VERSION, screen: (entry.fields && entry.fields['Screen']) || 'Intraday',
                                          usuals: state.usualsFrom || 'not read', fields: entry.fields } };
  addMoves(pl, entry.moves);        // 028 (G028-8)
  if (Array.isArray(entry.leftOut) && entry.leftOut.length) pl.app.leftOut = entry.leftOut.slice(0, MOVES_MAX);     // 038
  if (Array.isArray(entry.xrows) && entry.xrows.length) pl.app.exerciseRows = entry.xrows.map(function (x) { return x.rid; });     // 041
  if (Array.isArray(entry.breaks) && entry.breaks.length) {     // 033 (G033-6)
    pl.app.breaks = entry.breaks.map(breakData);
    if (JSON.stringify(pl.app).length > 40000) delete pl.app.breaks;
  }
  return pl;
}

// The screen is cleared at once when Save is tapped, so anything typed next
// belongs to the next entry. If writing to the phone fails, the entry is put
// back on the screen (when the screen is still empty) with a message.
// One Save can write two rows: anything on the screen is a new entry, and
// ending a workout is a new version of the workout's own row (R67, R69).
var lastSaveTap = 0;
function save() {
  var screen = state.screen;
  if (state.reading) return;                        // the opening read is not finished (013; a few milliseconds)
  if (fixOn(screen)) { saveFix(); return; }      // 019; Morning and Evening from 021
  if (padShowing('tpad') && el('tpadinput').value.trim() !== '') {
    el('tpadmsg').textContent = 'Tap AM or PM to set this time first, or Cancel.';
    el('tpadmsg').className = 'padmsg bad';
    try { el('tpad').scrollIntoView({ block: 'center' }); } catch (x) { /* ignore */ }
    return;
  }
  if (padShowing('pad') && el('padinput').value.trim() !== '') {
    el('padmsg').textContent = 'Tap AM or PM to change the time first, or Cancel.';
    el('padmsg').className = 'padmsg bad';
    try { el('pad').scrollIntoView({ block: 'center' }); } catch (x) { /* ignore */ }
    return;
  }
  tidyEnds();
  var dr = cur();
  var run = state.running;
  if (screen === 'Intraday' && dr.workout && !dr.workout.kind) {
    showNote('Pick ' + pickNames() + ', or tap Workout again to take it off.');                    // 041 (D332); 041-3 (AR W4)
    return;
  }
  if (screen === 'Intraday' && !fixOn('Intraday') && dr.workout && dr.workout.rt) {                 // a routine (035)
    var pr = routineById(dr.workout.rt);
    if (!pr) {
      showNote(state.rt && state.rt.ok ? 'That routine is not in My usual ones any more. Pick ' + pickNames() + ', or tap Workout again to take it off.'
                                       : 'Your routines could not be read on this phone just now, so a routine can’t be started. Pick ' + pickNames() + '; if this stays, tell Claude.');
      return;
    }
    dr.workout.kind = pr.name;                                                                    // its name now (G035-1)
  }
  if (screen === 'Intraday' && !fixOn('Intraday') && dr.workout && dr.workout.xr) {                 // a routine from the list (042)
    var xrLock = xroutinesLocked() || exercisesLocked();
    if (xrLock) { showNote(xrLock + ' To save the rest now, pick ' + pickNames() + ' instead, or tap Workout again to take it off.'); return; }     // 042-2 (AS W3)
    var xrp = xrById(dr.workout.xr);
    if (!xrp || !xrPlan(xrp).length) {
      showNote(!xrp ? 'That routine is not in My usual ones any more. Pick ' + pickNames() + ', or tap Workout again to take it off.'
                    : 'None of the exercises of ' + xrp.name + ' is on your list any more. Change it in My usual ones, or pick another.');
      return;
    }
    dr.workout.kind = xrp.name;                                                                   // its name now, as G035-1
  }
  if (screen === 'Intraday' && dr.liquids && !liquidsPicked(dr)) {
    showNote('Pick Coffee, Water or Something else, or tap Liquids again to take it off.');
    return;
  }
  if (screen === 'Intraday' && unpickedKind(dr)) { showNote(PICK_NOTE[unpickedKind(dr)]); return; }     // 025, D173
  if (screen === 'Intraday' && cxStop(dr)) { showNote(cxStop(dr)); return; }                             // 026
  // A walk or workout running that could not be read is never written over (015).
  if (screen === 'Intraday' && dr.workout && dr.workout.kind && state.unread.running) {
    showError('This phone could not read whether a walk or workout is already running, so a new one can’t be started just now. ' +
              'Close the page and open it again, or tap Workout to take it off and save the rest.');
    return;
  }
  // An end answered before, for a walk or workout that could not be read now, is kept for it (015-2).
  if (state.unread.running && (dr.endTick || dr.endAns)) {
    showError('This screen holds the end of a walk or workout that this phone could not read, so it can’t be saved until the phone can read it. ' +
              'Close the page and open it again; if this keeps happening, tell Claude.');
    return;
  }
  // The moves of the workout running could not be read (028): said once; a second Save ends it without them, leaving the
  // stored value as it is (015). A walk has no moves, so its end is never stopped by them (028-3; Agent AE, W2).
  if (state.unread[KEY_WK] && state.running && state.running.kind !== 'Walk' && (dr.endTick || endAnswered(dr)) && state.wkUnreadOk !== state.running.id) {
    state.wkUnreadOk = state.running.id;
    showError(WK_UNREAD_END);
    specificShown = el('error').textContent;
    return;
  }
  // How this Save ends the running walk or workout, if it does.
  var endHow = null;
  if (endBoxOn(screen) && endAnswered(dr)) {
    if (dr.endAns.unknown) endHow = { unknown: true };
    else {
      var em = endMoment(run, dr.endAns.time, new Date());
      if (!em.ok) { showError(em.msg); return; }
      endHow = { time: em.time, at: em.at, date: em.date };
    }
  } else if (screen === 'Intraday' && dr.endTick && run) {
    endHow = { atTop: true };
  }
  // A walk being changed on Intraday is not ended meanwhile (019-2; Agent W, W2).
  if (endHow && state.fix && run && state.fix.id === run.id) {
    showError('You are changing this ' + (run.kind === 'Walk' ? 'walk' : 'workout') + ' on Intraday. Tap Save changes or Cancel there first, then end it here.');
    specificShown = el('error').textContent;
    return;
  }
  // A move half-typed on the Workout screen is never dropped by an end made here (028-3; Agent AE, W1).
  if (endHow && run && run.kind !== 'Walk' && wkOf(run) && editPending(wkOf(run))) {
    showError(wkHalfText(wkOf(run)));
    specificShown = el('error').textContent;
    return;
  }
  var other = contentOf(screen, dr);
  if (!endHow && !other) {
    if (Date.now() - lastSaveTap > 1500) showNothing();     // not after a double tap
    return;
  }
  if (!dr.fixed) touch();
  if (endHow && endHow.atTop) {
    var endAt = dr.fixed.at || momentOf(dr.fixed.date, dr.fixed.time).getTime();
    if (endAt < run.startAt) {
      showError('The end, ' + whenOf(dr.fixed.date, dr.fixed.time, run.startDate) + ', is before the ' +
                (run.kind === 'Walk' ? 'walk' : 'workout') + ' started (' + ampm(run.startTime) + '). Change the time with Edit.');
      return;
    }
  }
  if (endHow && run && myEx(run)) {                                                         // 041
    var xbad = xBad(wkOf(run));
    if (xbad) { showError(xbad + ' Open the workout to change it, then save again.'); return; }
  }
  if (endHow && !endHow.unknown && run && myEx(run) && wkOf(run)) {                                // 042-2 (AS W2)
    var xl = xLast(wkOf(run).xs);
    var endAt2 = endHow.atTop ? (dr.fixed.at || momentOf(dr.fixed.date, dr.fixed.time).getTime()) : endHow.at;
    if (xl && Math.floor(endAt2 / 60000) < Math.floor(xl.at / 60000)) {
      showError(xLastWords(xl, endHow.atTop ? 'Change the time with Edit.' : 'Set a later end in the box above.'));
      specificShown = el('error').textContent;
      return;
    }
  }
  lastSaveTap = Date.now();
  var now = new Date();
  var entry = null, out = null, fields = null, endV = null, endOut = null, newRunning = run;
  var bits = [];
  if (other) {
    var id = newId();
    fields = fieldsOf(screen, dr, now);
    entry = { key: id + ':1', id: id, version: 1, state: 'current', test: state.test, fields: fields, seq: nextSeq() };
    out = { key: entry.key, seq: entry.seq, status: 'waiting', payload: payloadFor(entry) };
    bits.push(summary(fields));
    if (screen === 'Intraday' && dr.workout && dr.workout.kind && (!run || endHow)) {
      newRunning = { id: id, version: 1, test: state.test, kind: dr.workout.kind, fields: fields,
                     startAt: dr.fixed.at || momentOf(dr.fixed.date, dr.fixed.time).getTime(),
                     startDate: dr.fixed.date, startTime: dr.fixed.time };
      var npr = dr.workout.rt && !fixOn('Intraday') ? routineById(dr.workout.rt) : null;          // the routine's moves, copied (035)
      if (npr) { newRunning.plan = npr.moves.map(function (m) { return { k: m.k, name: m.name }; }); newRunning.planName = npr.name; newRunning.rt = npr.id; }
      var nxr = dr.workout.xr && !fixOn('Intraday') ? xrById(dr.workout.xr) : null;                  // its exercises, copied (042, G042-4)
      if (nxr) { newRunning.xr = nxr.id; newRunning.xname = nxr.name; newRunning.xplan = xrPlan(nxr); }
    }
  }
  var endMoves = null, endBreaks = null, xEnd = null;     // the moves (028, G028-2), breaks (033) and exercises (041) saved with the end
  if (endHow) {
    var ef = clone(run.fields);
    var wkn = wkOf(run);
    // Ended on Intraday while paused: at the pause, unless a time was set with Edit (033, G033-2).
    var pzEnd = pauseEnd(run, wkn);
    var atPause = !!(endHow.atTop && pzEnd !== null && !dr.edited);
    var topEnd = atPause ? timeStr(new Date(pzEnd)) : dr.fixed.time;
    ef['Workout ended'] = endHow.unknown ? END_NOT_KNOWN : (endHow.atTop ? topEnd : endHow.time);
    if (run.kind !== 'Walk' && wkn && wkn.breaks && wkn.breaks.length) endBreaks = clone(wkn.breaks);      // never on a walk (033-2, AJ F1)
    if (wkn && wkn.moves.length) endMoves = clone(wkn.moves);
    if (endMoves) endCur(endMoves, wkn, endHow.unknown ? null : (endHow.atTop ? topEnd : endHow.time));     // 038
    var endOutN = run.kind !== 'Walk' ? outNames(run, wkn) : [];                                         // 038
    if (endMoves || endBreaks || endOutN.length) ef['Moves'] = withOut(wkText(endMoves || [], endBreaks || []), endOutN);
    ef['Saved at'] = stampOf(now);
    endV = { key: run.id + ':' + (run.version + 1), id: run.id, version: run.version + 1, state: 'current', test: run.test, fields: ef, seq: nextSeq() };
    if (endMoves) endV.moves = endMoves;
    if (endBreaks) endV.breaks = endBreaks;
    if (endOutN.length) endV.leftOut = endOutN;                                                         // 038
    if (myEx(run)) { xEnd = xEndRows(run, wkn, now); if (xEnd.rows.length) endV.xrows = xEnd.rows; }     // 041 (G041-6)
    endOut = { key: endV.key, seq: endV.seq, status: 'waiting', payload: payloadFor(endV) };
    var rk = runName(run.kind), mv = (endMoves ? ', ' + movesCount(endMoves.length) : (planLeft(run, wkn).length ? ', no moves' : '')) + leftWords(planLeft(run, wkn).length, endOutN.length);     // 035, 035-2, 038
    if (xEnd) mv = ', ' + xCount(xEnd.rows.length);                                                   // 041
    if (endHow.atTop) {
      bits.push(rk + ' ended (' + whenOf(run.startDate, run.startTime, dr.fixed.date) + ' to ' + ampm(topEnd) + ')' + mv);
    } else if (endHow.unknown) {
      bits.push(rk + ' from ' + whenOf(run.startDate, run.startTime, dateStr(now)) + ' ended, end time not known' + mv);
    } else {
      bits.push(rk + ' ended (' + whenOf(run.startDate, run.startTime, dateStr(now)) + ' to ' +
                whenOf(endHow.date, endHow.time, run.startDate) + ')' + mv);
    }
    newRunning = null;
  }
  var bar = { id: entry ? entry.id : null, date: dr.fixed.date, time: dr.fixed.time, summary: bits.join('; '), undone: false, test: state.test,
              screen: screen, savedDate: dateStr(now), savedTime: timeStr(now), until: nextDayStart(now).getTime(),
              started: !!(entry && newRunning && newRunning.id === entry.id),
              ended: endHow ? { id: run.id, version: endV.version, before: run } : null };
  if (endMoves) bar.ended.moves = endMoves;
  if (endBreaks) bar.ended.breaks = endBreaks;                                                               // 033 (G033-4)
  if (endHow && run.kind !== 'Walk' && wkn && msOk(wkn.pausedAt)) { bar.ended.pausedAt = wkn.pausedAt; bar.ended.pausedI = wkn.pausedI; }
  if (endHow && run.kind !== 'Walk' && wkn && Array.isArray(wkn.out) && wkn.out.length) bar.ended.out = clone(wkn.out);     // 038
  if (endHow && run.kind !== 'Walk' && wkCur(wkn)) bar.ended.cur = wkn.cur;                                                  // 038-2 (AO F1)
  if (xEnd && (xEnd.rows.length || xEnd.xs.length)) bar.ended.xs = xEnd.xs;     // 042-2: also with none started, so numbers typed come back (AS F1)
  if (xEnd && wkn && Array.isArray(wkn.xadd) && wkn.xadd.length) bar.ended.xadd = clone(wkn.xadd);     // and the ones added for today (042-2, AS F1)                                                                       // 041 (G041-7)
  if (draftTimer) { clearTimeout(draftTimer); draftTimer = null; }
  var saved = dr, runBefore = run;
  // The moves go with the end (028): written out of storage in the same step, compared first.
  var wkBefore = state.wkd, wkGo = !!(endHow && wkBefore && wkBefore.id === run.id);
  var wkGen0 = state.gen[KEY_WK];
  var dk = draftKey(screen);
  // What this Save was worked out from (016): if the walk running or this screen was
  // taken from another open copy since, or another copy changed them in storage,
  // nothing is written. This page's own earlier writes are not a change (016-2; Agent P, F1).
  var gen0 = { running: state.gen.running, screen: state.gen[dk] };
  var ed0 = state.edits[dk] || 0;
  setDraftOf(screen, emptyOf(screen));
  state.running = newRunning;
  if (wkGo) state.wkd = null;
  closeTpad();
  render();
  queued(function () {
    return guarded(['entries', 'outbox', 'kv'], function (s, got, missed) {
      if (notReadable(['running', dk], missed)) return { refused: true, unreadable: true };
      if (endV && notReadable([KEY_WK], missed)) return { refused: true, unreadable: true };
      if (state.gen.running !== gen0.running || !unchanged('running', got, missed)) return { refused: true, why: 'save-walk' };
      if (state.gen[dk] !== gen0.screen || !unchanged(dk, got, missed)) return { refused: true, why: 'save-screen' };
      // The moves of the workout being ended: unchanged since this page last saw them (028).
      if (endV && (state.gen[KEY_WK] !== wkGen0 || !unchanged(KEY_WK, got, missed))) return { refused: true, why: 'save-walk' };
      var wrote = {};
      if (entry) { s.entries.put(entry); s.outbox.put(out); }
      if (endV) { s.entries.put(endV); s.outbox.put(endOut); }
      if (endV && xEnd) xEnd.outs.forEach(function (o) { s.outbox.put(o); });     // 041: the exercises, in the same step
      if (endV && !state.unread[KEY_WK] && got[KEY_WK] !== undefined) { s.kv.delete(KEY_WK); wrote[KEY_WK] = undefined; }
      // Anything that could not be read at opening is left as it is (015).
      if (!state.unread.running) {
        if (newRunning) s.kv.put(newRunning, 'running'); else s.kv.delete('running');
        wrote.running = newRunning || undefined;
      }
      s.kv.put(bar, 'lastSaved');
      wrote.lastSaved = bar;
      if (!state.unread[dk]) { s.kv.delete(dk); wrote[dk] = undefined; }
      return { wrote: wrote };
    });
  }).then(function (res) {
    if (res.refused) {
      // Nothing was written: the screen gets back what was on it (unless taken from
      // another copy meanwhile), then takes what another copy changed (016).
      if (state.gen.running === gen0.running) state.running = runBefore;
      if (wkGo && state.gen[KEY_WK] === wkGen0) state.wkd = wkBefore;
      if (state.gen[dk] === gen0.screen && !hasAnythingOf(screen, draftOf(screen))) setDraftOf(screen, saved);
      if (res.unreadable) {
        render();
        showError(NOT_READ_SAVE);
        specificShown = el('error').textContent;
        return;
      }
      ['running', dk, KEY_WK].forEach(function (k) {
        if (!state.unread[k] && !res.missed[k] && !sameAsKnown(k, res.got[k])) take(k, res.got[k]);
      });
      afterGuarded(res, res.why);
      storeDraft(true);
      return;
    }
    state.lastSaved = bar;
    if (entry) noteShown(screen, entry);    // Morning or Evening: greyed at once (023)
    armedId = null;                   // the Change button goes after a Save (020)
    listDay = null;                   // the list comes back to today, where the new entry is (G022-3)
    listEditDay = null;
    // The entry just saved is shaded green in today's list for a moment (G24; 018).
    state.flash = { id: bar.id || (bar.ended && bar.ended.id) || null, until: Date.now() + 4000 };
    setTimeout(refreshList, 4100);
    state.storedEdits[dk] = ed0;      // what he had on the screen is saved (016-4)
    delete state.unread.lastSaved;    // replaced by this Save, as always (015-3; Agent N, recheck R3)
    el('error').hidden = true;
    showUnread(false);                // the line about what could not be read stays while it applies (015-2)
    el('nothing').hidden = true;
    var taken = afterGuarded(res, 'none');   // a screen another open copy changed meanwhile is taken (016)
    tidyEnds();
    storeDraft(true);                 // anything typed meanwhile is kept for the next entry
    render();
    kick();
    window.scrollTo(0, 0);
    if (taken.length) showOtherLine('other');
  }, function () {
    state.running = runBefore;
    if (wkGo) state.wkd = wkBefore;
    var nowDraft = draftOf(screen);
    if (!hasAnythingOf(screen, nowDraft)) setDraftOf(screen, saved);
    storeDraft(true);
    render();
    var lost = '';
    if (draftOf(screen) !== saved) {
      var words = fields && (fields['Comments'] !== undefined ? fields['Comments'] : fields['Sleep in own words']);
      lost = 'The entry of ' + ampm(saved.fixed.time) + ' was not saved' +
             (words !== undefined && words !== null ? '; its words were: “' + String(words).slice(0, 300) + (String(words).length > 300 ? '…' : '') + '”' : '') +
             (bits.length ? ' (' + bits.join('; ') + ')' : '') + '.';
    }
    showError('Could not save on this phone: its storage refused. ' +
              (draftOf(screen) === saved ? 'The entry is back on the screen; try Save again.' : lost));
  });
}

// Undo: a new entry made by the Save is marked undone; a workout ended by the
// Save runs again, as a newer version restoring the one before (increment 001
// CARD, C9); a workout started by the Save is undone with its entry.
function undo() {
  var bar = state.lastSaved;
  if (bar && barGone(bar)) { render(); return; }
  if (!bar || bar.undone || bar.fix || state.saving) return;      // no Undo after Save changes (R90)
  if (fixOn(state.screen)) return;            // not while an entry is being changed on this screen (G019-1)
  if (state.unread.running && (bar.started || bar.ended)) {      // never written over (015)
    showError('This phone could not read whether a walk or workout is running, so this Save can’t be undone just now. ' +
              'Close the page and open it again, then tap Undo.');
    return;
  }
  state.saving = true;
  var stamp = stampOf(new Date());
  // What this Undo was worked out from (016): it undoes the green bar shown when Undo
  // was tapped, so nothing is written if the stored green bar is no longer that one, or
  // (when this Undo starts or ends a walk) if the walk running was taken from another
  // copy since or changed there (016-2: compared with the bar itself; Agent P, note 1).
  var barFp = fp('lastSaved', bar);
  var gen0 = { lastSaved: state.gen.lastSaved, running: state.gen.running };
  var touchesRun = !!(bar.ended || bar.started);
  var refusedRes = null;
  var getV1 = bar.id ? DL.get('entries', bar.id + ':1') : Promise.resolve(null);
  getV1.then(function (v1) {
    if (bar.id && !v1) throw new Error('the saved entry was not found on this phone');
    var puts = [];
    if (v1) {
      var f1 = clone(v1.fields);
      f1['Saved at'] = stamp;
      puts.push({ key: bar.id + ':2', id: bar.id, version: 2, state: 'undone', test: v1.test, fields: f1, seq: nextSeq() });
    }
    var restored = null, wkBack = null, xputs = [];
    if (bar.ended) {
      var b = bar.ended.before;
      var rf = clone(b.fields);
      rf['Saved at'] = stamp;
      var ver = bar.ended.version + 1;
      puts.push({ key: b.id + ':' + ver, id: b.id, version: ver, state: 'current', test: b.test, fields: rf, seq: nextSeq() });
      restored = clone(b);
      restored.version = ver;
      restored.fields = rf;
      // The workout runs again with its moves (028, G028-5).
      if (Array.isArray(bar.ended.moves) && bar.ended.moves.length) wkBack = { id: b.id, moves: clone(bar.ended.moves), edit: null };
      // ... with its breaks, and paused again if it ended paused (033, G033-4).
      if ((Array.isArray(bar.ended.breaks) && bar.ended.breaks.length) || msOk(bar.ended.pausedAt)) {
        if (!wkBack) wkBack = { id: b.id, moves: [], edit: null };
        if (Array.isArray(bar.ended.breaks) && bar.ended.breaks.length) wkBack.breaks = clone(bar.ended.breaks);
        if (msOk(bar.ended.pausedAt)) { wkBack.pausedAt = bar.ended.pausedAt; wkBack.pausedI = isNum(bar.ended.pausedI) ? bar.ended.pausedI : wkBack.moves.length; }
      }
      if (Array.isArray(bar.ended.out) && bar.ended.out.length) { if (!wkBack) wkBack = { id: b.id, moves: [], edit: null }; wkBack.out = clone(bar.ended.out); }     // 038
      if (wkBack && isNum(bar.ended.cur) && wkBack.moves[bar.ended.cur] && wkBack.moves[bar.ended.cur].s) {     // the move running at the end runs again (038-2, AO F1)
        delete wkBack.moves[bar.ended.cur].e;
        wkBack.cur = bar.ended.cur;
      }
      if (Array.isArray(bar.ended.xs) && bar.ended.xs.length) {                                        // 041 (G041-7)
        var xu = xUndoOuts(b, bar.ended.xs, stamp);
        if (!wkBack) wkBack = { id: b.id, moves: [], edit: null };
        wkBack.xs = xu.xs;
        xputs = xu.outs;
      }
      if (Array.isArray(bar.ended.xadd) && bar.ended.xadd.length) {                                    // 042-2 (AS F1)
        if (!wkBack) wkBack = { id: b.id, moves: [], edit: null };
        wkBack.xadd = clone(bar.ended.xadd);
      }
    }
    // A workout started by this Save and undone: moves typed for it meanwhile go with it (028).
    var wkDrop = !!(bar.started && state.wkd && state.wkd.id === bar.id);
    var wkGen0 = state.gen[KEY_WK];
    if ((wkBack || wkDrop) && state.unread[KEY_WK]) { state.saving = false; showError(WK_UNREAD); return Promise.reject('wk'); }
    var newBar = clone(bar);
    newBar.undone = true;
    return queued(function () {
      return guarded(['entries', 'outbox', 'kv'], function (s, got, missed) {
        if (notReadable(touchesRun ? ['lastSaved', 'running'] : ['lastSaved'], missed)) return { refused: true, unreadable: true };
        if (state.gen.lastSaved !== gen0.lastSaved || fp('lastSaved', got.lastSaved) !== barFp) return { refused: true, why: 'bar' };
        if (touchesRun && (state.gen.running !== gen0.running || !unchanged('running', got, missed))) return { refused: true, why: 'walk' };
        if ((wkBack || wkDrop) && (notReadable([KEY_WK], missed) || state.gen[KEY_WK] !== wkGen0 || !unchanged(KEY_WK, got, missed))) return { refused: true, why: 'walk' };
        var wrote = {};
        if (wkBack) { s.kv.put(wkBack, KEY_WK); wrote[KEY_WK] = wkBack; }
        else if (wkDrop) { s.kv.delete(KEY_WK); wrote[KEY_WK] = undefined; }
        puts.forEach(function (v) {
          s.entries.put(v);
          s.outbox.put({ key: v.key, seq: v.seq, status: 'waiting', payload: payloadFor(v) });
        });
        xputs.forEach(function (o) { s.outbox.put(o); });                     // 041
        if (restored) { s.kv.put(restored, 'running'); wrote.running = restored; }
        else if (bar.started) { s.kv.delete('running'); wrote.running = undefined; }
        s.kv.put(newBar, 'lastSaved');
        wrote.lastSaved = newBar;
        return { wrote: wrote };
      });
    }).then(function (res) {
      if (res.refused) { refusedRes = res; return; }
      state.lastSaved = newBar;
      if (state.unread.lastSaved) { delete state.unread.lastSaved; refreshUnread(); }   // 015-3
      if (restored) state.running = restored;
      else if (bar.started) state.running = null;
      if (wkBack) state.wkd = normWk(wkBack);
      else if (wkDrop) state.wkd = null;
      afterGuarded(res, 'other');
    });
  }).then(function () {
    state.saving = false;
    if (refusedRes) {
      if (refusedRes.unreadable) { showError(NOT_READ_UNDO); specificShown = el('error').textContent; return; }
      // The green bar was replaced by a newer Save of this page itself (Save and Undo
      // tapped together): nothing to say; the newer bar shows (016-2; Agent P, note 1).
      // Not so if anything was taken in from another copy since the tap (016-3; Agent P, W-a).
      var g = refusedRes.got;
      var mine = state.gen.lastSaved === gen0.lastSaved && state.gen.running === gen0.running &&
                 Object.keys(g).every(function (k) { return sameAsKnown(k, g[k]); });
      if (mine) { render(); return; }
      // Nothing was written: takes what another open copy changed, and says so (016).
      afterGuarded(refusedRes, 'undo');
      return;
    }
    if (!state.unread.running) state.draft.endTick = false;     // kept while the walk could not be read (015-3; Agent N, recheck R1)
    // A "Not undone" line from an earlier try goes once an Undo works (016-3; Agent P, W-b).
    var e = el('error');
    if (!e.hidden && specificShown && e.textContent === specificShown && /^Not undone/.test(specificShown)) {
      e.hidden = true; specificShown = ''; showUnread(false);
    }
    tidyEnds();
    render();
    kick();
  }, function (why) {
    state.saving = false;
    if (why === 'wk') return;
    showError('Could not undo: this phone’s storage refused. Try Undo again.');
  });
}

// ------------------------------------------------------------------ changing a saved entry (019)
// Tapping an Intraday entry in today's list opens its newest version on the Intraday
// screen (R88). "Save changes" writes the next version of it (D20, R76), keeping its
// time unless Edit changed it, with the time of the change in "Saved at" (R60, R16).
// Workout cannot be added or taken off here (G019-4); the kind of a walk or workout
// can change, and a walk still running takes the change with it, so its End ends the
// changed version. No Undo after Save changes (R90).

// Every key fieldsFor() can write; any other part of the entry is kept as it was
// (for example "Workout ended").
var MADE_BY_SCREEN = ['Log day', 'Time', 'Screen', 'Mind', 'Body', 'Balance', 'Comments', 'Notable', 'Notable why', 'Personal',
                      'Shake', 'Shake contents', 'Shake changed', 'Medicine', 'Medicine contents', 'Medicine changed',
                      'Shake from', 'Medicine from',                                                   // 029
                      'Workout', 'Coffee', 'Water', 'Other liquid',
                      'Other liquid, what', 'Food or snack', 'Food or snack, what', 'Other', 'Shower', 'Alcohol', 'Chores', 'Poop',
                      'Calendar date', 'UTC offset', 'Saved at'];
function versionsRange(id) { return IDBKeyRange.bound(id + ':', id + ':￿'); }
function newestOf(list) {
  var top = null;
  (list || []).forEach(function (v) { if (v && typeof v.version === 'number' && (!top || v.version > top.version)) top = v; });
  return top;
}
// The Intraday screen filled in from a saved entry's fields.
function fixDraftFrom(f) {
  var d = emptyDraft();
  var date = calDateOf(f);
  var time = f['Time'];
  d.fixed = { date: date, time: time, at: momentOf(date, time).getTime() };
  d.edited = true;                                   // its time is never dropped (settleOf)
  SCORE_ROWS.forEach(function (k) {
    var n = typeof f[k] === 'string' && /^[+-]?\d$/.test(f[k].trim()) ? Number(f[k]) : f[k];     // a score kept as text (Agent W, N3)
    if (SCORE_VALUES.indexOf(n) >= 0) d.scores[k] = n;
  });
  if (typeof f['Comments'] === 'string') d.comments = f['Comments'];
  d.notable = f['Notable'] === 'Yes';
  if (typeof f['Notable why'] === 'string') d.why = f['Notable why'];
  d.personal = f['Personal'] === 'Yes';
  USUAL_KINDS.forEach(function (kind) {
    if (typeof f[kind] !== 'string') return;
    if (kind === 'Medicine') {                    // 030: with what it recorded ticked, else the recorded one as one choice
      var r = medOpen(f), rn = recName(f, kind);
      d.Medicine = r ? { pick: null, what: r.what, names: r.names, se: r.se, chgs: r.chgs }
                     : { pick: null, what: '', names: typeof rn === 'string' ? [rn] : [], se: false, chgs: {} };
      if (r && r.chgLost) d.Medicine.chgLost = true;
      medSync(d.Medicine, f);
      return;
    }
    var nm = recName(f, kind);                    // 029: a custom one opens on the usual one it started from (G029-2)
    d[kind] = { pick: nm, what: f[kind] === SOMETHING_ELSE && typeof f[kind + ' contents'] === 'string' ? f[kind + ' contents'] : '' };
    // 026: recorded with a change for that entry: its rows open, mapped onto the usual one as it is now.
    if (f[kind] !== SOMETHING_ELSE && f[kind + ' changed'] !== undefined) {
      var m = cxFromRecorded(kind, nm, f[kind + ' contents']);
      if (m && !cxSame(m)) d[kind].chg = m;
    }
  });
  if (typeof f['Workout'] === 'string') d.workout = { kind: f['Workout'] };
  var lq = { coffee: f['Coffee'] === 'Yes', water: f['Water'] === 'Yes', other: f['Other liquid'] === 'Yes',
             what: typeof f['Other liquid, what'] === 'string' ? f['Other liquid, what'] : '' };
  if (lq.coffee || lq.water || lq.other) d.liquids = lq; else d.liqWhat = lq.what;
  d.food = { on: f['Food or snack'] === 'Yes', text: typeof f['Food or snack, what'] === 'string' ? f['Food or snack, what'] : '' };
  var oth = { on: f['Other'] !== undefined, text: typeof f['Other'] === 'string' ? f['Other'] : '' };
  OTHER_TICKS.forEach(function (t) { oth[t.key] = f[t.column] === 'Yes'; });
  oth.panel = oth.on || OTHER_TICKS.some(function (t) { return oth[t.key]; });
  d.other = oth;
  return d;
}
// The Morning or Evening screen filled in from a saved entry's fields (021).
function scoreOf(x) {
  var n = typeof x === 'string' && /^[+-]?\d$/.test(x.trim()) ? Number(x) : x;     // a score kept as text (Agent W, N3)
  return SCORE_VALUES.indexOf(n) >= 0 ? n : null;
}
function fixScreenDraftFrom(f, scr) {
  var d = emptyOf(scr);
  var date = calDateOf(f);
  d.fixed = { date: date, time: f['Time'], at: momentOf(date, f['Time']).getTime() };
  d.edited = true;                                   // its time is never dropped (settleOf)
  (scr === 'Morning' ? MORNING_TIMES : EVENING_TIMES).forEach(function (k) { if (isHM(f[k])) d.times[k] = f[k]; });
  (scr === 'Morning' ? MORNING_SCORES : EVENING_SCORES).forEach(function (s) { d.scores[s.key] = scoreOf(f[s.key]); });
  if (scr === 'Morning') {
    if (typeof f['Phone before bed'] === 'string') d.phone = f['Phone before bed'];
    if (typeof f['Sleep in own words'] === 'string') d.words = f['Sleep in own words'];
  } else {
    d.notable = f['Day notable'] === 'Yes';
    if (typeof f['Day notable why'] === 'string') d.why = f['Day notable why'];
  }
  return d;
}
// The calendar date of an entry: its own, or worked out from its Log day and Time (before 5:00 AM
// the calendar date is the day after the Log day, R75) for an entry without one (Agent W, N3).
function dayAfter(s) { var p = parts(s); return dateStr(new Date(p.y, p.m - 1, p.d + 1, 12)); }
function calDateOf(f) {
  if (isDay(f['Calendar date'])) return f['Calendar date'];
  return isHM(f['Time']) && Number(f['Time'].slice(0, 2)) < DAY_STARTS_AT ? dayAfter(f['Log day']) : f['Log day'];
}
// The usual one recorded in the entry, when it is not among the usual ones in use now:
// offered as a choice, so keeping it keeps what was recorded (G40).
function fixExtra(kind) {
  var fx = state.fix;
  if (!fx) return null;
  var name = recName(fx.orig, kind);             // 029 (G029-2)
  if (typeof name !== 'string' || name === SOMETHING_ELSE) return null;
  if (kind === 'Medicine' && medOpen(fx.orig)) return null;                    // 030: opened with ticks
  if (kind !== 'Medicine' && USUALS[kind].some(function (u) { return u.name === name; })) return null;
  return { name: name, contents: typeof fx.orig[kind + ' contents'] === 'string' ? fx.orig[kind + ' contents'] : '' };
}
// Every key fieldsMorning() and fieldsEvening() can write (021).
var MADE_BY_MORNING = ['Log day', 'Time', 'Screen'].concat(MORNING_TIMES, MORNING_SCORES.map(function (s) { return s.key; }),
                      ['Phone before bed', 'Sleep in own words', 'Calendar date', 'UTC offset', 'Saved at']);
var MADE_BY_EVENING = ['Log day', 'Time', 'Screen'].concat(EVENING_SCORES.map(function (s) { return s.key; }), EVENING_TIMES,
                      ['Day notable', 'Day notable why', 'Calendar date', 'UTC offset', 'Saved at']);
// The fields of the changed version.
function fixFields(fx, now) {
  var scr = fixScreenOf(fx);
  if (scr !== 'Intraday') {
    var g = fieldsOf(scr, fx.dr, now), og = fx.orig, made = scr === 'Morning' ? MADE_BY_MORNING : MADE_BY_EVENING;
    var odg = calDateOf(og);
    if (fx.dr.fixed.date === odg && fx.dr.fixed.time === og['Time'] && og['UTC offset'] !== undefined) g['UTC offset'] = og['UTC offset'];
    Object.keys(og).forEach(function (k) { if (made.indexOf(k) < 0 && g[k] === undefined) g[k] = og[k]; });
    return g;
  }
  var f = fieldsFor(fx.dr, now), o = fx.orig;
  // A shake or medicine kept as recorded keeps what was recorded with it (G40), with what was different
  // that time, unless its rows were touched here (026).
  USUAL_KINDS.forEach(function (kind) {
    if (keptAsRecorded(fx, kind)) {
      f[kind] = recCustom(o, kind) ? CUSTOM[kind] : o[kind];             // 029: the new way (G029-3)
      var from = recName(o, kind);
      if (recCustom(o, kind) && typeof from === 'string' && from !== CUSTOM[kind]) f[kind + ' from'] = from; else delete f[kind + ' from'];
      if (o[kind + ' contents'] !== undefined) f[kind + ' contents'] = o[kind + ' contents']; else delete f[kind + ' contents'];
      if (o[kind + ' changed'] !== undefined) f[kind + ' changed'] = o[kind + ' changed']; else delete f[kind + ' changed'];
    }
  });
  // The time not changed: the date and offset stay exactly as recorded.
  var od = calDateOf(o);
  if (fx.dr.fixed.date === od && fx.dr.fixed.time === o['Time'] && o['UTC offset'] !== undefined) f['UTC offset'] = o['UTC offset'];
  Object.keys(o).forEach(function (k) { if (MADE_BY_SCREEN.indexOf(k) < 0 && f[k] === undefined) f[k] = o[k]; });
  // A new end for an ended walk or workout (021, R95): a time, or not known; never taken off.
  var ne = fx.dr.newEnd;
  if (ne && o['Workout ended'] !== undefined && o['Workout'] !== undefined) f['Workout ended'] = ne.unknown ? END_NOT_KNOWN : ne.time;
  return f;
}
// The end of the walk or workout being changed as it now stands: the new end typed, or the saved one (021).
function fixEndNow(fx) {
  var ne = fx.dr.newEnd;
  if (ne) return ne.unknown ? END_NOT_KNOWN : ne.time;
  return fx.orig['Workout ended'];
}
// The green bar's line after Save changes: what the entry holds, a walk or workout with its times (Agent W, W5).
function fixSummary(f, running) {
  var g = clone(f);
  var w = '';
  if (g['Workout'] !== undefined) {
    var end = g['Workout ended'];
    w = runName(g['Workout']) + (end === undefined ? (running ? ' from ' + ampm(g['Time']) + ', still running' : '')
                        : end === END_NOT_KNOWN ? ' from ' + ampm(g['Time']) + ', end not known'
                        : ' ' + ampm(g['Time']) + ' to ' + (isHM(end) ? ampm(end) : end));
    delete g['Workout']; delete g['Workout ended'];
  }
  var rest = summary(g);
  return w && rest ? w + ', ' + rest : (w || rest);
}
function sameFields(a, b) {
  var x = clone(a), y = clone(b);
  delete x['Saved at']; delete y['Saved at'];
  if (y['Screen'] === undefined) y['Screen'] = 'Intraday';          // an entry with no Screen is an Intraday one (Agent W, N3)
  return stable(x) === stable(y);
}
// The end of an ended walk or workout as a moment: the first time with its clock time
// at or after it started (as endMoment).
function endAtOf(o) {
  var e = o['Workout ended'];
  if (!isHM(e)) return null;
  var t = momentOf(calDateOf(o), o['Time']);
  for (var k = 0; k <= 26 * 60; k++) {
    if (timeStr(t) === e) return t.getTime();
    t = new Date(t.getTime() + 60000);
  }
  return null;
}

var CANT_CHANGE_NOW = 'This phone could not read part of what it keeps, so entries can’t be changed just now. ' +
                      'Close the page and open it again; if this keeps happening, tell Claude.';
var FIX_CHANGED = 'Not saved: this entry was changed since you opened it here (it was undone, or its walk or workout was ended or changed, ' +
                  'perhaps in the day log open somewhere else). Your changes are still on the screen. Tap Cancel to see the entry as it is now, then change it again.';
var NOT_READ_FIX = 'Not saved: this phone could not read its own storage just now, so nothing was saved, and your changes are back on the screen. ' +
                   'Tap Save changes again; if this keeps happening, close the page and open it again, and tell Claude.';

// Taps in the screen for a moment after it jumps (an entry opened, Save changes, Cancel) are
// ignored, so a quick second tap does not land on whatever moved under the finger (Agent W, W1).
var TAP_SHIELD_MS = 400, tapShield = 0;
function shieldTaps(ms) { tapShield = Math.max(tapShield, Date.now() + ms); }

var opening = false;
var ANOTHER_OPEN = 'You are already changing another entry, on ';     // G023-5; goes at Cancel (023-4)
// from: 'Morning' or 'Evening' when opened with Edit on that screen while it is greyed (023), else from today's list.
function onFrom(from) { return from ? state.screen === from && greyOn(from) : state.screen === 'Intraday'; }
function openFix(id, from) {
  if (from && state.fix && !opening && !state.reading) {                // another change is open (G023-5)
    var ofs = fixScreenOf(state.fix);
    showError(ANOTHER_OPEN + ofs + '. Tap Save changes or Cancel there first, then Edit here.');
    specificShown = el('error').textContent;
    return;
  }
  if (state.reading || !state.loaded || state.noStorage || state.fix || opening || !onFrom(from)) return;
  if (!from && dayLocked()) return;                   // an earlier day is read only until Edit (R78; 022)
  if (state.unread[KEY_FIX]) { showError(CANT_CHANGE_NOW); return; }
  opening = true;
  DL.run(['entries'], 'readonly', function (s, r) {
    var q = s.entries.getAll(versionsRange(id));
    q.onsuccess = function () { r.list = q.result; };
  }).then(function (r) {
    opening = false;
    var top = newestOf(r.list);
    if (!top || top.state === 'undone' || state.fix || !onFrom(from) || !!top.test !== !!state.test) return;
    var f = top.fields || {};
    // From the grey screen: only today's entry of that screen, as shown (023).
    if (from && (f['Screen'] !== from || f['Log day'] !== currentLogDay() || !state.shown || !state.shown[from] || state.shown[from].id !== id)) { refreshDone(); return; }
    // Only an entry of the day the list shows, and that day not read only: a Change button left showing across
    // 5:00 AM, or from the day before a quick arrow tap, opens nothing (022-3; Agent Y, 1).
    if (!from && (f['Log day'] !== shownDay() || dayLocked())) { armedId = null; refreshList(); return; }
    var scr = f['Screen'] === 'Morning' || f['Screen'] === 'Evening' ? f['Screen'] : 'Intraday';     // 021
    if (!isHM(f['Time']) || !(isDay(f['Calendar date']) || isDay(f['Log day']))) {
      showError('This entry’s time could not be read, so it can’t be changed on the phone. Tell Claude.');
      return;
    }
    if (scr === 'Intraday' && f['Workout'] !== undefined && state.unread.running) {
      showError('This phone could not read whether a walk or workout is running, so this one can’t be changed just now. ' +
                'Close the page and open it again.');
      return;
    }
    if (draftTimer) storeDraft(true);                 // the half-filled new entry is kept as it is
    state.interacted = true;                          // a new page version waits until he leaves (Agent W, N5)
    state.fix = { id: id, base: top.version, test: !!top.test, orig: clone(f), screen: scr,
                  dr: scr === 'Intraday' ? fixDraftFrom(f) : fixScreenDraftFrom(f, scr), opened: DL.stampNow() };
    if (from) state.fix.from = from;                  // back to this screen after Save changes or Cancel (G023-2); never stored
    if (Array.isArray(top.xrows) && top.xrows.length) {                                          // its exercises' first start (042, G042-10)
      var x0 = top.xrows.map(function (x) { return x && msOk(x.sa) ? x.sa : null; }).filter(isNum);
      if (x0.length) state.fix.xr0 = Math.min.apply(null, x0);
      var x1 = xLast(top.xrows);                                          // 042-2 (AS W2)
      if (x1) { state.fix.xr1 = x1.at; state.fix.xr1t = x1.time; state.fix.xr1e = x1.ended; }
    }
    if (scr !== 'Intraday') state.screen = scr;       // the entry opens on its own screen (R88; 021)
    state.fixConfirm = null;
    state.fixLongOk = null;
    state.edits[KEY_FIX] = (state.edits[KEY_FIX] || 0) + 1;
    closePad();
    closeTpad();
    el('nothing').hidden = true;
    storeDraft(true);
    render();
    window.scrollTo(0, 0);
    shieldTaps(TAP_SHIELD_MS);                        // the screen moved under his finger (Agent W, W1)
  }, function () {
    opening = false;
    showError('This entry could not be read from the phone’s storage just now. Try again; if this keeps happening, tell Claude.');
  });
}

// The red lines about the entry being changed go once they no longer apply: after Cancel or Save changes,
// and after Edit or a new end changes the time they were about (021-3; Agent X's recheck).
var FIX_LINE = /^(This makes the (walk|workout) more than |This time puts the entry on |This time is |The (walk|workout) ended at |With this start, the end at |An entry can’t be left with nothing in it)/;
function clearFixLine() {
  var e = el('error');
  if (!e.hidden && FIX_LINE.test(e.textContent)) { e.hidden = true; specificShown = ''; showUnread(false); }
}
// Leaves the change without saving it; also used when nothing was changed.
function cancelFix(note) {
  if (!state.fix) return;
  armedId = null;
  closePad();
  closeTpad();
  if (fixScreenOf(state.fix) !== 'Intraday' && state.screen === fixScreenOf(state.fix) && !state.fix.from) state.screen = 'Intraday';   // G021-1; not when opened there (G023-2)
  state.fix = null;
  clearFixLine();
  var e0 = el('error');                              // the lines saying to tap Cancel or Save changes again are stale now (023-2; Agent Z, W4)
  if (!e0.hidden && (e0.textContent === FIX_CHANGED || e0.textContent === NOT_READ_FIX || e0.textContent.indexOf(ANOTHER_OPEN) === 0)) { e0.hidden = true; specificShown = ''; showUnread(false); }
  state.fixConfirm = null;
  state.edits[KEY_FIX] = (state.edits[KEY_FIX] || 0) + 1;
  storeDraft(true);
  el('nothing').hidden = true;
  render();
  window.scrollTo(0, 0);
  shieldTaps(TAP_SHIELD_MS);
  if (note) showNote(note);
}

function saveFix() {
  var fx = state.fix;
  if (state.reading || !fx) return;
  var scr = fixScreenOf(fx);
  if (padShowing('tpad') && el('tpadinput').value.trim() !== '') {         // a time typed and not yet set (021)
    el('tpadmsg').textContent = 'Tap AM or PM to set this time first, or Cancel.';
    el('tpadmsg').className = 'padmsg bad';
    try { el('tpad').scrollIntoView({ block: 'center' }); } catch (x) { /* ignore */ }
    return;
  }
  if (padShowing('pad') && el('padinput').value.trim() !== '') {
    el('padmsg').textContent = 'Tap AM or PM to change the time first, or Cancel.';
    el('padmsg').className = 'padmsg bad';
    try { el('pad').scrollIntoView({ block: 'center' }); } catch (x) { /* ignore */ }
    return;
  }
  var dr = fx.dr;
  if (scr === 'Intraday' && dr.liquids && !liquidsPicked(dr)) {
    showNote('Pick Coffee, Water or Something else, or tap Liquids again to take it off.');
    return;
  }
  if (scr === 'Intraday' && unpickedKind(dr)) { showNote(PICK_NOTE[unpickedKind(dr)]); return; }     // 025, D173
  if (scr === 'Intraday' && cxStop(dr, fx)) { showNote(cxStop(dr, fx)); return; }                        // 026
  var walk = scr === 'Intraday' && fx.orig['Workout'] !== undefined;
  if (walk && state.unread.running) {
    showError('This phone could not read whether a walk or workout is running, so this one can’t be changed just now. ' +
              'Close the page and open it again.');
    return;
  }
  if (scr === 'Intraday' ? !hasContent(dr, true) : !contentOf(scr, dr)) {
    showError('An entry can’t be left with nothing in it. Put something back, or tap Cancel to leave it as it was.');
    return;
  }
  var now = new Date();
  var fields = fixFields(fx, now);
  if (sameFields(fields, fx.orig) || sameFields(fields, asNewForm(fx.orig))) { cancelFix('Nothing was changed, so nothing was saved.'); return; }     // 029 (G029-3)
  var startAt = dr.fixed.at || momentOf(dr.fixed.date, dr.fixed.time).getTime();
  // The end as it now stands: a new end typed (021) at the moment worked out when it was typed, else the saved one.
  var ne = walk ? dr.newEnd : null;
  var endAt = walk ? (ne ? (ne.unknown ? null : ne.at) : endAtOf(fx.orig)) : null;
  var endShown = walk ? fixEndNow(fx) : null;
  if (endAt !== null && startAt > endAt) {
    showError('The ' + (fx.orig['Workout'] === 'Walk' ? 'walk' : 'workout') + ' ended at ' + ampm(endShown) +
              ', so its start can’t be later than that. Change the time with Edit' + (ne ? ' or the end' : '') + ', or tap Cancel.');
    return;
  }
  if (ne && !ne.unknown && isNum(fx.xr1) && hmOk(fx.xr1t) && Math.floor(ne.at / 60000) < Math.floor(fx.xr1 / 60000)) {     // 042-2 (AS W2)
    showError(xLastWords({ time: fx.xr1t, ended: fx.xr1e }, 'Change the end, or tap Cancel.'));
    specificShown = el('error').textContent;
    return;
  }
  // The sheet keeps only the end's clock time, read as the first such time after the start; a start moved
  // by Edit after a new end was typed must still give that same end (021).
  if (ne && !ne.unknown && endAtOf({ 'Workout ended': ne.time, 'Time': dr.fixed.time, 'Calendar date': dr.fixed.date }) !== ne.at) {
    showError('With this start, the end at ' + ampm(ne.time) + ' would fall on another day. Change the start with Edit or type the end again, or tap Cancel.');
    return;
  }
  // Longer than 12 hours because the start or the end was changed: asked once more, as when an end is typed (021-2; Agent X, X1).
  // Not when its length is unchanged, nor for a typed end already asked about with this same start.
  if (endAt !== null) {
    var startMin = Math.floor(startAt / 60000) * 60000;
    var lenMin = Math.round((endAt - startMin) / 60000);
    var o0 = fx.orig, oEnd = endAtOf(o0);
    var oLen = oEnd !== null && isHM(o0['Time']) ? Math.round((oEnd - momentOf(calDateOf(o0), o0['Time']).getTime()) / 60000) : null;
    var askedTyped = !!(ne && !ne.unknown && ne.from === startAt && state.longOkEnd === fx.id + '|' + ne.time + '|' + ne.from);
    var lk = fx.id + '|' + startAt + '|' + endAt;
    if (lenMin > LONG_HOURS * 60 && lenMin !== oLen && !askedTyped && state.fixLongOk !== lk) {
      state.fixLongOk = lk;
      var wk = fx.orig['Workout'] === 'Walk' ? 'walk' : 'workout';
      var ed = new Date(endAt);
      showError('This makes the ' + wk + ' more than ' + LONG_HOURS + ' hours long (' + whenOf(dr.fixed.date, dr.fixed.time, dateStr(new Date())) +
                ' to ' + whenOf(dateStr(ed), timeStr(ed), dr.fixed.date) + '). Tap Save changes again to keep it, or change the time with Edit' +
                (ne ? ' or the end' : '') + ', or tap Cancel.');
      specificShown = el('error').textContent;
      return;
    }
  }
  // An earlier day's entry given a time before 5:00 AM goes on the night after that day, which still counts for it (R75):
  // asked once more, since he may have meant that morning (022-3; Agent Y, 4; G022-7).
  if (earlierFixDay() && fields['Log day'] === fx.orig['Log day'] && isHM(fx.orig['Time']) && Number(fx.orig['Time'].slice(0, 2)) >= DAY_STARTS_AT &&
      Number(fields['Time'].slice(0, 2)) < DAY_STARTS_AT) {
    var nk = fx.id + '|night|' + fields['Calendar date'] + '|' + fields['Time'];
    if (state.fixConfirm !== nk) {
      state.fixConfirm = nk;
      showError('This time is ' + ampm(fields['Time']) + ' on ' + weekday(fields['Calendar date']) + ' ' + usDate(fields['Calendar date']) +
                ', the night after ' + weekday(fields['Log day']) + ' ' + usDate(fields['Log day']) + ' (before 5:00 AM it still counts for that day). ' +
                'Tap Save changes again to keep it, or change the time with Edit.');
      specificShown = el('error').textContent;
      return;
    }
  }
  // Moved to another day: asked once more, since there is no Undo (G019-5; from 022 the line says where it goes, G022-5).
  if (fields['Log day'] !== fx.orig['Log day']) {
    var ck = fx.id + '|' + fields['Log day'] + '|' + fields['Time'];
    if (state.fixConfirm !== ck) {
      state.fixConfirm = ck;
      showError('This time puts the entry on ' + weekday(fields['Log day']) + ' ' + usDate(fields['Log day']) +
                ', so it will leave today’s list and can’t be moved back to today afterwards (it will show under the ‹ arrow). ' +
                'Tap Save changes again to keep it, or change the time with Edit.');
      specificShown = el('error').textContent;
      return;
    }
  }
  state.fixConfirm = null;
  var run = state.running;
  var isRun = !!(run && run.id === fx.id);
  if (isRun && myEx(run) && wkOf(run) && Array.isArray(wkOf(run).xs)) {                       // 041-3 (AR W3)
    var xfirst = null;
    wkOf(run).xs.forEach(function (e) { if (e.s && msOk(e.sa) && (xfirst === null || e.sa < xfirst.sa)) xfirst = e; });
    if (xfirst && Math.floor(startAt / 60000) * 60000 > Math.floor(xfirst.sa / 60000) * 60000) {
      showError('An exercise of this workout started at ' + ampm(xfirst.s) + ', so the workout can’t start after that. Change the time with Edit.');
      specificShown = el('error').textContent;
      return;
    }
  }
  var startMoved = !isHM(fx.orig['Time']) || !isDay(calDateOf(fx.orig)) || Math.floor(startAt / 60000) !== Math.floor(momentOf(calDateOf(fx.orig), fx.orig['Time']).getTime() / 60000);
  if (!isRun && startMoved && isNum(fx.xr0) && Math.floor(startAt / 60000) * 60000 > Math.floor(fx.xr0 / 60000) * 60000) {     // an ended one too (042, G042-10), when its start is changed (042-2)
    showError('An exercise of this workout started at ' + ampm(timeStr(new Date(fx.xr0))) + ', so the workout can’t start after that. Change the time with Edit.');
    specificShown = el('error').textContent;
    return;
  }
  var newRunning = run;
  if (isRun) {
    newRunning = clone(run);
    newRunning.version = fx.base + 1;
    newRunning.fields = fields;
    newRunning.kind = fields['Workout'];
    newRunning.startAt = startAt;
    newRunning.startDate = dr.fixed.date;
    newRunning.startTime = dr.fixed.time;
  }
  var ver = fx.base + 1;
  var entry = { key: fx.id + ':' + ver, id: fx.id, version: ver, state: 'current', test: fx.test, fields: fields, seq: nextSeq(),
                changed: { date: dateStr(now), time: timeStr(now) } };
  var pl = payloadFor(entry);
  pl.app.change = 'fix';
  var out = { key: entry.key, seq: entry.seq, status: 'waiting', payload: pl };
  // The green bar says the changes were saved, with no Undo (R90, G019-7). Its id is null and its
  // until already past, so an earlier page put back by the way back neither shows it nor undoes anything (019-2).
  var bar = { id: null, fixId: fx.id, fix: true, date: dr.fixed.date, time: dr.fixed.time,
              summary: scr === 'Intraday' ? fixSummary(fields, isRun) : summary(fields), undone: false,
              test: fx.test, screen: scr, savedDate: dateStr(now), savedTime: timeStr(now),
              until: now.getTime(), fixUntil: nextDayStart(now).getTime(), started: false, ended: null };
  if (draftTimer) { clearTimeout(draftTimer); draftTimer = null; }
  var gen0 = { running: state.gen.running, fix: state.gen[KEY_FIX] };
  var ed0 = state.edits[KEY_FIX] || 0;
  var saved = fx, runBefore = run;
  var screenBefore = state.screen;
  state.fix = null;                                  // the screen goes back at once, as after Save
  if (scr !== 'Intraday' && !fx.from) state.screen = 'Intraday';  // back to today's list (G021-1); opened on the grey screen: stays there (G023-2)
  state.running = newRunning;
  closePad();
  closeTpad();
  render();
  shieldTaps(TAP_SHIELD_MS);
  queued(function () {
    return guarded(['entries', 'outbox', 'kv'], function (s, got, missed, extra) {
      if (notReadable(walk ? [KEY_FIX, 'running'] : [KEY_FIX], missed) || extra.failed) return { refused: true, unreadable: true };
      if (state.gen[KEY_FIX] !== gen0.fix || !unchanged(KEY_FIX, got, missed)) return { refused: true, why: 'save-screen' };
      if (isRun && (state.gen.running !== gen0.running || !unchanged('running', got, missed))) return { refused: true, why: 'save-walk' };
      // Still the newest version, and not undone: no version after it, and it is there (019-2: two reads, Agent W, W4).
      if (extra.next !== undefined || !extra.base || extra.base.state === 'undone') return { refused: true, why: 'fix-changed' };
      if (isRun && (!got.running || got.running.id !== fx.id || got.running.version !== fx.base)) return { refused: true, why: 'fix-changed' };
      var wrote = {};
      // The moves recorded with this entry go with the new version, as its Moves column does (028, G028-7).
      if (Array.isArray(extra.base.moves) && extra.base.moves.length) { entry.moves = extra.base.moves; addMoves(out.payload, entry.moves); }
      if (Array.isArray(extra.base.xrows) && extra.base.xrows.length) {                                   // 041
        entry.xrows = extra.base.xrows;
        out.payload.app.exerciseRows = entry.xrows.map(function (x) { return x.rid; });
      }
      if (Array.isArray(extra.base.breaks) && extra.base.breaks.length) {     // 033 (G033-7)
        entry.breaks = extra.base.breaks;
        out.payload.app.breaks = entry.breaks.map(breakData);
        if (JSON.stringify(out.payload.app).length > 40000) delete out.payload.app.breaks;
      }
      s.entries.put(entry);
      s.outbox.put(out);
      if (isRun) { s.kv.put(newRunning, 'running'); wrote.running = newRunning; }
      s.kv.put(bar, 'lastSaved');
      wrote.lastSaved = bar;
      s.kv.delete(KEY_FIX);
      wrote[KEY_FIX] = undefined;
      return { wrote: wrote };
    }, 'readwrite', [{ name: 'base', store: 'entries', key: fx.id + ':' + fx.base }, { name: 'next', store: 'entries', key: fx.id + ':' + (fx.base + 1) }]);
  }).then(function (res) {
    if (res.refused) {
      if (state.gen.running === gen0.running) state.running = runBefore;
      if (state.gen[KEY_FIX] === gen0.fix && !state.fix) { state.fix = saved; if (state.screen === 'Intraday') state.screen = screenBefore; }
      if (res.unreadable) { render(); showError(NOT_READ_FIX); specificShown = el('error').textContent; return; }
      if (res.why === 'fix-changed') {
        afterGuarded(res, 'none');
        render();
        showError(FIX_CHANGED);
        specificShown = el('error').textContent;
        return;
      }
      ['running', KEY_FIX].forEach(function (k) {
        if (!state.unread[k] && !res.missed[k] && !sameAsKnown(k, res.got[k])) take(k, res.got[k]);
      });
      afterGuarded(res, res.why);
      storeDraft(true);
      return;
    }
    state.lastSaved = bar;
    armedId = null;
    if (scr !== 'Intraday') noteShown(scr, entry);    // the grey screen shows the changed entry at once (023)
    state.flash = { id: fx.id, until: Date.now() + 4000 };     // shaded green in today's list (G24)
    setTimeout(refreshList, 4100);
    state.storedEdits[KEY_FIX] = ed0;
    delete state.unread.lastSaved;
    el('error').hidden = true;
    showUnread(false);
    el('nothing').hidden = true;
    var taken = afterGuarded(res, 'none');
    tidyEnds();
    storeDraft(true);
    render();
    kick();
    window.scrollTo(0, 0);
    if (taken.length) showOtherLine('other');
  }, function () {
    state.running = runBefore;
    if (!state.fix) { state.fix = saved; if (state.screen === 'Intraday') state.screen = screenBefore; }
    storeDraft(true);
    render();
    showError('Could not save the changes on this phone: its storage refused. They are back on the screen; try Save changes again.');
  });
}


// ------------------------------------------------------------------ the Workout screen (028)
// Open (on Intraday, while a workout that is not a walk runs) shows the Workout screen: its moves, + Add a move, and
// End workout, which saves at once (R67). The moves are kept as they are typed in "draft-workout" (KEY_WK), compared
// before writing as the half-filled screens are (016), so leaving the app loses nothing (G31).
var WK_UNREAD = 'This phone could not read the moves of your workout, so they can’t be shown or changed just now. ' +
                'Close the page and open it again; if this keeps happening, tell Claude.';
var WK_UNREAD_END = 'This phone could not read the moves of your workout. Tap Save again to end it without them (what is stored stays as it is), ' +
                    'or close the page and open it again first; if this keeps happening, tell Claude.';
function wkHalfText(w) {
  return 'Not saved: your workout has ' + pendingWords(w) + '. On Intraday tap Open, then ' + okWord(w.edit) +
         ' (or Cancel), then end the workout again.';
}
var WK_NOT_KEPT = 'This phone could not keep your moves just now. Keep the day log open and tap End workout when you finish; ' +
                  'if this keeps happening, tell Claude.';
function moveKind(k) { var m = MOVE_KINDS.filter(function (x) { return x.k === k; })[0]; return m || null; }
function runName(kind) { return kind === MADE_UP ? 'Workout' : kind; }
// A routine's moves copied into the running workout when it started (035); only while it is still that routine's workout
// (its kind not changed on the yellow screen) and the copy reads right.
function runPlan(r) {
  if (!r || r.kind === 'Walk' || typeof r.planName !== 'string' || r.planName !== r.kind || !Array.isArray(r.plan) ||
      !r.plan.length || r.plan.length > MOVES_MAX) return null;
  return r.plan.every(function (m) { return isObj(m) && moveKind(m.k) !== null && typeof m.name === 'string' && !!cleanTyped(m.name) && m.name.length <= MOVE_NAME_MAX + 20; }) ? r.plan : null;
}
function planDone(w) { var d = {}; (w && Array.isArray(w.moves) ? w.moves : []).forEach(function (m) { if (isNum(m.rj)) d[m.rj] = true; }); return d; }
function planLeft(r, w) {
  var pl = runPlan(r), d = planDone(w), out = [], lo = planOut(r, w);     // left out on purpose are not still to do (038)
  if (pl) pl.forEach(function (m, j) { if (!d[j] && lo.indexOf(j) < 0) out.push(j); });
  return out;
}
function leftWords(n, k) { return (n ? '; ' + movesCount(n) + ' not done, left out' : '') + (k ? '; ' + k + ' left out on purpose' : ''); }     // D287; 038
// 038 (R133, R134, R138, D306)
function planOut(r, w) {
  var pl = runPlan(r), o = [];
  if (pl && w && Array.isArray(w.out)) w.out.forEach(function (j) { if (pl[j] && o.indexOf(j) < 0 && !planDone(w)[j]) o.push(j); });
  return o;
}
function outNames(r, w) { var pl = runPlan(r); return planOut(r, w).map(function (j) { return cleanTyped(pl[j].name).slice(0, MOVE_NAME_MAX); }); }
function withOut(text, names) { return names.length ? (text ? text + '\n' : '') + 'Left out: ' + names.join(', ') : text; }
// Set boxes: a Weights or PT move with 1 to 10 sets (whole numbers).
function setBoxes(m) {
  var mk = moveKind(m.k);
  if (!mk || !mk.boxes.some(function (b) { return b[0] === 'sets'; })) return 0;
  return /^\d+$/.test(m.sets || '') && Number(m.sets) >= 1 && Number(m.sets) <= SETBOX_MAX ? Number(m.sets) : 0;
}
function wkCur(w) { return w && isNum(w.cur) && w.moves[w.cur] && w.moves[w.cur].s && !hmOk(w.moves[w.cur].e) ? w.moves[w.cur] : null; }
function wkStopCur(w, d) { var m = wkCur(w); if (m) m.e = timeStr(d || new Date()); if (w) w.cur = null; return m; }
// A move still running when the workout ends: ended at the workout's end, when it is known.
function endCur(moves, w, hhmm) { if (hmOk(hhmm)) moves.forEach(function (m) { if (m.s === true && !hmOk(m.e)) m.e = hhmm; }); }     // 038-2: every started move with no end (AO F2)
function wkSetTap(w, k) {
  var m = wkCur(w), n = m ? setBoxes(m) : 0;
  if (!m || !n) { wkRedraw('', false); return; }
  var done = isNum(m.sd) ? m.sd : 0, now = timeStr(new Date());
  if (!Array.isArray(m.st)) m.st = [];
  if (k < done) {                                                        // a done box tapped again: only the last one goes back
    if (k !== done - 1) { wkRedraw('', false); return; }
    m.sd = done - 1; m.st = m.st.slice(0, m.sd);
  } else {                                                               // the next set done; the last one ends the move (D306)
    m.sd = done + 1; m.st = m.st.slice(0, done).concat([now]);
    if (m.sd >= n) { m.e = now; w.cur = null; }
  }
  wkTouch(); storeDraft(true); wkRedraw('', false);
  shieldTaps(TAP_SHIELD_MS);
}
function okWord(e) { return e && (e.i >= 0 || planEdit(e)) ? 'Done' : 'Add this move'; }
// The routine's move a box was opened for from Still to do, while the workout is still that routine's (035-2, AL F3).
function planEdit(e) {
  var pl = e && e.i < 0 && isNum(e.rj) ? runPlan(state.running) : null;
  return pl && pl[e.rj] ? pl[e.rj] : null;
}
// What a box opened from a name holds, to tell whether anything in it was changed (035-2).
function editSig(e) {
  return JSON.stringify([MOVE_FIELDS.map(function (f) { return String(e[f] || '').trim(); }), e.each === true, cleanTyped(e.band || '')].concat(e.bike === true ? [true] : []));     // as 036-2 without the tick (037-2, AN F3)
}
// A move of the plan as done now (G035-3, D288): the newest move of that name (other capitals the same) in this workout or
// any workout saved on this phone; only the boxes of the plan's kind.
function lastFor(pm) {
  var key = nameKey(pm.name), mk = moveKind(pm.k), o = { k: pm.k, name: cleanTyped(pm.name).slice(0, MOVE_NAME_MAX) }, hit = null;
  var here = state.wkd && state.running && state.wkd.id === state.running.id ? state.wkd.moves.slice().reverse() : [];
  var saved = state.wk && state.wk.lastMoves ? state.wk.lastMoves : ((state.wk && state.wk.names) || []);     // by when done (035-2, AL F2)
  here.concat(saved).some(function (m) { if (moveKind(m.k) && nameKey(m.name) === key) { hit = m; return true; } return false; });
  if (hit) {
    mk.boxes.forEach(function (b) { if (typeof hit[b[0]] === 'string' && hit[b[0]] !== '') o[b[0]] = hit[b[0]]; });
    if (mk.each && hit.each === true) o.each = true;
    if (mk.bike && hit.bike === true) o.bike = true;                    // 037
    if (mk.band && typeof hit.band === 'string' && hit.band !== '') o.band = hit.band;
  }
  return o;
}
function lastLine(pm) {
  var mk = moveKind(pm.k);
  if (!mk.boxes.length) return mk.name;
  if (!state.wk || state.wk.names === null) return 'Reading last time…';
  if (state.wk.namesFailed) return 'Last time could not be read';
  var p = moveParts(lastFor(pm));
  return p.length ? 'Last time: ' + p.join(' · ') : 'No numbers from before';     // G035-2
}
function movesCount(n) { return n + (n === 1 ? ' move' : ' moves'); }
function wkOf(run) { return run && state.wkd && state.wkd.id === run.id ? state.wkd : null; }
function wkRev() { return (state.wk && state.wk.rev || 0) + 1; }
function emptyEdit(i, k) {
  var e = { i: i, k: k || null, name: '', each: false, bike: false, band: '' };
  MOVE_FIELDS.forEach(function (f) { e[f] = ''; });
  return e;
}
function normMove(m) {
  var o = { k: m.k, name: m.name };
  MOVE_FIELDS.forEach(function (f) { if (typeof m[f] === 'string' && m[f] !== '') o[f] = m[f]; });
  if (m.each === true) o.each = true;
  if (m.bike === true) o.bike = true;                                   // 037
  if (typeof m.band === 'string' && m.band !== '') o.band = m.band;     // 032
  if (hmOk(m.t)) o.t = m.t;                                             // 032
  if (m.s === true) o.s = true;                                         // 038: started with Start
  if (hmOk(m.e)) o.e = m.e;                                             // 038: its end
  if (isNum(m.sd) && m.sd >= 0 && m.sd <= SETBOX_MAX) o.sd = Math.floor(m.sd);
  if (Array.isArray(m.st)) o.st = m.st.filter(hmOk).slice(0, SETBOX_MAX);
  return o;
}
function normEdit(e) {
  var o = emptyEdit(e.i, moveKind(e.k) ? e.k : null);
  if (typeof e.name === 'string') o.name = e.name;
  MOVE_FIELDS.forEach(function (f) { if (typeof e[f] === 'string') o[f] = e[f]; });
  o.each = e.each === true;
  o.bike = e.bike === true;                                             // 037
  if (typeof e.band === 'string') o.band = e.band;                      // 032
  if (isNum(e.rj) && e.rj >= 0 && e.rj < MOVES_MAX && Math.floor(e.rj) === e.rj) o.rj = e.rj;     // a plan's move (035)
  if (typeof e.base === 'string' && e.base.length <= 1000) o.base = e.base;                        // 035-2
  return o;
}
// A stored list of moves as the page uses it: moves and a half-typed move it cannot use are left out (028-3; Agent AE, W2).
function normWk(v) {
  var all = Array.isArray(v.moves) ? v.moves : [];
  var ms = all.filter(moveOk).slice(0, MOVES_MAX);
  var ed = v.edit && editOk(v.edit) ? normEdit(v.edit) : null;
  // A change to a move, when a move was left out: its place may no longer be that move's, so it is not kept (028-4; Agent AE, R4).
  if (ed && ed.i >= 0 && (ms.length !== all.length || ed.i >= ms.length)) ed = null;
  var o = { id: v.id, moves: ms.map(normMove), edit: ed };
  // 038: the move running (only if nothing was left out and it has no end) and the routine's moves left out today.
  if (ms.length === all.length && isNum(v.cur) && v.cur >= 0 && v.cur < o.moves.length && Math.floor(v.cur) === v.cur && o.moves[v.cur].s && !o.moves[v.cur].e) o.cur = v.cur;
  if (Array.isArray(v.out)) { var so = {}; o.out = v.out.filter(function (j) { if (!isNum(j) || j < 0 || j >= MOVES_MAX || Math.floor(j) !== j || so[j]) return false; so[j] = true; return true; }); }
  var seenRj = {};                                                       // each plan place once (035)
  ms.forEach(function (m, i) { if (isNum(m.rj) && m.rj >= 0 && m.rj < MOVES_MAX && Math.floor(m.rj) === m.rj && !seenRj[m.rj]) { seenRj[m.rj] = true; o.moves[i].rj = m.rj; } });
  // Breaks and a pause (033): kept when they read right, each place no further than the moves kept.
  var bs = Array.isArray(v.breaks) ? v.breaks.filter(breakOk).slice(0, BREAKS_MAX) : [];
  if (bs.length) o.breaks = bs.map(function (br) { return { i: Math.min(br.i, o.moves.length), a: br.a, b: br.b }; });
  if (msOk(v.pausedAt)) { o.pausedAt = v.pausedAt; o.pausedI = isNum(v.pausedI) && v.pausedI >= 0 ? Math.min(Math.floor(v.pausedI), o.moves.length) : o.moves.length; }
  if (Array.isArray(v.xs)) {                                             // My Exercises (041): one per exercise, as it reads
    var sx = {};
    o.xs = v.xs.filter(function (e) { if (!isObj(e) || typeof e.x !== 'string' || !EXERCISE_ID.test(e.x) || sx[e.x]) return false; sx[e.x] = true; return true; })
               .slice(0, EXERCISES_MAX).map(normX);
  }
  if (Array.isArray(v.xadd)) {                                           // added for today from the list (042)
    var sa = {};
    o.xadd = v.xadd.filter(function (id) { if (typeof id !== 'string' || !EXERCISE_ID.test(id) || sa[id]) return false; sa[id] = true; return true; }).slice(0, EXERCISES_MAX);
  }
  return o;
}
// How long (032, G032-5): "1 min 30 sec", "45 sec", "2 min"; nothing typed, nothing; both 0, "0 sec".
function howLongText(m) {
  var a = m.hm && Number(m.hm) > 0 ? m.hm + ' min' : '', b = m.hs && Number(m.hs) > 0 ? m.hs + ' sec' : '';
  if (!a && !b) return m.hm || m.hs ? '0 sec' : '';
  return a + (a && b ? ' ' : '') + b;
}
// One move as it reads, by its parts: "3 × 20", "12 lb", "each side"; "15 min", "level 6", "speed 22";
// a PT move "2 × 20", "1 min 30 sec", "green band", "each side" (032).
function moveParts(m) {
  var p = [];
  var sx = m.s === true && hmOk(m.e) && isNum(m.sd) && m.sd >= 1 && setBoxes(m) && m.sd < Number(m.sets) ? m.sd + ' of ' : '';     // 038: stopped early after a set or more, "2 of 3 sets × 20"
  if (m.k === 'p') {
    if (m.sets && m.reps) p.push(sx ? sx + m.sets + ' sets × ' + m.reps : m.sets + ' × ' + m.reps);
    else if (m.sets) p.push(sx + m.sets + (m.sets === '1' ? ' set' : ' sets'));
    else if (m.reps) p.push(m.reps + (m.reps === '1' ? ' rep' : ' reps'));
    var hl = howLongText(m);
    if (hl) p.push(hl + ' planned');                                   // 037 (R137): the time planned
    if (m.band) p.push(/(^|\s)band$/i.test(m.band) ? m.band.toLowerCase() : m.band.toLowerCase() + ' band');     // "Green band" once (032-2)
    if (m.each) p.push('each side');
  } else if (m.k === 'w') {
    var sec = m.sec;
    if (m.sets && m.reps) p.push(sx ? sx + m.sets + ' sets × ' + m.reps : m.sets + ' × ' + m.reps);
    else if (m.sets && sec) { p.push((sx ? sx + m.sets + ' sets' : m.sets) + ' × ' + sec + ' sec held'); sec = ''; }     // 038-2 (AO F4)
    else if (m.sets) p.push(sx + m.sets + (m.sets === '1' ? ' set' : ' sets'));
    else if (m.reps) p.push(m.reps + (m.reps === '1' ? ' rep' : ' reps'));
    if (sec) p.push(sec + ' sec held');
    if (m.lb) p.push(m.lb + ' lb');
    if (m.each) p.push('each side');
    if (m.bike) p.push('while on the bike');                           // 037 (R136, D307)
  } else if (m.k === 'b') {
    if (m.min) p.push(m.min + ' min');
    if (m.level) p.push('level ' + m.level);
    if (m.speed) p.push('speed ' + m.speed);
  }
  return p;
}
// In the sheet and today's list: "Heel slides, 3 × 20, each side", one move per line (G35, G028-8).
// Since 032 the time it was added comes first: "1:10 PM Heel slides, 3 × 20, each side" (D260); a move without one, as before.
function moveText(m) { var p = moveParts(m); return (hmOk(m.t) ? timeSpan(m, false) + ' ' : '') + m.name + (p.length ? ', ' + p.join(', ') : '') + (m.s === true && !hmOk(m.e) ? ' (not stopped)' : ''); }
// A move's time (038): "7:15 PM to 7:18 PM" once it has an end in another minute; running, "started 7:15 PM, running".
function timeSpan(m, running) {
  if (hmOk(m.e) && m.e !== m.t) return ampm(m.t) + ' to ' + ampm(m.e);
  if (running) return 'started ' + ampm(m.t) + ', running';
  return ampm(m.t);
}
function movesText(ms) { return ms.map(moveText).join('\n'); }
// For the copy for the app: the kind's name and each number by name (G028-8).
function moveData(m) {
  var o = { kind: (moveKind(m.k) || { name: '' }).name, name: m.name };
  var names = { sets: 'sets', reps: 'reps', lb: 'pounds', sec: 'seconds', min: 'minutes', level: 'level', speed: 'speed',
                hm: 'plannedMinutes', hs: 'plannedSeconds' };     // 037 (R137): planned; howLong... before 037
  MOVE_FIELDS.forEach(function (f) { if (typeof m[f] === 'string' && m[f] !== '') o[names[f]] = m[f]; });
  if (m.each === true) o.eachSide = true;
  if (m.bike === true) o.whileOnBike = true;                                 // 037
  if (m.s === true) o.timed = true;                                          // 038
  if (hmOk(m.e)) o.end = m.e;
  if (isNum(m.sd)) o.setsDone = m.sd;
  if (Array.isArray(m.st) && m.st.length) o.setTimes = m.st.slice();
  if (typeof m.band === 'string' && m.band !== '') o.bandColor = m.band;     // 032
  if (hmOk(m.t)) o.time = m.t;                                               // 032
  return o;
}
// The moves as data in the copy for the app, unless that would make the copy longer than the sheet takes (45,000
// characters; program 001-5): then the Moves column alone carries them, so the entry is never turned away for it.
function addMoves(pl, moves) {
  if (!Array.isArray(moves) || !moves.length) return;
  pl.app.moves = moves.map(moveData);
  if (JSON.stringify(pl.app).length > 40000) delete pl.app.moves;
}
// What is in the move box that the list does not hold yet: a new move with anything typed, or a move opened and changed (028-4).
function editPending(w) {
  var e = w && w.edit;
  if (!e) return false;
  if (e.i < 0 && planEdit(e) && typeof e.base === 'string') return editSig(e) !== e.base;     // 035-2
  if (e.i < 0) return editHas(e);
  var m = w.moves[e.i];
  if (!m) return editHas(e);
  if (e.k !== m.k || cleanTyped(e.name) !== m.name || (e.each === true) !== (m.each === true) || (e.bike === true) !== (m.bike === true)) return true;
  if (cleanTyped(e.band) !== (m.band || '')) return true;     // 032
  return MOVE_FIELDS.some(function (f) { var a = String(e[f] || '').trim(), b = m[f] || ''; return a !== b && !(a !== '' && b !== '' && sameAmount(a, b)); });
}
function pendingWords(w) {
  return w.edit && w.edit.i >= 0 ? 'a change to ' + (w.moves[w.edit.i] ? w.moves[w.edit.i].name : 'a move') + ' that is not kept yet' : 'a move that is not in its list yet';
}
function editHas(e) {
  return !!e && (!!cleanTyped(e.name) || e.each === true || e.bike === true || !!cleanTyped(e.band) || MOVE_FIELDS.some(function (f) { return typeof e[f] === 'string' && e[f].trim() !== ''; }));
}
// The entry being changed is a workout with moves: recorded with them, or running with moves kept (028-3).
function fixHasMoves() {
  var fx = state.fix;
  if (!fx) return false;
  if (typeof fx.orig['Moves'] === 'string' && /\S/.test(fx.orig['Moves'])) return true;
  var r = state.running;
  return !!(r && r.id === fx.id && wkOf(r) && (wkOf(r).moves.length || editPending(wkOf(r))));     // a half-typed one too (028-4)
}
// A workout running with breaks or paused (033-2, AJ F1): not changed to a walk either.
function fixHasBreaks() {
  var fx = state.fix, r = state.running;
  return !!(fx && r && r.id === fx.id && wkOf(r) && ((wkOf(r).breaks || []).length || isNum(wkOf(r).pausedAt)));
}
function wkCanEdit() {
  var r = state.running;
  return !!(r && r.kind !== 'Walk' && !state.unread.running && !state.unread[KEY_WK] && state.loaded && !state.reading);
}
function wkTouch() { state.edits[KEY_WK] = (state.edits[KEY_WK] || 0) + 1; }
function wkEnsure() {
  var r = state.running;
  if (!state.wkd || state.wkd.id !== r.id) state.wkd = { id: r.id, moves: [], edit: null };
  return state.wkd;
}
function wkRedraw(note, bad) {
  if (!state.wk) return;
  state.wk.rev = wkRev();
  state.wk.note = note || '';
  state.wk.bad = !!bad;
  render();
}
// A note on the Workout screen without drawing it again, so typing in a box goes on (028-4; Agent AE, R1).
function wkNoteQuiet(text) {
  if (!state.wk) return;
  state.wk.note = text; state.wk.bad = true;
  var n = el('wknote');
  if (!n) {
    var run = document.querySelector('#sc-Workout .wkrun');
    if (!run) return;
    n = document.createElement('div'); n.id = 'wknote';
    run.parentNode.insertBefore(n, run.nextSibling);
  }
  n.className = 'munote bad';
  n.textContent = text;
}
function openWorkout() {
  var r = state.running;
  if (!r || r.kind === 'Walk' || fixOn('Intraday') || !state.loaded) return;
  if (state.unread[KEY_WK]) { showError(WK_UNREAD); return; }
  armedId = null;
  storeDraft(true);
  closePad();
  closeTpad();
  el('nothing').hidden = true;
  state.wk = { rev: wkRev(), note: '', bad: false, names: null, day: dateStr(new Date()) };
  render();
  window.scrollTo(0, 0);
  shieldTaps(TAP_SHIELD_MS);
  wkLoadNames();
  if (myEx(r)) loadExercises().then(function () { if (state.wk) wkRedraw(state.wk.note, state.wk.bad); });     // 041
}
function closeWorkout() {
  state.wk = null;
  storeDraft(true);
  render();
  window.scrollTo(0, 0);
  shieldTaps(TAP_SHIELD_MS);
}
// Names used before (D205, G028-4): of moves saved on this phone, the newest first, and of this workout.
function wkLoadNames() {
  newestEntries().then(function (newest) {
    if (!state.wk) return;
    var seen = [];
    Object.keys(newest).map(function (id) { return newest[id]; })
      .filter(function (v) { return v && v.state !== 'undone' && !!v.test === !!state.test && Array.isArray(v.moves); })
      .sort(function (a, b) { return (b.seq || 0) - (a.seq || 0); })
      .forEach(function (v) { v.moves.slice().reverse().forEach(function (m) { if (moveOk(m)) seen.push(normMove(m)); }); });     // whole moves (032)
    // For last time (035-2, AL F2): the workouts in the order they happened (their date and time), not as last saved.
    var whenKey = function (v) {
      var f = isObj(v.fields) ? v.fields : {};
      return (isDay(f['Calendar date']) ? f['Calendar date'] : (isDay(f['Log day']) ? f['Log day'] : '')) + ' ' + (isHM(f['Time']) ? f['Time'] : '');
    };
    var lastMoves = [];
    Object.keys(newest).map(function (id) { return newest[id]; })
      .filter(function (v) { return v && v.state !== 'undone' && !!v.test === !!state.test && Array.isArray(v.moves); })
      .sort(function (a, b) { var ka = whenKey(a), kb = whenKey(b); return ka < kb ? 1 : (ka > kb ? -1 : (b.seq || 0) - (a.seq || 0)); })
      .forEach(function (v) { v.moves.slice().reverse().forEach(function (m) { if (moveOk(m)) lastMoves.push(normMove(m)); }); });
    state.wk.lastMoves = lastMoves;
    var lastX = {};                                                      // 041: each exercise's numbers the last time it was done
    Object.keys(newest).map(function (id) { return newest[id]; })
      .filter(function (v) { return v && v.state !== 'undone' && !!v.test === !!state.test && Array.isArray(v.xrows); })
      .sort(function (a, b) { var ka = whenKey(a), kb = whenKey(b); return ka < kb ? 1 : (ka > kb ? -1 : (b.seq || 0) - (a.seq || 0)); })
      .forEach(function (v) { v.xrows.forEach(function (x) { if (isObj(x) && typeof x.x === 'string' && !lastX[x.x]) lastX[x.x] = x; }); });
    state.wk.lastX = lastX;
    state.wk.names = seen;
    wkRedraw(state.wk.note, state.wk.bad);
  }, function () { if (state.wk) { state.wk.names = []; state.wk.namesFailed = true; state.wk.lastX = {}; state.wk.lastXFailed = true; wkRedraw(state.wk.note, state.wk.bad); } });     // 035, 041
}
// Since 032 (D257, G032-1, G032-2): every name used before, of every kind, newest first (this workout's own moves first),
// the same name in other capitals once, as last typed; each with its last move, to fill in when tapped.
function wkRecent() {
  var w = state.wkd && state.running && state.wkd.id === state.running.id ? state.wkd.moves.slice().reverse() : [];
  return w.concat((state.wk && state.wk.names) || []);
}
function wkNameList(k) {
  var out = [], keys = {};
  wkRecent().forEach(function (m) {
    var key = nameKey(m.name);
    if (!key || keys[key] || !moveKind(m.k) || (k && m.k !== k)) return;     // one kind's names (037-2, AN F1)
    keys[key] = true;
    out.push(m);
  });
  return out;
}
// Band colors used before (G032-4), newest first, the same color in other capitals once, as last typed.
function wkBandList() {
  var out = [], keys = {};
  wkRecent().forEach(function (m) {
    var b = cleanTyped(m.band), key = b.toLowerCase();
    if (!key || keys[key]) return;
    keys[key] = true;
    out.push(b);
  });
  return out;
}
var wkDrawn = 0;
function renderWorkout() {
  var open = !!state.wk;
  document.body.classList.toggle('wkopen', open);
  var sc = el('sc-Workout');
  sc.hidden = !open;
  if (!open) { if (wkDrawn) { sc.textContent = ''; wkDrawn = 0; } return; }
  if (state.wk.rev === wkDrawn) return;
  wkDrawn = state.wk.rev;
  sc.textContent = '';
  var add = function (parent, tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    parent.appendChild(e);
    return e;
  };
  if (state.running && myEx(state.running)) { renderMyEx(sc, add); return; }     // 041
  var r = state.running, w = wkOf(r), moves = w ? w.moves : [], ed = w ? w.edit : null;
  var plan = runPlan(r);                                                 // a routine (035)
  var bar = add(sc, 'div', 'mubar');
  var back = add(bar, 'button', 'muback', '‹ Intraday');
  back.type = 'button'; back.id = 'wkback';
  add(bar, 'span', 'muttl', 'Workout · ' + r.kind).id = 'wkttl';
  // Pause and Resume in the box at the top (033, D267).
  var wp = !!(w && isNum(w.pausedAt));
  var run = add(sc, 'div', 'wkrun' + (wp ? ' paused' : ''));
  var rtx = add(run, 'div', 'tx');
  if (wp) {
    add(rtx, 'b', '', 'Paused since ' + whenOf(dateStr(new Date(w.pausedAt)), timeStr(new Date(w.pausedAt)), dateStr(new Date())));
    add(rtx, 'span', '', 'Tap Resume when you start again.');
  } else {
    add(rtx, 'b', '', 'Running since ' + whenOf(r.startDate, r.startTime, dateStr(new Date())));
    var nbk = w && w.breaks ? w.breaks.length : 0, mbk = 0;
    if (nbk) w.breaks.forEach(function (br) { mbk += brMin(br); });
    if (plan) add(rtx, 'span', '', nbk ? nbk + (nbk === 1 ? ' break' : ' breaks') + ' so far (' + mbk + ' min). Tap Done after each move.' : 'Tap Done after each move. Its numbers are the ones from last time.');     // 035
    else add(rtx, 'span', '', nbk ? nbk + (nbk === 1 ? ' break' : ' breaks') + ' so far (' + mbk + ' min). Add each move as you do it.' : 'Add each move as you do it, or all at the end.');
  }
  var pbtn = add(run, 'button', wp ? 'wkresume' : 'wkpause', wp ? 'Resume' : 'Pause');
  pbtn.type = 'button'; pbtn.id = wp ? 'wkresumebtn' : 'wkpausebtn';
  if (state.wk.note) { var n = add(sc, 'div', 'munote' + (state.wk.bad ? ' bad' : ''), state.wk.note); n.id = 'wknote'; }
  var cm = wkCur(w);                                                     // the move running (038)
  if (cm) {
    var nw = add(sc, 'div', 'wknow');
    nw.id = 'wknow';
    add(nw, 'b', '', 'Now: ' + cm.name);
    var cp = moveParts(cm);
    add(nw, 'span', '', 'Started ' + ampm(cm.t) + (cp.length ? ' · ' + cp.join(' · ') : ''));
    var nbx = setBoxes(cm);
    if (nbx) {
      var srow = add(nw, 'div', 'wksets');
      srow.id = 'wksets';
      for (var sk = 0; sk < nbx; sk++) {
        var son = isNum(cm.sd) && sk < cm.sd;
        var cell = add(srow, 'div', 'wksetc');
        add(cell, 'span', 'wksn', String(sk + 1));
        var sbn = add(cell, 'button', 'wkset' + (son ? ' on' : ''), son ? '✓' : (cm.reps || (cm.sec ? cm.sec + 's' : 'set')));     // 038-2 (AO F5, F6)
        sbn.type = 'button'; sbn.setAttribute('data-s', String(sk)); sbn.setAttribute('aria-pressed', son ? 'true' : 'false');
      }
      add(nw, 'span', 'hint2', 'Tap a box as you finish each set. The last one ends the move.');
      var sq = add(nw, 'button', 'btn quiet', 'Stop here'); sq.type = 'button'; sq.id = 'wkstop';
    } else { var sp = add(nw, 'button', 'btn', 'Stop'); sp.type = 'button'; sp.id = 'wkstop'; }
  }
  var wbs = w && w.breaks ? w.breaks : [];
  var box = null;
  if (!plan || moves.length || wbs.length) {                             // a routine: Done only once something is (035, D286)
    add(sc, 'h3', '', plan ? 'Done' : 'Moves');
    box = add(sc, 'div', 'wkmoves');
    box.id = 'wkmoves';
  }
  if (!plan && !moves.length && !wbs.length) add(box, 'div', 'wknone', 'No moves yet.');
  if (box) wkLines(moves, wbs, function (m, i) {
    var b = add(box, 'button', 'wkmove' + (ed && ed.i === i ? ' on' : ''));
    b.type = 'button'; b.setAttribute('data-i', String(i));
    add(b, 'div', 'mn', m.name);
    var p = moveParts(m);
    if (hmOk(m.t)) p.unshift(timeSpan(m, !!w && w.cur === i && !hmOk(m.e)));     // 032 (D260); 038
    if (p.length) add(b, 'div', 'md', p.join(' · '));
  }, function (br) {                         // a break, in its place (033)
    var k = add(box, 'div', 'wkmove wkbreak');
    add(k, 'div', 'mn', 'Break');
    add(k, 'div', 'md', hmAt(br.a) + ' to ' + hmAt(br.b) + ' · ' + brMin(br) + ' min');
  });
  var edDrawn = false;
  if (plan) {
    // Still to do (035, D286): the plan's moves not done, in the plan's order; a name tapped opens its box in its place (D289).
    if (ed && ed.i >= 0) { drawWkEdit(sc, add, ed, moves); edDrawn = true; }
    add(sc, 'h3', '', 'Still to do');
    var left = planLeft(r, w), tb = null, afterBox = false, lo = planOut(r, w);
    if (!left.length) { tb = add(sc, 'div', 'wkmoves'); tb.id = 'wktodo'; add(tb, 'div', 'wknone', lo.length ? 'Nothing left to do.' : 'All the moves are done.'); }
    left.forEach(function (j) {
      if (ed && ed.i < 0 && ed.rj === j && planEdit(ed)) { drawWkEdit(sc, add, ed, moves); edDrawn = true; tb = null; afterBox = true; return; }
      if (!tb) {                                                         // made when a row needs it (035-2)
        tb = add(sc, 'div', 'wkmoves' + (afterBox ? ' wktodo2' : ''));
        if (!el('wktodo')) tb.id = 'wktodo';
        if (afterBox) tb.style.marginTop = '10px';
      }
      var row = add(tb, 'div', 'wktrow');
      var nb = add(row, 'button', 'wktname');
      nb.type = 'button'; nb.setAttribute('data-j', String(j));
      add(nb, 'div', 'mn', plan[j].name);
      add(nb, 'div', 'md', lastLine(plan[j]));
      var db = add(row, 'button', 'btn wkdone', 'Done');
      db.type = 'button'; db.setAttribute('data-j', String(j));
      var sb = add(row, 'button', 'btn wkstartj', 'Start');               // 038
      sb.type = 'button'; sb.setAttribute('data-j', String(j));
    });
    if (lo.length) {                                                     // left out today (038)
      add(sc, 'h3', '', 'Left out today');
      var lb = add(sc, 'div', 'wkmoves');
      lb.id = 'wkleft';
      lo.forEach(function (j) {
        var row = add(lb, 'div', 'wktrow');
        var nb = add(row, 'div', 'wktname');
        add(nb, 'div', 'mn', plan[j].name);
        var pb = add(row, 'button', 'btn quiet wkputj', 'Put back');
        pb.type = 'button'; pb.setAttribute('data-j', String(j));
      });
    }
  }
  if (ed && !edDrawn) drawWkEdit(sc, add, ed, moves);
  else if (!ed && moves.length < MOVES_MAX) {
    var am = add(sc, 'button', 'muadd', '+ Add a move');
    am.type = 'button'; am.id = 'wkadd'; am.style.marginTop = '10px';
  } else if (!ed) add(sc, 'div', 'hint', 'A workout can hold up to ' + MOVES_MAX + ' moves.');
  if (!plan && !ed && moves.length) {                                    // 037 (R135)
    if (state.wk.rts) {
      var rb = add(sc, 'div', 'wkedit');
      rb.id = 'wkrtbox';
      add(rb, 'div', 't', 'Save these moves as a routine');
      add(rb, 'div', 'hint', 'It keeps each move’s name and kind, in this order (' + movesCount(moves.length) + '). When you start it from Workout, each move fills in the numbers from the last time you did it.').style.margin = '0 0 6px';
      add(rb, 'label', 'wklbl', 'Routine name').setAttribute('for', 'wkrtname');
      var rn = add(rb, 'input', 'wkname');
      rn.id = 'wkrtname'; rn.type = 'text'; rn.autocomplete = 'off'; rn.maxLength = USUAL_NAME_TYPED_MAX; rn.placeholder = 'Name, like Monday weights';     // a made-up example
      rn.value = state.wk.rts.name || '';
      var rtw = add(rb, 'div', 'wktwo');
      var rc = add(rtw, 'button', 'btn quiet', 'Cancel'); rc.type = 'button'; rc.id = 'wkrtcancel';
      var rs = add(rtw, 'button', 'btn', 'Save routine'); rs.type = 'button'; rs.id = 'wkrtsave';
    } else {
      var sr = add(sc, 'button', 'muadd', 'Save these moves as a routine');
      sr.type = 'button'; sr.id = 'wksavert';
    }
  }
  var end = add(sc, 'button', 'wkend', 'End workout');
  end.type = 'button'; end.id = 'wkendbtn';
  add(sc, 'div', 'hint', plan ? 'End workout saves it at once, with the moves marked Done, and you can Undo it on Intraday.'
                              : 'End workout saves it at once, with its moves, and you can Undo it on Intraday.').style.margin = '8px 12px 0';
}
function drawWkEdit(sc, add, ed, moves) {
  var bx = add(sc, 'div', 'wkedit');
  bx.id = 'wkedit';
  var rjEd = !!planEdit(ed) && !!moveKind(ed.k);                          // a plan's move, opened from Still to do (035, D289; 035-2)
  add(bx, 'div', 't', ed.i >= 0 && moves[ed.i] ? moves[ed.i].name : (rjEd ? ed.name : 'New move'));
  if (rjEd) {
    var lp = moveKind(ed.k).boxes.length ? moveParts(lastFor({ k: ed.k, name: ed.name })) : [];
    add(bx, 'div', 'wklast', moveKind(ed.k).name + (moveKind(ed.k).boxes.length ? (state.wk && state.wk.namesFailed ? ' · last time could not be read' : (lp.length ? ' · last time: ' + lp.join(' · ') : ' · no numbers from before')) : ''));
  }
  if (!rjEd) {                                                            // the kinds first (037, D305)
    var kr = add(bx, 'div', 'wkkind');
    MOVE_KINDS.forEach(function (mk) {
      var c = add(kr, 'button', 'choice' + (ed.k === mk.k ? ' on' : ''), mk.name);
      c.type = 'button'; c.setAttribute('data-k', mk.k); c.setAttribute('aria-pressed', ed.k === mk.k ? 'true' : 'false');
    });
  }
  var names = rjEd || !moveKind(ed.k) ? [] : wkNameList(ed.k);     // that kind's only, each from its newest use of that kind (037, 037-2)
  state.wk.chipMoves = names;
  if (names.length) {
    var ch = add(bx, 'div', 'wkchips');
    ch.id = 'wkchips';
    add(ch, 'span', 'l', 'Used before (tap one to fill it in):');
    var all = !!state.wk.allNames || names.length <= NAMES_FIRST;     // the 12 newest, then Show all (032-2, D263)
    names.forEach(function (m, j) {
      if (!all && j >= NAMES_FIRST) return;
      var x = cleanTyped(m.name);
      var c = add(ch, 'button', 'wkchip' + (ed.name && nameKey(ed.name) === nameKey(x) ? ' on' : ''), x);
      c.type = 'button'; c.setAttribute('data-name', x); c.setAttribute('data-j', String(j));
    });
    if (!all) { var sa = add(ch, 'button', 'wkall', 'Show all ' + names.length + ' names'); sa.type = 'button'; sa.id = 'wkallnames'; }
  }
  var mk0 = moveKind(ed.k);
  if (!mk0) {
    add(bx, 'div', 'hint', 'Pick the kind of move. Moves of that kind you’ve done before then show here, to tap.').style.margin = '0 0 6px';     // 037
  } else {
    if (!rjEd) {
      add(bx, 'label', 'wklbl', 'Move').setAttribute('for', 'wkname');
      var nm = add(bx, 'input', 'wkname');
      nm.id = 'wkname'; nm.type = 'text'; nm.autocomplete = 'off'; nm.maxLength = MOVE_NAME_MAX;
      nm.placeholder = mk0.k === 'w' ? 'Name, like Squats' : (mk0.k === 's' ? 'Name, like Hip stretch' : (mk0.k === 'p' ? 'Name, like Heel slides' : 'Name, like Rower'));     // made-up examples
      nm.value = ed.name;
    }
    var grid = function (boxes) {
      var g = add(bx, 'div', 'wkgrid');
      boxes.forEach(function (bxi) {
        var cell = add(g, 'div', '');
        add(cell, 'label', 'wklbl', bxi[1]).setAttribute('for', 'wkf-' + bxi[0]);
        var inp = add(cell, 'input', '');
        inp.id = 'wkf-' + bxi[0]; inp.type = 'text'; inp.inputMode = WHOLE_FIELDS[bxi[0]] ? 'numeric' : 'decimal'; inp.autocomplete = 'off'; inp.maxLength = MOVE_NUM_MAX;
        inp.setAttribute('data-f', bxi[0]); inp.placeholder = '–';
        inp.value = ed[bxi[0]] || '';
      });
    };
    if (mk0.band) {
      // PT (032): Sets and Reps, Band color with the colors used before, then How long in minutes and seconds.
      grid(mk0.boxes.filter(function (b) { return !WHOLE_FIELDS[b[0]]; }));
      add(bx, 'label', 'wksub', 'Band color').setAttribute('for', 'wkband');
      var bi = add(bx, 'input', 'wkband');
      bi.id = 'wkband'; bi.type = 'text'; bi.autocomplete = 'off'; bi.maxLength = BAND_MAX; bi.placeholder = '–';
      bi.value = ed.band || '';
      var bands = wkBandList();
      if (bands.length) {
        var bc = add(bx, 'div', 'wkchips');
        bc.id = 'wkbands';
        add(bc, 'span', 'l', 'Colors used before:');
        bands.forEach(function (x) {
          var c = add(bc, 'button', 'wkchip' + (ed.band && cleanTyped(ed.band).toLowerCase() === x.toLowerCase() ? ' on' : ''), x);
          c.type = 'button'; c.setAttribute('data-band', x);
        });
      }
      add(bx, 'div', 'wksub', 'Planned time');                     // 037 (R137)
      grid(mk0.boxes.filter(function (b) { return WHOLE_FIELDS[b[0]]; }));
    } else if (mk0.boxes.length) grid(mk0.boxes);
    if (mk0.each) {
      var ea = add(bx, 'button', 'wkeach' + (ed.each ? ' on' : ''));
      ea.type = 'button'; ea.id = 'wkeach'; ea.setAttribute('aria-pressed', ed.each ? 'true' : 'false');
      add(ea, 'i', '');
      ea.appendChild(document.createTextNode('Each side'));
    }
    if (mk0.bike) {                                                         // 037 (R136, D307)
      var bk = add(bx, 'button', 'wkeach' + (ed.bike ? ' on' : ''));
      bk.type = 'button'; bk.id = 'wkbike'; bk.setAttribute('aria-pressed', ed.bike ? 'true' : 'false'); bk.style.marginLeft = '8px';
      add(bk, 'i', '');
      bk.appendChild(document.createTextNode('While on the bike'));
    }
  }
  var two = add(bx, 'div', 'wktwo');
  if (ed.i >= 0) { var out = add(two, 'button', 'wkout', 'Take this move out'); out.type = 'button'; out.id = 'wkoutbtn'; }
  else { var cn = add(two, 'button', 'btn quiet', 'Cancel'); cn.type = 'button'; cn.id = 'wkcancel'; }
  var ok = add(two, 'button', 'btn', okWord(ed));
  ok.type = 'button'; ok.id = 'wkok';
  if (ed.i < 0) { var sg = add(two, 'button', 'btn wkgo', 'Start'); sg.type = 'button'; sg.id = 'wkstart'; }     // 038 (R133)
  if (ed.i < 0 && rjEd) { var lv = add(bx, 'button', 'btn quiet', 'Leave out today'); lv.type = 'button'; lv.id = 'wkleave'; lv.style.marginTop = '8px'; }     // 038 (R134)
  if (ed.i >= 0) { var cn2 = add(bx, 'button', 'btn quiet', 'Cancel'); cn2.type = 'button'; cn2.id = 'wkcancel'; cn2.style.marginTop = '8px'; }
}
// Checks a move and puts it in the list (new) or in its place (changed): a kind, a name, numbers where typed (G028-3).
function wkCommit(start) {
  if (!wkCanEdit()) { wkRedraw(state.unread[KEY_WK] ? WK_UNREAD : '', true); return; }
  var w = wkOf(state.running), ed = w && w.edit;
  if (!ed) return;
  var mk = moveKind(ed.k);
  if (!mk) { wkRedraw('Pick the kind of move first.', true); return; }
  var name = cleanTyped(ed.name).slice(0, MOVE_NAME_MAX);
  if (!name) { wkRedraw('Give the move a name.', true); focusLater('#wkname'); return; }
  var m = { k: mk.k, name: name };
  for (var j = 0; j < mk.boxes.length; j++) {
    var f = mk.boxes[j][0], v = String(ed[f] || '').trim();
    if (/^\d+\.$/.test(v)) v = v.slice(0, -1);               // "12." is 12 (028-3; Agent AE, N8c)
    if (v === '') continue;
    if (WHOLE_FIELDS[f]) {                                   // how long: whole numbers, seconds up to 59 (032, G032-5)
      if (!/^\d+$/.test(v) || v.length > MOVE_NUM_MAX) { wkRedraw('Planned time: type whole minutes and seconds, like 1 and 30, or leave them empty.', true); focusLater('#wkf-' + f); return; }
      if (f === 'hs' && Number(v) > 59) { wkRedraw('Seconds go up to 59. Put whole minutes in Minutes.', true); focusLater('#wkf-' + f); return; }
      m[f] = amountNorm(v);
      continue;
    }
    if (!AMOUNT_RE.test(v) || v.length > MOVE_NUM_MAX) { wkRedraw(mk.boxes[j][1] + ': type a number, like 3 or 12.5, or leave it empty.', true); focusLater('#wkf-' + f); return; }
    m[f] = amountNorm(v);
  }
  if (mk.each && ed.each) m.each = true;
  if (mk.bike && ed.bike) m.bike = true;                     // 037
  if (mk.band) {                                             // 032 (G032-4)
    var band = cleanTyped(ed.band);
    if (band.length > BAND_MAX) { wkRedraw('Band color: up to ' + BAND_MAX + ' letters.', true); focusLater('#wkband'); return; }
    if (band) m.band = band;
  }
  // The time it was added (032, G032-6): the phone's clock at Add this move; a move changed keeps its time.
  if (ed.i >= 0 && ed.i < w.moves.length) {
    var om = w.moves[ed.i];
    if (hmOk(om.t)) m.t = om.t;
    if (isNum(om.rj)) m.rj = om.rj;
    if (om.s === true) m.s = true;                                       // 038: its start, end and sets done kept
    if (hmOk(om.e)) m.e = om.e;
    if (isNum(om.sd) && setBoxes(m)) {
      var full = hmOk(om.e) && setBoxes(om) && om.sd >= setBoxes(om);                       // finished with every set: stays so (038-2, AO F3)
      m.sd = full ? setBoxes(m) : Math.min(om.sd, setBoxes(m)); m.st = (Array.isArray(om.st) ? om.st : []).slice(0, m.sd);
    }
  }
  else m.t = timeStr(new Date());     // always a real time of day
  if (!(ed.i >= 0 && ed.i < w.moves.length) && planEdit(ed)) {          // a plan's move (035): once only; otherwise an ordinary move (035-2, AL F3)
    if (planDone(w)[ed.rj]) { w.edit = null; wkTouch(); storeDraft(true); wkRedraw('That move is already done.', true); return; }
    m.rj = ed.rj;
  }
  if (!(ed.i >= 0 && ed.i < w.moves.length) && w.moves.length < MOVES_MAX && isNum(w.pausedAt)) wkResume(w, new Date());     // adding a move resumes (033, D268; not if refused, 033-2; 035 after the plan check)
  if (ed.i >= 0 && ed.i < w.moves.length) {
    w.moves[ed.i] = m;
    if (w.cur === ed.i && !hmOk(m.e) && setBoxes(m) && isNum(m.sd) && m.sd >= setBoxes(m)) { m.e = timeStr(new Date()); w.cur = null; }     // 038
  } else if (w.moves.length < MOVES_MAX) {
    if (start) { wkStopCur(w, new Date()); m.s = true; if (setBoxes(m)) { m.sd = 0; m.st = []; } }     // 038 (R133, D306)
    w.moves.push(m);
    if (start) { w.cur = w.moves.length - 1; shieldTaps(TAP_SHIELD_MS); }     // the screen changes under the finger (038-2)
  }
  else { wkRedraw('A workout can hold up to ' + MOVES_MAX + ' moves.', true); return; }
  w.edit = null;
  wkTouch();
  storeDraft(true);
  wkRedraw('', false);
  if (runPlan(state.running)) shieldTaps(TAP_SHIELD_MS);     // the list moves up under the finger (035-2, AL F1)
}
// Pause and Resume (033): the pause is kept with the moves; a break under a minute is not kept (G033-1).
function wkPause(w) {
  if (isNum(w.pausedAt)) return;
  wkStopCur(w, new Date());                                              // a move running stops at the pause (038)
  w.pausedAt = Date.now();
  w.pausedI = w.moves.length;
  wkTouch(); storeDraft(true); wkRedraw('', false);
  shieldTaps(TAP_SHIELD_MS);
}
function wkResume(w, now) {
  if (!isNum(w.pausedAt)) return;
  var br = { i: Math.min(isNum(w.pausedI) ? w.pausedI : w.moves.length, w.moves.length), a: w.pausedAt, b: now.getTime() };
  var res = '';
  if (brMin(br) >= 1 && breakOk(br)) {
    if ((w.breaks || []).length < BREAKS_MAX) { w.breaks = (w.breaks || []).concat([br]); res = 'kept'; } else res = 'full';
  }
  delete w.pausedAt;
  delete w.pausedI;
  return res;
}
function focusLater(sel) { setTimeout(function () { var f = document.querySelector(sel); if (f) { try { f.focus(); } catch (x) { /* ignore */ } } }, 0); }
function wireWorkout() {
  var sc = el('sc-Workout');
  sc.addEventListener('click', function (e) {
    var t = e.target && e.target.closest ? e.target.closest('button') : null;
    if (!t || !state.wk) return;
    if (t.id === 'wkback') { closeWorkout(); return; }
    if (t.id === 'wkendbtn') { endWorkout(); return; }
    if (!wkCanEdit()) { wkRedraw(state.unread[KEY_WK] ? WK_UNREAD : '', true); return; }
    var w = wkEnsure();
    if (myEx(state.running)) { xClick(t, w); return; }                                             // 041
    if (t.id === 'wkpausebtn') { wkPause(w); return; }                                                     // 033
    if (t.id === 'wkresumebtn') {
      var rr = wkResume(w, new Date());
      wkTouch(); storeDraft(true);
      wkRedraw(rr === 'full' ? 'A workout can hold up to ' + BREAKS_MAX + ' breaks; this one is not kept.' : '', rr === 'full');
      shieldTaps(TAP_SHIELD_MS);
      return;
    }
    if (t.id === 'wkadd') { state.wk.allNames = false; w.edit = emptyEdit(-1, null); wkTouch(); storeDraft(true); wkRedraw('', false); return; }
    if (t.id === 'wkallnames') { state.wk.allNames = true; wkRedraw('', false); return; }     // 032-2 (D263)
    if (t.id === 'wksavert') {                                                                     // 037 (R135)
      if (w.edit) { wkRedraw('Finish the move you are on first: tap ' + okWord(w.edit) + ', or Cancel.', true); return; }
      if (routinesLocked()) { wkRedraw(routinesLocked(), true); return; }
      state.wk.rts = { name: '' }; wkRedraw('', false); focusLater('#wkrtname'); return;
    }
    if (t.id === 'wkrtcancel') { state.wk.rts = null; wkRedraw('', false); return; }
    if (t.id === 'wkrtsave') { wkSaveRoutine(w); return; }
    if (t.classList.contains('wkset')) { wkSetTap(w, Number(t.getAttribute('data-s'))); return; }     // 038
    if (t.id === 'wkstop') { wkStopCur(w, new Date()); wkTouch(); storeDraft(true); wkRedraw('', false); shieldTaps(TAP_SHIELD_MS); return; }
    if (t.classList.contains('wkputj')) {
      var pjb = Number(t.getAttribute('data-j'));
      w.out = (Array.isArray(w.out) ? w.out : []).filter(function (x) { return x !== pjb; });
      wkTouch(); storeDraft(true); wkRedraw('', false); shieldTaps(TAP_SHIELD_MS); return;
    }
    if (t.classList.contains('wkdone') || t.classList.contains('wktname') || t.classList.contains('wkstartj')) {     // Still to do (035; Start 038)
      var pj = Number(t.getAttribute('data-j')), ppl = runPlan(state.running);
      if (!ppl || !ppl[pj] || planDone(w)[pj] || planOut(state.running, w).indexOf(pj) >= 0) { wkRedraw('', false); return; }
      if (w.edit && editPending(w)) { wkRedraw('Finish the move you are on first: tap ' + okWord(w.edit) + ', or Cancel.', true); return; }
      if (state.wk.names === null) { wkRedraw('One moment: the numbers from last time are still being read. Tap again.', true); return; }
      if (state.wk.namesFailed && (t.classList.contains('wkdone') || t.classList.contains('wkstartj')) && moveKind(ppl[pj].k).boxes.length) { wkRedraw('The numbers from last time could not be read on this phone just now. Tap the move’s name to put them in, or go back to Intraday and open the workout again.', true); return; }
      var lm = lastFor(ppl[pj]);
      if (t.classList.contains('wktname')) {                                                      // its box, filled in (D289)
        var re = emptyEdit(-1, lm.k);
        re.name = lm.name;
        MOVE_FIELDS.forEach(function (f) { if (typeof lm[f] === 'string') re[f] = lm[f]; });
        re.each = lm.each === true;
        re.bike = lm.bike === true;                                                                  // 037
        re.band = typeof lm.band === 'string' ? lm.band : '';
        re.rj = pj;
        re.base = editSig(re);                                                                       // 035-2
        state.wk.allNames = false;
        w.edit = re; wkTouch(); storeDraft(true); wkRedraw('', false);
        return;
      }
      if (w.moves.length >= MOVES_MAX) { wkRedraw('A workout can hold up to ' + MOVES_MAX + ' moves.', true); return; }
      if (isNum(w.pausedAt)) wkResume(w, new Date());                                             // Done while paused resumes (G035-7)
      lm.t = timeStr(new Date());                                                                  // the time of the tap (G035-4)
      lm.rj = pj;
      if (t.classList.contains('wkstartj')) { wkStopCur(w, new Date()); lm.s = true; if (setBoxes(lm)) { lm.sd = 0; lm.st = []; } }     // 038
      w.moves.push(lm);
      if (lm.s) w.cur = w.moves.length - 1;
      w.edit = null;
      wkTouch(); storeDraft(true); wkRedraw('', false);
      shieldTaps(TAP_SHIELD_MS);                                                                   // a second tap does not reach the next row
      return;
    }
    if (t.classList.contains('wkmove')) {
      if (w.edit && editPending(w) && w.edit.i !== Number(t.getAttribute('data-i'))) { wkRedraw('Finish the move you are on first: tap ' + okWord(w.edit) + ', or Cancel.', true); return; }
      var i = Number(t.getAttribute('data-i')), m = w.moves[i];
      if (!m) return;
      state.wk.allNames = false;     // 032-2
      var ed = emptyEdit(i, m.k);
      ed.name = m.name;
      MOVE_FIELDS.forEach(function (f) { if (typeof m[f] === 'string') ed[f] = m[f]; });
      ed.each = m.each === true;
      ed.bike = m.bike === true;                              // 037
      ed.band = typeof m.band === 'string' ? m.band : '';     // 032
      w.edit = ed; wkTouch(); storeDraft(true); wkRedraw('', false);
      return;
    }
    if (!w.edit) return;
    if (t.closest('.wkkind') && t.getAttribute('data-k')) {
      var k = t.getAttribute('data-k');
      if (w.edit.k !== k) {
        w.edit.k = k;
        var mk = moveKind(k);
        MOVE_FIELDS.forEach(function (f) { if (!mk.boxes.some(function (b) { return b[0] === f; })) w.edit[f] = ''; });
        if (!mk.each) w.edit.each = false;
        if (!mk.bike) w.edit.bike = false;  // 037
        if (!mk.band) w.edit.band = '';     // 032
        wkTouch(); storeDraft(true); wkRedraw('', false);
        focusLater('#wkname');
      }
      return;
    }
    if (t.hasAttribute('data-band')) { w.edit.band = t.getAttribute('data-band'); wkTouch(); storeDraft(true); wkRedraw('', false); return; }     // 032
    if (t.classList.contains('wkchip')) {
      // A name used before (032, D257, G032-3): its name, its kind and every box from the last time; the other boxes empty.
      var cm = state.wk.chipMoves && state.wk.chipMoves[Number(t.getAttribute('data-j'))];
      if (cm && moveKind(cm.k) && nameKey(cm.name) === nameKey(t.getAttribute('data-name'))) {
        var ne = emptyEdit(w.edit.i, cm.k);
        ne.name = cleanTyped(cm.name);
        MOVE_FIELDS.forEach(function (f) { if (typeof cm[f] === 'string') ne[f] = cm[f]; });
        ne.each = cm.each === true && !!moveKind(cm.k).each;
        ne.bike = cm.bike === true && !!moveKind(cm.k).bike;      // 037
        ne.band = moveKind(cm.k).band && typeof cm.band === 'string' ? cm.band : '';
        w.edit = ne;
      } else w.edit.name = t.getAttribute('data-name');
      wkTouch(); storeDraft(true); wkRedraw('', false);
      return;
    }
    if (t.id === 'wkeach') { w.edit.each = !w.edit.each; wkTouch(); storeDraft(true); wkRedraw('', false); return; }
    if (t.id === 'wkbike') { w.edit.bike = !w.edit.bike; wkTouch(); storeDraft(true); wkRedraw('', false); return; }     // 037
    if (t.id === 'wkcancel') { w.edit = null; wkTouch(); storeDraft(true); wkRedraw('', false); if (runPlan(state.running)) shieldTaps(TAP_SHIELD_MS); return; }     // 035-2
    if (t.id === 'wkoutbtn') {
      if (w.edit.i >= 0 && w.edit.i < w.moves.length) {
        var gone = w.edit.i;
        w.moves.splice(gone, 1);
        if (isNum(w.cur)) { if (w.cur === gone) w.cur = null; else if (w.cur > gone) w.cur--; }     // 038
        (w.breaks || []).forEach(function (br) { if (br.i > gone) br.i--; });       // each break stays in its place (033, G033-5)
        if (isNum(w.pausedAt) && isNum(w.pausedI) && w.pausedI > gone) w.pausedI--;
      }
      w.edit = null; wkTouch(); storeDraft(true); wkRedraw('', false);
      if (runPlan(state.running)) shieldTaps(TAP_SHIELD_MS);     // 035-2 (AL F1)
      return;
    }
    if (t.id === 'wkok') { wkCommit(); return; }
    if (t.id === 'wkstart') { wkCommit(true); return; }                                           // 038 (R133)
    if (t.id === 'wkleave') {                                                                      // 038 (R134)
      var lj = planEdit(w.edit) ? w.edit.rj : null;
      if (lj !== null && !planDone(w)[lj]) w.out = (Array.isArray(w.out) ? w.out : []).filter(function (x) { return x !== lj; }).concat([lj]);
      w.edit = null; wkTouch(); storeDraft(true); wkRedraw('', false); shieldTaps(TAP_SHIELD_MS); return;
    }
  });
  sc.addEventListener('input', function (e) {
    var t = e.target;
    if (!t || !state.wk || !wkCanEdit()) return;
    if (t.id === 'wkrtname') { if (state.wk.rts) state.wk.rts.name = t.value.slice(0, USUAL_NAME_TYPED_MAX); return; }     // 037
    if (myEx(state.running)) { xInput(t); return; }                                                // 041
    var w = wkOf(state.running);
    if (!w || !w.edit) return;
    if (t.id === 'wkname') w.edit.name = t.value.slice(0, MOVE_NAME_MAX);                                   // cut to the box's length (028-3)
    else if (t.id === 'wkband') w.edit.band = t.value.slice(0, BAND_MAX);                                   // 032
    else if (t.getAttribute('data-f')) w.edit[t.getAttribute('data-f')] = t.value.slice(0, MOVE_NUM_MAX);
    else return;
    wkTouch();
    storeDraft(false);
  });
}
// ------------------------------------------------------------------ My Exercises (041; R142, R143; D314, D315, D331 to D334)
//
// The workout screen for his exercise list (sketch 3 of 2026-11-29). Every exercise in use shows as a row, in the list's
// order and groups, with only its own boxes, filled from the last time it was done, else with the numbers it started with
// (G040-7, G041-3). Start stamps the start and Done the end, to the second; several can run at once; Take back takes a start
// or an end back (G041-5). What is typed or started is kept in "draft-workout" as xs, one per exercise touched:
// { x, rid, v, s, sa, e, ea, sets, reps, mm, ss, lb, lvl, bike, nm, bx }: x its ID; rid its row's ID in the Workouts tab and v
// the last version sent; s and e its start and end (HH:MM), sa and ea the same to the millisecond; the numbers as typed (mm
// and ss the minutes and seconds of Minutes); bike the "on the bike" tick; nm and bx its name and boxes when started, so a
// row can still be sent if it leaves the list meanwhile (bx: 1 Sets and Reps, 2 Minutes, 4 Lbs, 8 Level, 16 each side, 32
// on the bike, as in the picture). At the end each exercise started goes to the Workouts tab (G041-6).
var XS_FIELDS = ['sets', 'reps', 'mm', 'ss', 'lb', 'lvl'];
var XF_LABEL = { sets: 'sets', reps: 'reps', mm: 'minutes', ss: 'seconds', lb: 'pounds', lvl: 'level' };
var XROW_ID = /^wrow-[a-z0-9]{12}$/;
var XS_VALUE = /^[0-9]{0,4}(\.[0-9]{0,2})?$/;
function xsOk(xs) { return Array.isArray(xs) && xs.length <= EXERCISES_MAX && xs.every(function (e) { return isObj(e) && typeof e.x === 'string'; }); }
function normX(e) {
  var o = { x: e.x };
  if (typeof e.rid === 'string' && XROW_ID.test(e.rid)) o.rid = e.rid;
  if (isNum(e.v) && e.v >= 1 && e.v <= USUAL_VERSION_MAX && Math.floor(e.v) === e.v) o.v = e.v;
  if (hmOk(e.s) && msOk(e.sa)) {
    o.s = e.s; o.sa = e.sa;
    if (hmOk(e.e) && msOk(e.ea) && e.ea >= e.sa) { o.e = e.e; o.ea = e.ea; }
  }
  XS_FIELDS.forEach(function (f) { if (typeof e[f] === 'string' && XS_VALUE.test(e[f])) o[f] = e[f]; });
  if (typeof e.bike === 'boolean') o.bike = e.bike;
  if (typeof e.nm === 'string' && e.nm.length >= 1 && e.nm.length <= USUAL_NAME_TYPED_MAX + 20) o.nm = e.nm;
  if (isNum(e.bx) && e.bx >= 1 && e.bx <= 63 && Math.floor(e.bx) === e.bx) o.bx = e.bx;
  return o;
}
function exChoiceOk() { return !(state.ex && state.ex.ok && state.ex.value && !state.ex.value.list.length); }
function pickNames() { return (xrChoices().length ? 'a routine, ' : '') + (exChoiceOk() ? 'Walk or My Exercises' : 'Walk'); }     // 041-3 (AR W4); 042
function xList() { return state.ex && state.ex.ok && state.ex.value ? state.ex.value.list : null; }
function xById(id) { var l = xList(); return l ? l.filter(function (x) { return x.id === id; })[0] || null : null; }
function xRemovedById(id) {
  if (!state.ex || !state.ex.ok || !state.ex.value) return null;
  return (state.ex.value.removed || []).filter(function (x) { return x.id === id; }).pop() || null;
}
function xBits(x) { return (x.sr ? 1 : 0) + (x.min ? 2 : 0) + (x.lb ? 4 : 0) + (x.lvl ? 8 : 0) + (x.each ? 16 : 0) + (x.bike ? 32 : 0); }
function xFromSnap(e) {
  var b = isNum(e.bx) ? e.bx : 0;
  return { id: e.x, name: typeof e.nm === 'string' && e.nm ? e.nm : 'An exercise', sr: !!(b & 1), min: !!(b & 2), lb: !!(b & 4), lvl: !!(b & 8),
           each: !!(b & 16), bike: !!(b & 32) };
}
function xOf(e) { return xById(e.x) || xRemovedById(e.x) || xFromSnap(e); }
function xEntry(w, id) { return w && Array.isArray(w.xs) ? w.xs.filter(function (e) { return e.x === id; })[0] || null : null; }
function xCount(n) { return n === 0 ? 'no exercises' : n + (n === 1 ? ' exercise' : ' exercises'); }
function xStarted(w) { return w && Array.isArray(w.xs) ? w.xs.filter(function (e) { return !!e.s; }).length : 0; }
function xRid(w) {
  var used = {};
  (w && Array.isArray(w.xs) ? w.xs : []).forEach(function (e) { if (e.rid) used[e.rid] = true; });
  var id;
  do {
    var s = '';
    for (var i = 0; i < 12; i++) s += 'abcdefghijklmnopqrstuvwxyz0123456789'.charAt(Math.floor(Math.random() * 36));
    id = 'wrow-' + s;
  } while (used[id]);
  return id;
}
// Lbs as the sheet gets it (041-2; Agent AR, F3): a point alone is nothing, "5." is 5 and ".5" is 0.5.
function xLb(t) {
  var s = typeof t === 'string' ? t : '';
  if (s === '.' || s === '') return '';
  if (s.charAt(s.length - 1) === '.') s = s.slice(0, -1);
  if (s.charAt(0) === '.') s = '0' + s;
  return s.replace(/^0+(?=[0-9])/, '');                                  // "00.50" as 0.50 (041-3; AR N2)
}
// "3:00" as minutes and seconds; a plain number is minutes.
function splitMin(t) {
  if (typeof t !== 'string' || !t) return ['', ''];
  var p = t.split(':');
  return [p[0] || '', p.length > 1 ? (p[1] || '') : ''];
}
// The numbers a row starts with (G041-3): the last time it was done, else the ones it started with (G040-7).
function xStart(x) {
  var last = state.wk && state.wk.lastX ? state.wk.lastX[x.id] : null;
  var o = { sets: '', reps: '', mm: '', ss: '', lb: '', lvl: '', bike: false };
  if (last) {
    XS_FIELDS.forEach(function (f) { if (typeof last[f] === 'string' && XS_VALUE.test(last[f])) o[f] = last[f]; });
    o.bike = last.bike === true;
  } else {
    var mn = splitMin(x.n.min);
    o.sets = x.n.sets; o.reps = x.n.reps; o.mm = mn[0]; o.ss = mn[1]; o.lb = x.n.lb; o.lvl = x.n.lvl;
  }
  if (!x.sr) { o.sets = ''; o.reps = ''; }
  if (!x.min) { o.mm = ''; o.ss = ''; }
  if (!x.lb) o.lb = '';
  if (!x.lvl) o.lvl = '';
  if (!x.bike) o.bike = false;
  XS_FIELDS.forEach(function (f) { if (!XS_VALUE.test(o[f])) o[f] = ''; });
  return o;
}
function xVals(w, x) {
  var e = xEntry(w, x.id), st = xStart(x), o = {};
  XS_FIELDS.forEach(function (f) { o[f] = e && typeof e[f] === 'string' ? e[f] : st[f]; });
  o.bike = e && typeof e.bike === 'boolean' ? e.bike : st.bike;
  return o;
}
function xNew(w, x) {
  if (!Array.isArray(w.xs)) w.xs = [];
  if (w.xs.length >= EXERCISES_MAX) return null;
  var v = xVals(w, x), e = { x: x.id };
  XS_FIELDS.forEach(function (f) { e[f] = v[f]; });
  e.bike = v.bike;
  w.xs.push(e);
  return e;
}
function xMinText(v) {
  if (!v.mm && !v.ss) return '';
  var ss = v.ss ? String(Number(v.ss)) : '0';
  return (v.mm ? String(Number(v.mm)) : '0') + ':' + (ss.length < 2 ? '0' + ss : ss);
}
// "3 × 20", "3:00 min", "5 lb", "level 4", "each side", "on the bike": a row's numbers as they read.
function xParts(x, v) {
  var p = [];
  if (x.sr && (v.sets || v.reps)) p.push((xTidy(v.sets) || '–') + ' × ' + (xTidy(v.reps) || '–'));
  if (x.min && xMinText(v)) p.push(xMinText(v) + ' min');
  if (x.lb && xLb(v.lb)) p.push(xLb(v.lb) + ' lb');
  if (x.lvl && v.lvl) p.push('level ' + xTidy(v.lvl));
  if (x.each) p.push('each side');
  if (x.bike && v.bike) p.push('on the bike');
  return p;
}
// A box the sheet could not take as it is (only seconds over 59 can be typed): said before anything is saved.
function xBad(w) {
  var bad = null;
  (w && Array.isArray(w.xs) ? w.xs : []).forEach(function (e) {
    if (!bad && e.s && typeof e.ss === 'string' && e.ss !== '' && Number(e.ss) > 59) bad = xOf(e).name;
  });
  return bad === null ? '' : 'Seconds go up to 59. Change the Minutes of ' + bad + ' first.';
}
// One exercise's row as kept with the end and sent (G041-6): only the boxes it has, its times, its name.
function xRowOf(run, x, e) {
  var r = { rid: e.rid, v: e.v, x: e.x, nm: x.name, bx: xBits(x), s: e.s, sa: e.sa };
  if (e.e) { r.e = e.e; r.ea = e.ea; }
  var v = { sets: e.sets || '', reps: e.reps || '', mm: e.mm || '', ss: e.ss || '', lb: e.lb || '', lvl: e.lvl || '' };
  var tidy = xTidy;                                                      // "07" as 7 (041-3; AR N2)
  if (x.sr) { r.sets = tidy(v.sets); r.reps = tidy(v.reps); }
  if (x.min) {                                                           // "3" and "5" as 3:05, so last time reads 3 : 05 (041-2; AR N1)
    r.mm = v.mm ? String(Number(v.mm)) : ''; r.ss = v.ss ? String(Number(v.ss)) : '';
    if (r.ss.length === 1) r.ss = '0' + r.ss;
    if (r.ss && !r.mm) r.mm = '0';
    if (r.mm && !r.ss) r.ss = '00';
  }
  if (x.lb) r.lb = xLb(v.lb);
  if (x.lvl) r.lvl = tidy(v.lvl);
  if (x.each) r.each = true;
  if (x.bike) r.bike = e.bike === true;
  return r;
}
function xFields(run, r, stamp) {
  var f = { 'Log day': run.fields['Log day'], 'Time': r.s, 'Workout': run.kind, 'Exercise': r.nm };
  if (r.e) f['Ended'] = r.e;
  if (r.sets) f['Sets'] = r.sets;
  if (r.reps) f['Reps'] = r.reps;
  var mt = xMinText(r);
  if (mt) f['Minutes'] = mt;
  if (r.each) f['Each side'] = 'Yes';
  if (r.lb) f['Lbs'] = r.lb;
  if (r.bike) f['Bike'] = 'Yes';
  if (r.lvl) f['Level'] = r.lvl;
  var sd = new Date(r.sa);
  f['Calendar date'] = dateStr(sd);
  f['UTC offset'] = offsetStr(sd);
  f['Started at'] = stampOf(sd);
  if (r.e) f['Ended at'] = stampOf(new Date(r.ea));
  f['Saved at'] = stamp;
  f['Workout entry ID'] = run.id;
  return f;
}
function xOut(run, r, st, stamp) {
  return { key: r.rid + ':' + r.v, seq: nextSeq(), status: 'waiting',
           payload: { kind: 'workout', test: !!run.test, id: r.rid, version: r.v, state: st, fields: xFields(run, r, stamp),
                      app: { page: PAGE_VERSION, exercise: r.x, workout: run.id } } };
}
// At the end (G041-6): each exercise started, in the order started, as the next version of its row. The draft comes back
// with each one's version, its name and its boxes as sent, for the Undo (G041-7).
function xEndRows(run, w, now) {
  var stamp = stampOf(now), xs = w && Array.isArray(w.xs) ? clone(w.xs) : [], rows = [], outs = [];
  xs.filter(function (e) { return e.s && msOk(e.sa); }).sort(function (a, b) { return a.sa - b.sa; }).forEach(function (e) {
    var x = xOf(e);
    if (!e.rid) e.rid = xRid({ xs: xs });
    e.v = (isNum(e.v) ? e.v : 0) + 1;
    e.nm = x.name; e.bx = xBits(x);
    var r = xRowOf(run, x, e);
    rows.push(r);
    outs.push(xOut(run, r, 'current', stamp));
  });
  return { rows: rows, outs: outs, xs: xs };
}
// The Undo of an end (G041-7): each row sent at the end goes again as its next version, marked undone, with the same
// content; the workout runs again with its exercises as they were.
function xUndoOuts(run, xs, stamp) {
  var back = clone(xs), outs = [];
  back.forEach(function (e) {
    if (!e.s || !msOk(e.sa) || !isNum(e.v) || e.v < 1 || typeof e.rid !== 'string') return;
    e.v = e.v + 1;
    outs.push(xOut(run, xRowOf(run, xFromSnap(e), e), 'undone', stamp));
  });
  return { xs: back, outs: outs };
}
// Today's list (G041-8): "1:54 PM Bike, level 4, to 2:06 PM".
function xLine(r) {
  var x = xFromSnap({ x: r.x, nm: r.nm, bx: r.bx });
  var v = { sets: r.sets || '', reps: r.reps || '', mm: r.mm || '', ss: r.ss || '', lb: r.lb || '', lvl: r.lvl || '', bike: r.bike === true };
  var p = xParts(x, v);
  return ampm(r.s) + ' ' + r.nm + (p.length ? ', ' + p.join(', ') : '') + (hmOk(r.e) ? ', to ' + ampm(r.e) : '');
}
function fixHasXs() {
  var fx = state.fix, r = state.running;
  return !!(fx && r && r.id === fx.id && wkOf(r) && Array.isArray(wkOf(r).xs) && wkOf(r).xs.some(function (e) { return !!e.s; }));
}
function renderMyEx(sc, add) {
  var r = state.running, w = wkOf(r), list = xList();
  var xs = w && Array.isArray(w.xs) ? w.xs : [];
  var bar = add(sc, 'div', 'mubar');
  var back = add(bar, 'button', 'muback', '‹ Intraday');
  back.type = 'button'; back.id = 'wkback';
  add(bar, 'span', 'muttl', 'Workout · ' + r.kind).id = 'wkttl';
  var nDone = xs.filter(function (e) { return e.s && e.e; }).length;
  var shownList = list ? xShown(r, w, list) : null;                                        // a routine's, or the whole list (042)
  var inList = {};
  (shownList || []).forEach(function (x) { inList[x.id] = true; });
  var gone = list ? xs.filter(function (e) { return e.s && !inList[e.x]; }) : [];          // started, no longer in the list (041-3; AR N1)
  var run = add(sc, 'div', 'wkrun');
  var rtx = add(run, 'div', 'tx');
  add(rtx, 'b', '', 'Started ' + whenOf(r.startDate, r.startTime, dateStr(new Date())) + (list ? ' · ' + nDone + ' of ' + (shownList.length + gone.length) + ' done' : ''));
  add(rtx, 'span', '', 'Tap Start when you begin one, and Done when you finish it. Change a number only if today is different.');
  if (state.wk.note) { var n = add(sc, 'div', 'munote' + (state.wk.bad ? ' bad' : ''), state.wk.note); n.id = 'wknote'; }
  if (!list) {
    add(sc, 'div', 'munote bad', !state.ex ? 'One moment: your exercises are being read.' : (exercisesLocked() || EXERCISES_UNREAD)).id = 'xwnone';
  } else if (state.wk.lastX === undefined) {
    add(sc, 'div', 'wknone', 'One moment: your numbers from last time are being read.').id = 'xwwait';
  } else {
    if (state.wk.lastXFailed) add(sc, 'div', 'munote', 'Your numbers from last time could not be read on this phone just now, so the rows show your starting numbers.').id = 'xwlastbad';
    if (!list.length) add(sc, 'div', 'wknone', 'Your exercise list is empty. Add exercises in My usual ones, under Exercises.').id = 'xwempty';
    else if (!shownList.length) add(sc, 'div', 'wknone', 'None of this routine’s exercises is on your list any more. You can add one from your list below.').id = 'xwrnone';     // 042
    var grp = null, glast = null;
    shownList.forEach(function (x) {
      if (grp === null || x.g !== glast) { grp = add(sc, 'div', 'xwgrp'); glast = x.g; }
      xRowDraw(grp, add, w, x);
    });
    if (state.wk.lastX !== undefined) xAddDraw(sc, add, list, shownList);                          // 042
  }
  // Started, but no longer in the list (stopped using, or changed in another copy meanwhile): still shown and still sent.
  if (gone.length) {
    add(sc, 'div', 'xwgone', 'Started in this workout and no longer in your list:');
    var gg = add(sc, 'div', 'xwgrp');
    gone.forEach(function (e) { xRowDraw(gg, add, w, xOf(e)); });
  }
  var eb = add(sc, 'button', 'wkend', 'End workout');
  eb.type = 'button'; eb.id = 'wkendbtn';
}
function xRowDraw(parent, add, w, x) {
  var e = xEntry(w, x.id), v = xVals(w, x);
  var st = e && e.s ? (e.e ? 'done' : 'run') : 'new';
  var open = st === 'done' && state.wk.xopen === x.id;
  var row = add(parent, 'div', 'xw ' + st + (open ? ' open' : ''));
  row.setAttribute('data-x', x.id);
  var hd = add(row, 'div', 'xwh');
  if (st === 'done') {
    var nb = add(hd, 'button', 'xwn xwopen', x.name);
    nb.type = 'button'; nb.setAttribute('data-x', x.id); nb.setAttribute('aria-expanded', open ? 'true' : 'false');
    add(hd, 'span', 'xwok', '✓ Done');
  } else {
    add(hd, 'span', 'xwn', x.name);
    var b = add(hd, 'button', st === 'run' ? 'btn xwdone' : 'btn xwstart', st === 'run' ? 'Done' : 'Start');
    b.type = 'button'; b.setAttribute('data-x', x.id);
  }
  if (st === 'run') {
    var sl = add(row, 'div', 'xws');
    add(sl, 'span', '', 'Started ' + ampm(e.s) + ' ·');
    var tb = add(sl, 'button', 'xwlink xwback', 'Take back');
    tb.type = 'button'; tb.setAttribute('data-x', x.id);
  } else if (st === 'done') {
    var dl = add(row, 'div', 'xws');
    add(dl, 'span', '', [ampm(e.s) + ' to ' + ampm(e.e)].concat(xParts(x, v)).join(' · ') + (open ? ' ·' : ''));
    if (open) { var ub = add(dl, 'button', 'xwlink xwundone', 'Take back'); ub.type = 'button'; ub.setAttribute('data-x', x.id); }
  }
  if (st === 'done' && !open) return;
  var bx = add(row, 'div', 'xwb');
  var inp = function (f, mode) {
    var i = add(bx, 'input', 'xwi xwi-' + f);
    i.type = 'text'; i.setAttribute('inputmode', mode); i.setAttribute('autocomplete', 'off');
    i.setAttribute('data-x', x.id); i.setAttribute('data-f', f);
    i.setAttribute('aria-label', x.name + ', ' + XF_LABEL[f]);
    i.maxLength = f === 'ss' ? 2 : (f === 'lb' ? 7 : 4);
    i.value = v[f] || '';
  };
  if (x.sr) { inp('sets', 'numeric'); add(bx, 'span', 'xwx', '×'); inp('reps', 'numeric'); }
  if (x.min) { inp('mm', 'numeric'); add(bx, 'span', 'xwx', ':'); inp('ss', 'numeric'); add(bx, 'span', 'xwu', 'min'); }
  if (x.lb) { inp('lb', 'decimal'); add(bx, 'span', 'xwu', 'lb'); }
  if (x.lvl) { add(bx, 'span', 'xwu', 'level'); inp('lvl', 'numeric'); }
  if (x.each) add(bx, 'span', 'xwu', 'each side');
  if (x.bike) {
    var bk = add(bx, 'button', 'xwbike' + (v.bike ? ' on' : ''), (v.bike ? '☑' : '☐') + ' on the bike');
    bk.type = 'button'; bk.setAttribute('data-x', x.id); bk.setAttribute('aria-pressed', v.bike ? 'true' : 'false');
  }
}
// Typing in a box: kept as typed (digits only; Lbs may have a point), never drawn again, so typing goes on.
function xClean(f, t) {
  var s = String(t || '');
  if (f === 'lb') {
    s = s.replace(/[^0-9.]/g, '');
    var i = s.indexOf('.');
    if (i >= 0) s = s.slice(0, i).slice(0, 4) + '.' + s.slice(i + 1).replace(/\./g, '').slice(0, 2);
    else s = s.slice(0, 4);
    return s;
  }
  return s.replace(/[^0-9]/g, '').slice(0, f === 'ss' ? 2 : 4);
}
function xInput(t) {
  var id = t.getAttribute('data-x'), f = t.getAttribute('data-f');
  if (!id || XS_FIELDS.indexOf(f) < 0) return;
  var w = wkEnsure();
  var x = xById(id) || (xEntry(w, id) ? xOf(xEntry(w, id)) : null);
  if (!x) return;
  var e = xEntry(w, id) || xNew(w, x);
  if (!e) return;
  var val = xClean(f, t.value);
  if (val !== t.value) t.value = val;
  e[f] = val;
  if (f === 'ss' && val !== '' && Number(val) > 59) wkNoteQuiet('Seconds go up to 59.');
  wkTouch();
  storeDraft(false);
}
function xClick(t, w) {
  if (t.id === 'xwadd') { state.wk.xpick = true; wkRedraw('', false); return; }                  // 042
  if (t.id === 'xwaddcancel') { state.wk.xpick = false; wkRedraw('', false); return; }
  var id = t.getAttribute('data-x');
  if (!id) return;
  var e = xEntry(w, id);
  var x = xById(id) || (e ? xOf(e) : null);
  if (!x) { wkRedraw('', false); return; }
  var now = new Date();
  if (t.classList.contains('xwstart')) {
    if (e && e.s) { wkRedraw('', false); return; }                       // a second tap
    if (state.wk.lastX === undefined) { wkRedraw('One moment: your numbers from last time are still being read. Tap again.', true); return; }
    if (Math.floor(now.getTime() / 60000) * 60000 < Math.floor(state.running.startAt / 60000) * 60000) {     // 041-2 (Agent AR, W3)
      wkRedraw('The phone’s clock now reads earlier than the start of this workout (' + ampm(state.running.startTime) + '), so an exercise can’t be started. Check the phone’s clock.', true);
      return;
    }
    if (!e) e = xNew(w, x);
    if (!e) { wkRedraw('A workout can hold up to ' + EXERCISES_MAX + ' exercises.', true); return; }
    e.s = timeStr(now); e.sa = now.getTime();
    delete e.e; delete e.ea;
    if (!e.rid) e.rid = xRid(w);
    e.nm = x.name; e.bx = xBits(x);
    state.wk.xopen = null;
    wkTouch(); storeDraft(true); wkRedraw('', false); shieldTaps(TAP_SHIELD_MS);
    return;
  }
  if (t.classList.contains('xwdone')) {
    if (!e || !e.s || e.e) { wkRedraw('', false); return; }
    var dt = now.getTime() - e.sa;
    if (dt >= 0 && dt < 1000) { wkRedraw('', false); return; }           // a second tap on Start, not a Done (041-2; AR W2); clock set back: held at its start (041-3; AR W1)
    var at = Math.max(now.getTime(), e.sa);
    e.ea = at; e.e = timeStr(new Date(at));
    if (e.e < e.s && dateStr(new Date(at)) === dateStr(new Date(e.sa))) e.e = e.s;     // never before its start
    wkTouch(); storeDraft(true); wkRedraw('', false); shieldTaps(TAP_SHIELD_MS);
    return;
  }
  if (t.classList.contains('xwback')) {                                  // a start taken back (G041-5)
    if (!e || !e.s || e.e) { wkRedraw('', false); return; }
    delete e.s; delete e.sa;
    wkTouch(); storeDraft(true); wkRedraw('', false); shieldTaps(TAP_SHIELD_MS);
    return;
  }
  if (t.classList.contains('xwundone')) {                                // an end taken back: it runs again (G041-5)
    if (!e || !e.e) { wkRedraw('', false); return; }
    delete e.e; delete e.ea;
    state.wk.xopen = null;
    wkTouch(); storeDraft(true); wkRedraw('', false); shieldTaps(TAP_SHIELD_MS);
    return;
  }
  if (t.classList.contains('xwopen')) { state.wk.xopen = state.wk.xopen === id ? null : id; wkRedraw('', false); return; }
  if (t.classList.contains('xwpick')) {                                  // added for today (042, G042-3)
    if (!xById(id)) { wkRedraw('', false); return; }
    w.xadd = (Array.isArray(w.xadd) ? w.xadd : []).filter(function (y) { return y !== id; }).concat([id]).slice(0, EXERCISES_MAX);
    state.wk.xpick = false;
    wkTouch(); storeDraft(true); wkRedraw('', false); shieldTaps(TAP_SHIELD_MS);
    return;
  }
  if (t.classList.contains('xwbike')) {
    if (!e) e = xNew(w, x);
    if (!e) return;
    e.bike = !xVals(w, x).bike;
    wkTouch(); storeDraft(true); wkRedraw('', false);
    return;
  }
}
// A made-up workout's moves saved as a new routine (037, R135): the names and kinds in the order done, the same rules as
// My usual ones' Save routine (034); the numbers are not kept (D276).
function wkSaveRoutine(w) {
  if (!state.wk || !state.wk.rts || muBusy) return;
  if (runPlan(state.running)) return;
  if (routinesLocked()) { wkRedraw(routinesLocked(), true); return; }
  var name = cleanTyped(state.wk.rts.name), list = state.rt.value.list, err = '';
  var moves = (w.moves || []).slice(0, MOVES_MAX).map(function (x) { return { k: x.k, name: cleanTyped(x.name).slice(0, MOVE_NAME_MAX) }; })
    .filter(function (x) { return moveKind(x.k) && x.name; });
  if (!name) err = 'Give the routine a name.';
  else if (name.length > USUAL_NAME_TYPED_MAX) err = 'A name can be up to ' + USUAL_NAME_TYPED_MAX + ' characters.';
  else if (list.some(function (r) { return nameKey(r.name) === name.toLowerCase(); })) err = 'You already have a routine called ' + name + '. Pick another name.';
  else if (['walk', 'made up as i go', 'make it up as i go'].indexOf(name.toLowerCase()) >= 0) err = '“' + name + '” can’t be used as a routine’s name, because Workout already offers it.';
  else if (list.length >= ROUTINES_MAX) err = 'You can keep up to ' + ROUTINES_MAX + ' routines. Stop using one first, in My usual ones.';
  else if (!moves.length) err = 'There are no moves to save yet.';
  if (err) { wkRedraw(err, true); focusLater('#wkrtname'); return; }
  var stamp = DL.stampNow();
  writeRoutines(function (v) {
    if (v.list.some(function (r) { return nameKey(r.name) === name.toLowerCase(); })) return null;
    v.list.push({ id: newRoutineId(v), version: 1, name: name, moves: moves, savedAt: stamp });
    return v;
  }, function (wrote) {
    if (!state.wk) return;
    if (!wrote) { wkRedraw(OTHER_COPY_ROUTINES, true); return; }
    state.wk.rts = null;
    wkRedraw('Saved. ' + name + ' is in your routines, with ' + movesCount(moves.length) + '. Start it from Workout next time.', false);
  }, function () { if (state.wk) wkRedraw('Not saved: this phone could not write to its own storage just now. Try again; if it keeps happening, tell Claude.', true); });
}
// End workout on the Workout screen: saved at once, at this moment, with its moves (R67, G028-1); Undo on Intraday.
function endWorkout() {
  if (state.reading || !state.loaded || state.saving) return;
  var run = state.running;
  if (!run || run.kind === 'Walk') { closeWorkout(); return; }
  if (state.unread.running || state.unread[KEY_WK]) { wkRedraw(WK_UNREAD, true); return; }
  if (state.fix && state.fix.id === run.id) {
    wkRedraw('You are changing this workout on Intraday. Tap Save changes or Cancel there first, then end it here.', true);
    return;
  }
  var w = wkOf(run);
  if (w && editPending(w)) {
    wkRedraw(w.edit.i >= 0 ? 'Your change to ' + (w.moves[w.edit.i] ? w.moves[w.edit.i].name : 'this move') + ' is not kept yet: tap Done, or Cancel, then End workout.'
                           : 'The move you are on is not in the list yet: tap ' + okWord(w.edit) + ', or Cancel, then End workout.', true);
    return;
  }
  if (myEx(run)) { var xbad = xBad(w); if (xbad) { wkRedraw(xbad, true); return; } }          // 041
  var now = new Date();
  // Begun on a day that is now over: asked once more, since its end is the moment of the tap (028-3; Agent AE, N6).
  var pzE = pauseEnd(run, w);
  var endD = pzE !== null ? new Date(pzE) : now;     // ended while paused: at the pause (033, D269; a usable pause only, 033-2)
  if (isStale() && state.wk && state.wk.staleOk !== run.id) {
    state.wk.staleOk = run.id;
    wkRedraw('This workout started ' + whenOf(run.startDate, run.startTime, dateStr(now)) + '. Tap End workout again to end it ' +
             (endD === now ? 'now, at ' + ampm(timeStr(endD)) : 'at the pause, ' + whenOf(dateStr(endD), timeStr(endD), dateStr(now))) + ', or go back to Intraday and set when it ended in the box at the top.', true);
    return;
  }
  if (Math.floor(now.getTime() / 60000) * 60000 < Math.floor(run.startAt / 60000) * 60000) {
    wkRedraw('The phone’s clock now reads earlier than the start of this workout (' + ampm(run.startTime) + '), so it can’t be ended here. ' +
             'End it on Intraday with the time at the top, or check the phone’s clock.', true);
    return;
  }
  var moves = w ? clone(w.moves) : [];
  endCur(moves, w, timeStr(endD));                                                     // 038
  var outN = outNames(run, w);
  var breaks = w && w.breaks ? clone(w.breaks) : [];
  var ef = clone(run.fields);
  ef['Workout ended'] = timeStr(endD);
  if (moves.length || breaks.length || outN.length) ef['Moves'] = withOut(wkText(moves, breaks), outN);
  ef['Saved at'] = stampOf(now);
  var endV = { key: run.id + ':' + (run.version + 1), id: run.id, version: run.version + 1, state: 'current', test: run.test, fields: ef, seq: nextSeq() };
  if (moves.length) endV.moves = moves;
  if (breaks.length) endV.breaks = breaks;
  if (outN.length) endV.leftOut = outN;                                                 // 038
  var xe = myEx(run) ? xEndRows(run, w, now) : null;                           // 041 (G041-6)
  if (xe && xe.rows.length) endV.xrows = xe.rows;
  var endOut = { key: endV.key, seq: endV.seq, status: 'waiting', payload: payloadFor(endV) };
  var bar = { id: null, date: dateStr(now), time: timeStr(now), undone: false, test: run.test, screen: 'Intraday',
              summary: runName(run.kind) + ' ended (' + whenOf(run.startDate, run.startTime, dateStr(now)) + ' to ' + ampm(timeStr(endD)) + ')' +
                       (xe ? ', ' + xCount(xe.rows.length) : moves.length ? ', ' + movesCount(moves.length) : ', no moves') + leftWords(planLeft(run, w).length, outN.length),     // 035, 038, 041
              savedDate: dateStr(now), savedTime: timeStr(now), until: nextDayStart(now).getTime(), started: false,
              ended: { id: run.id, version: endV.version, before: run } };
  if (moves.length) bar.ended.moves = moves;
  if (breaks.length) bar.ended.breaks = breaks;                                         // 033 (G033-4)
  if (w && msOk(w.pausedAt)) { bar.ended.pausedAt = w.pausedAt; bar.ended.pausedI = w.pausedI; }
  if (w && Array.isArray(w.out) && w.out.length) bar.ended.out = clone(w.out);           // 038
  if (wkCur(w)) bar.ended.cur = w.cur;                                                   // 038-2 (AO F1)
  if (xe && (xe.rows.length || xe.xs.length)) bar.ended.xs = xe.xs;     // 042-2: also with none started (AS F1)
  if (xe && w && Array.isArray(w.xadd) && w.xadd.length) bar.ended.xadd = clone(w.xadd);     // and the ones added for today (042-2, AS F1)                                        // 041 (G041-7)
  if (draftTimer) { clearTimeout(draftTimer); draftTimer = null; }
  var gen0 = { running: state.gen.running, wk: state.gen[KEY_WK] };
  var ed0 = state.edits[KEY_WK] || 0;
  var runBefore = run, wkBefore = state.wkd, wkOpen = state.wk;
  state.saving = true;
  state.running = null;
  if (w) state.wkd = null;
  state.wk = null;
  render();
  window.scrollTo(0, 0);
  shieldTaps(TAP_SHIELD_MS);
  queued(function () {
    return guarded(['entries', 'outbox', 'kv'], function (s, got, missed) {
      if (notReadable(['running', KEY_WK], missed)) return { refused: true, unreadable: true };
      if (state.gen.running !== gen0.running || !unchanged('running', got, missed)) return { refused: true, why: 'save-walk' };
      if (state.gen[KEY_WK] !== gen0.wk || !unchanged(KEY_WK, got, missed)) return { refused: true, why: 'save-walk' };
      var wrote = {};
      s.entries.put(endV);
      s.outbox.put(endOut);
      if (xe) xe.outs.forEach(function (o) { s.outbox.put(o); });                          // 041: the exercises, in the same step
      s.kv.delete('running');
      wrote.running = undefined;
      if (got[KEY_WK] !== undefined) { s.kv.delete(KEY_WK); wrote[KEY_WK] = undefined; }
      s.kv.put(bar, 'lastSaved');
      wrote.lastSaved = bar;
      return { wrote: wrote };
    });
  }).then(function (res) {
    state.saving = false;
    if (res.refused) {
      if (state.gen.running === gen0.running) state.running = runBefore;
      if (state.gen[KEY_WK] === gen0.wk) state.wkd = wkBefore;
      if (res.unreadable) { render(); showError(NOT_READ_SAVE); specificShown = el('error').textContent; return; }
      ['running', KEY_WK].forEach(function (k) {
        if (!state.unread[k] && !res.missed[k] && !sameAsKnown(k, res.got[k])) take(k, res.got[k]);
      });
      afterGuarded(res, res.why);
      storeDraft(true);
      return;
    }
    state.lastSaved = bar;
    armedId = null;
    listDay = null;
    listEditDay = null;
    state.flash = { id: run.id, until: Date.now() + 4000 };
    setTimeout(refreshList, 4100);
    state.storedEdits[KEY_WK] = ed0;
    delete state.unread.lastSaved;
    el('error').hidden = true;
    showUnread(false);
    el('nothing').hidden = true;
    var taken = afterGuarded(res, 'none');
    tidyEnds();
    storeDraft(true);
    render();
    kick();
    window.scrollTo(0, 0);
    if (taken.length) showOtherLine('other');
  }, function () {
    state.saving = false;
    state.running = runBefore;
    state.wkd = wkBefore;
    state.wk = wkOpen;
    if (state.wk) state.wk.rev = wkRev();
    storeDraft(true);
    render();
    showError('Could not end the workout on this phone: its storage refused. Nothing was lost; try End workout again.');
  });
}

// ------------------------------------------------------------------ the check marks on Morning and Evening (G1)

// Morning or Evening is done for the day when an entry from it, for today's
// log day, is on this phone and its newest version is not undone.
var doneBusy = false, doneAgain = false;
function refreshDone() {
  if (doneBusy) { doneAgain = true; return Promise.resolve(); }     // read again when this one ends (023)
  doneBusy = true;
  var today = currentLogDay();
  var fin = function () { doneBusy = false; if (doneAgain) { doneAgain = false; refreshDone(); } };
  return newestEntries().then(function (newest) {
    var done = { Morning: false, Evening: false }, top = { Morning: null, Evening: null };
    Object.keys(newest).forEach(function (id) {
      var v = newest[id], f = v.fields || {};
      if (v.state !== 'undone' && (f['Screen'] === 'Morning' || f['Screen'] === 'Evening') &&
          f['Log day'] === today && !!v.test === !!state.test) {
        done[f['Screen']] = true;
        if (shownOk(v) && (!top[f['Screen']] || laterThan(v, top[f['Screen']]))) top[f['Screen']] = v;     // 023
      }
    });
    var sig0 = shownSig();
    state.done = done;
    state.doneDay = today;
    state.shown = { day: today, Morning: top.Morning, Evening: top.Evening };
    fin();
    if (shownSig() !== sig0) render(); else renderHeads();
  }, fin);
}

// ------------------------------------------------------------------ the usual ones in the phone's storage (012)

// A stored value is used only if every usual one in it has an ID and a version
// the sheet accepts (IDs 8 to 64 letters, digits, - or _, used once across all
// usual ones; versions whole numbers from 1 to 1,000,000), a name that is not
// blank, not Something else and not used twice in its kind (ignoring case, spaces
// and characters that show as nothing), at most 200 characters, and contents no
// longer than a Something else line, so an entry using it fits the sheet (Agent K,
// increment 012, W3; Agent L, increment 013, F1, W1 to W3). A list with a gap
// fails. Anything else is left as it is and not used.
function usualsReadable(u) {
  if (!u || typeof u !== 'object' || Array.isArray(u)) return false;
  var ids = {};
  return USUAL_KINDS.every(function (k) {
    var list = u[k], names = {};
    if (!Array.isArray(list)) return false;
    for (var i = 0; i < list.length; i++) {
      if (!Object.prototype.hasOwnProperty.call(list, i)) return false;
      var x = list[i];
      if (!x || typeof x !== 'object') return false;
      if (typeof x.id !== 'string' || !USUAL_ID.test(x.id) || ids['i:' + x.id]) return false;
      if (typeof x.version !== 'number' || !isFinite(x.version) || Math.floor(x.version) !== x.version ||
          x.version < 1 || x.version > USUAL_VERSION_MAX) return false;
      if (typeof x.name !== 'string' || x.name.length > USUAL_NAME_MAX) return false;
      var key = x.name.replace(INVISIBLE, '').trim().toLowerCase();
      if (key === '' || key === SOMETHING_ELSE.toLowerCase() || names['n:' + key]) return false;
      if (typeof x.contents !== 'string' || x.contents.length > USUAL_MAX) return false;
      ids['i:' + x.id] = true;
      names['n:' + key] = true;
    }
    return true;
  });
}

// The usual ones in use are the ones stored on the phone (013: the page carries
// none, and nothing is ever written under "usuals" here). read is { ok, value }
// from the opening read.
function loadUsuals(read) {
  USUALS = { Shake: [], Medicine: [] };
  state.usualsStored = null;
  if (!read || !read.ok) { state.usualsFrom = 'not read'; return; }
  var stored = read.value;
  state.usualsKnown = stable(stored);             // compared before My usual ones writes (025)
  if (stored === undefined) { state.usualsFrom = 'none'; return; }
  if (!usualsReadable(stored) || !removedOk(stored.removed)) { state.usualsFrom = 'unreadable'; return; }
  USUALS = { Shake: clone(stored.Shake), Medicine: clone(stored.Medicine) };
  state.usualsStored = clone(stored);
  state.usualsFrom = (USUALS.Shake.length || USUALS.Medicine.length) ? 'phone' : 'none';
}
// The usual ones no longer used (025, D174), kept beside Shake and Medicine until sent: page 024-2 ignores them.
function removedOk(r) {
  if (r === undefined) return true;
  if (!Array.isArray(r) || r.length > REMOVED_MAX) return false;
  for (var i = 0; i < r.length; i++) {
    if (!Object.prototype.hasOwnProperty.call(r, i)) return false;
    var x = r[i];
    if (!isObj(x) || USUAL_KINDS.indexOf(x.kind) < 0 || typeof x.id !== 'string' || !USUAL_ID.test(x.id)) return false;
    if (typeof x.version !== 'number' || Math.floor(x.version) !== x.version || x.version < 1 || x.version > USUAL_VERSION_MAX) return false;
    if (typeof x.name !== 'string' || x.name.length > USUAL_NAME_MAX || typeof x.contents !== 'string' || x.contents.length > USUAL_MAX) return false;
  }
  return true;
}

// A half-filled screen kept with a usual one picked that is not in use on this
// phone shows Something else, with the usual one's name in its box when the box
// is empty, so the pick is not saved as a blank (Agent K, increment 012, W2).
// The stored screen changes only when he next touches it.
function settleUsualPicks(dr) {
  USUAL_KINDS.forEach(function (kind) {
    var pick = dr && dr[kind];
    if (kind === 'Medicine') {                       // 030: the sets no longer in use go under Something else
      if (!isObj(pick)) return;
      medPart(pick);
      var odd = pick.names.filter(function (n) { return !usualOf('Medicine', n); });
      var none = !pick.names.length && !pick.se && !USUALS.Medicine.length;
      if (!odd.length && !none) return;
      pick.names = pick.names.filter(function (n) { return !!usualOf('Medicine', n); });
      if (odd.length && !hasText(pick.what)) pick.what = odd.join(', ');
      pick.se = true;
      var keep = {};
      medSets(pick).forEach(function (u) { keep[u.id] = true; });
      Object.keys(pick.chgs).forEach(function (id) { if (!keep[id]) delete pick.chgs[id]; });
      medSync(pick);
      return;
    }
    if (!pick || pick.pick === SOMETHING_ELSE) return;
    if (pick.pick === null && USUALS[kind].length) return;          // none picked yet (025, D173)
    if (USUALS[kind].some(function (u) { return u.name === pick.pick; })) return;
    dr[kind] = { pick: SOMETHING_ELSE, what: hasText(pick.what) ? pick.what : String(pick.pick || '') };
  });
}

// Why Shake or Medicine offers only Something else, if it does: { why, text }.
function usualsNote(kind) {
  if (!state.usualsFrom || USUALS[kind].length) return null;
  if (state.usualsFrom === 'not read') {
    return { why: 'not read',
             text: 'Your usual ones could not be read on this phone, so only Something else is offered. Type what you had. ' +
                   'Close the page and open it again; if this stays, tell Claude.' };
  }
  if (state.usualsFrom === 'unreadable') {
    return { why: 'unreadable',
             text: 'The usual ones stored on this phone cannot be used, so only Something else is offered. Type what you had, ' +
                   'and tell Claude.' };
  }
  return { why: 'none',
           text: 'No usual ' + (kind === 'Shake' ? 'shake' : 'medicine') + ' is stored on this phone, so only Something else is offered. ' +
                 'Type what you had.' };
}


// ------------------------------------------------------------------ a usual one changed for one entry (026)

var CX_WORDS = { Shake: { btn: 'Change this shake', reads: 'This shake:', changed: 'Changed for this shake:', list: 'changed for this shake: ' },
                 Medicine: { btn: 'Change this time', reads: 'This time:', changed: 'Changed this time:', list: 'changed this time: ' } };     // 030 (drawing 4)
var CX = {};                      // the drawn parts, for Shake and Medicine
function usualOf(kind, name) {
  if (typeof name !== 'string' || name === SOMETHING_ELSE) return null;
  return USUALS[kind].filter(function (u) { return u.name === name; })[0] || null;
}
function dense(a) {
  if (!Array.isArray(a)) return false;
  for (var i = 0; i < a.length; i++) if (!(i in a)) return false;
  return true;
}
function chgOk(c) {
  return isObj(c) && typeof c.id === 'string' && dense(c.base) && itemsOk(c.base) && dense(c.rows) && c.rows.length === c.base.length &&
         c.rows.every(function (r) { return isObj(r) && typeof r.amount === 'string' && r.amount.length <= 40 && typeof r.out === 'boolean'; });
}
// The change kept for this pick, if it belongs to the usual one picked (by its ID, so a rename keeps it).
function cxOf(kind, p) {
  if (kind === 'Medicine') return p ? medView(medPart(p)) : null;          // 030: every set ticked
  if (!p || !p.chg || !chgOk(p.chg)) return null;
  var u = usualOf(kind, p.pick);
  return u && u.id === p.chg.id ? p.chg : null;
}
// A valid amount in plain form, digits kept as typed: 040 -> 40, .5 -> 0.5, 30.50 -> 30.5 (AC-N1), never "1e-7" (AC-R-W2).
function plainDigits(i, f) {
  i = (i || '0').replace(/^0+(?=\d)/, '');
  f = (f || '').replace(/0+$/, '');
  return f ? i + '.' + f : i;
}
function amountNorm(a) {
  a = String(a).trim();
  if (!AMOUNT_RE.test(a)) return a;
  var m = /^(\d*)(?:\.(\d+))?$/.exec(a);
  return plainDigits(m[1], m[2]);
}
function sameAmount(a, b) { return a === b || (a !== '' && b !== '' && AMOUNT_RE.test(a) && AMOUNT_RE.test(b) && Number(a) === Number(b)); }
// Half of a usual amount, worked out on its digits (exact: 0.0003 -> 0.00015, AC-R2-W1), rounded half-up to at most
// 3 decimals (G026-1), unless that gives 0 (AC-N9), when the exact half is kept.
function halfExact(a) {
  var p = amountNorm(a).split('.'), i = p[0], digits = i + (p[1] || '') + '0', out = '', r = 0;
  for (var k = 0; k < digits.length; k++) {
    var d = r * 10 + Number(digits.charAt(k));
    out += String(Math.floor(d / 2));
    r = d % 2;
  }
  return plainDigits(out.slice(0, i.length), out.slice(i.length));
}
function round3(s) {
  var p = s.split('.'), f = p[1] || '';
  if (f.length <= 3) return s;
  var arr = (p[0] + f.slice(0, 3)).split(''), up = Number(f.charAt(3)) >= 5, k = arr.length - 1;
  while (up && k >= 0) {
    if (arr[k] === '9') { arr[k] = '0'; k--; } else { arr[k] = String(Number(arr[k]) + 1); up = false; }
  }
  var digits = (up ? '1' : '') + arr.join(''), il = digits.length - 3;
  return plainDigits(digits.slice(0, il), digits.slice(il));
}
function halfOf(a) {
  if (!AMOUNT_RE.test(String(a).trim())) return a;
  var e = halfExact(a), r = round3(e);
  return r === '0' && e !== '0' ? e : r;
}
function isZero(a) { return a !== '' && AMOUNT_RE.test(a) && Number(a) === 0; }       // 0 counts as left out (G026-3)
// Rows as the usual one has them, nothing changed.
function cxSame(c) {
  return c.rows.every(function (r, i) { return !r.out && sameAmount(amountNorm(r.amount), c.base[i].amount); });
}
// What the rows add up to: null when they read as the usual one (G026-5); { bad } when Save must stop (G026-2,
// G026-4); else { contents, changed } for the sheet (G026-7).
function cxResult(kind, p) {
  var c = cxOf(kind, p);
  if (!c) return null;
  var kept = [], diffs = [], outs = [], half = kind === 'Shake', anyNum = false;
  for (var i = 0; i < c.base.length; i++) {
    var b = c.base[i], r = c.rows[i], a = amountNorm(r.amount);
    if (!r.out && a !== '' && !AMOUNT_RE.test(a)) return { bad: 'The amount for ' + b.what + ' is not a number. Type it like 30 or 1.5, or tap Back to usual.' };
    if (!r.out && a === '' && b.amount !== '') return { bad: 'The amount for ' + b.what + ' is empty. Type an amount, tap Leave out, or tap Back to usual.' };
    if (r.out || isZero(a)) { outs.push('no ' + b.what); continue; }
    var it = { what: b.what, amount: a, unit: b.unit };
    kept.push(it);
    if (!sameAmount(a, b.amount)) diffs.push(itemText(kind, it));
    if (b.amount === '') { if (a !== '') half = false; }
    else { anyNum = true; if (Number(a) !== Number(halfOf(b.amount))) half = false; }
  }
  if (!kept.length && kind === 'Medicine' && (medSets(p).length > 1 || p.se)) {        // 030-2 (Agent AG, N1)
    return { bad: 'Everything in ' + medSets(p).map(function (u) { return u.name; }).join(JOIN) + ' is left out. Untick what you didn’t take instead, or tap Put back.' };
  }
  if (!kept.length) return { bad: 'Everything in ' + (kind === 'Medicine' ? medSets(p).map(function (u) { return u.name; }).join(JOIN) : p.pick) +
                                   ' is left out. Tap ' + kind + ' again to take it off instead, or tap Put back.' };     // 030
  if (!diffs.length && !outs.length) return null;
  var changed = (half && anyNum && diffs.length ? ['half'] : diffs).concat(outs).join('; ');
  return { contents: contentsOf(kind, kept), changed: changed };
}
function cxStop(dr, fx) {
  for (var i = 0; i < USUAL_KINDS.length; i++) {
    if (fx && keptAsRecorded(fx, USUAL_KINDS[i])) continue;      // saved as the entry recorded it (AC-W1)
    var r = cxResult(USUAL_KINDS[i], dr[USUAL_KINDS[i]]);
    if (r && r.bad) return r.bad;
  }
  return '';
}
// The amount in one recorded part for a row, or null if the part is not that row.
function escRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
function amountIn(kind, b, part) {
  var num = '(\\d+(?:\\.\\d+)?|\\.\\d+)';
  var bits = kind === 'Medicine' ? [escRe(b.what), num, escRe(b.unit)] : [num, escRe(b.unit), escRe(b.what)];
  var m = new RegExp('^' + bits.filter(function (x) { return x !== ''; }).join(' ') + '$').exec(part);
  if (m) return m[1];
  return itemText(kind, { what: b.what, amount: '', unit: b.unit }) === part ? '' : null;
}
// Rows for a recorded line, on the usual one as it is now: each recorded part in order on the next row it reads as,
// rows with no part left out. Null if the line cannot be read that way.
function cxFromRecorded(kind, name, contents) {
  var u = usualOf(kind, name);
  if (!u || typeof contents !== 'string' || contents === '') return null;
  var base = rowsOf(kind, u);
  if (!itemsOk(base)) return null;
  if (contents === u.contents) return { id: u.id, base: base, rows: base.map(function (b) { return { amount: b.amount, out: false }; }) };
  var parts = contents.split(', '), j = 0;
  var rows = base.map(function (b) {
    if (j < parts.length) {
      var a = amountIn(kind, b, parts[j]);
      if (a === '' && b.amount !== '') a = null;          // recorded with no amount; the row now has one (AC-W1)
      if (a !== null) { j++; return { amount: a, out: false }; }
    }
    return { amount: b.amount, out: true };
  });
  return j === parts.length ? { id: u.id, base: base, rows: rows } : null;
}
// Change tapped: the rows of the usual one picked; on the yellow screen, from what the entry recorded when it can be read
// that way (plan point 6).
function cxStart(kind, p) {
  var u = usualOf(kind, p.pick);
  if (!u) return null;
  var fx = fixOn('Intraday') ? state.fix : null;
  if (fx && recName(fx.orig, kind) === p.pick && p.touched !== true) {          // 029 (G029-2)
    var m = cxFromRecorded(kind, p.pick, fx.orig[kind + ' contents']);
    if (m) return m;
  }
  var base = rowsOf(kind, u);
  if (!itemsOk(base)) return null;
  return { id: u.id, base: base, rows: base.map(function (b) { return { amount: b.amount, out: false }; }) };
}
// On the yellow screen: is this kind saved exactly as the entry recorded it? Its pick as recorded and its rows not
// touched, and either it recorded no change (G40), or its recorded change is what the rows show, or the rows cannot show
// it (could not be read back, AC-W4; or do not fit the usual one as it is now, AC-W6). A recorded change whose rows were
// closed by another pick or by Shake off and on is not kept: what the screen shows is saved (AC-W2).
function recordedRows(kind, o) { if (kind === 'Medicine') return medRecRows(o); var m = cxFromRecorded(kind, recName(o, kind), o[kind + ' contents']); return m && !cxSame(m) ? m : null; }     // 029
function keptAsRecorded(fx, kind) {
  if (kind === 'Medicine') return medKept(fx);       // 030
  var o = fx.orig, p = fx.dr && fx.dr[kind];
  if (!p || typeof o[kind] !== 'string' || o[kind] === SOMETHING_ELSE || p.pick !== recName(o, kind) || p.touched === true) return false;     // 029
  if (o[kind + ' changed'] === undefined) return true;
  if (cxOf(kind, p) || p.chgLost === true) return true;
  return !recordedRows(kind, o);
}
// A change kept for a usual one that has since been changed in My usual ones (here or in another open copy) no longer
// fits its rows: it is taken off, with a red line if something was changed (AC-W5). On the yellow screen, untouched,
// the entry is then kept as recorded.
function cxSettle() {
  if (state.reading || !state.loaded) return;
  var fx = fixOn('Intraday') ? state.fix : null;
  [[state.draft, false], [fx ? fx.dr : null, true]].forEach(function (x) {
    var dr = x[0];
    if (!dr) return;
    USUAL_KINDS.forEach(function (kind) {
      var p = dr[kind];
      var wau = function (l) { return JSON.stringify(l.map(function (b) { return [b.what, b.amount, b.unit]; })); };
      if (kind === 'Medicine') {          // 030: each set ticked with its own change
        if (!isObj(p) || !Array.isArray(p.names) || !isObj(p.chgs)) return;
        var sets = medSets(p), dropped = false;
        sets.forEach(function (u) {
          var c = p.chgs[u.id];
          if (!c || !chgOk(c) || wau(rowsOf(kind, u)) === wau(c.base)) return;
          var lostOne = !cxSame(c) && (!x[1] || p.touched === true);
          delete p.chgs[u.id];
          dropped = true;
          if (lostOne) {
            showError('Your change to ' + u.name + ' for this entry was taken off, because ' + u.name +
                      ' was changed in My usual ones. Make it again if you need to.');
          }
        });
        if (!dropped) return;
        if (Object.keys(p.chgs).length) sets.forEach(function (u) { if (!p.chgs[u.id]) { var fr = medFresh(u); if (fr) p.chgs[u.id] = fr; } });
        if (x[1]) { p.chgLost = true; delete p.touched; }
        medSync(p);
        storeDraft(true);
        return;
      }
      if (!p || !p.chg || !chgOk(p.chg)) return;
      var u = usualOf(kind, p.pick);
      if (!u) return;                     // not in use here (or not read yet): the change is not used, and kept
      var same = u.id === p.chg.id;
      if (same && wau(rowsOf(kind, u)) === wau(p.chg.base)) return;            // AC-R-N2
      // Something of his is lost only if he changed it: on the yellow screen an untouched change is the entry's own,
      // which stays as recorded (AC-R-W1).
      var lost = same && !cxSame(p.chg) && (!x[1] || p.touched === true);
      delete p.chg;
      if (x[1]) { p.chgLost = true; delete p.touched; }                          // the entry as recorded (AC-R-N1)
      if (lost) {
        showError('Your change to ' + u.name + ' for this ' + (kind === 'Shake' ? 'shake' : 'entry') + ' was taken off, because ' + u.name +
                  ' was changed in My usual ones. Make it again if you need to.');
      }
      storeDraft(true);
    });
  });
}
function buildCx(kind) {
  var w = {}, mk = function (tag, cls, id, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (id) e.id = id;
    if (text) e.textContent = text;
    if (tag === 'button') e.type = 'button';
    return e;
  };
  w.wrap = mk('div', 'cx', 'cx-' + kind); w.wrap.hidden = true;
  w.btn = mk('button', 'btn cxbtn', 'cb-' + kind, CX_WORDS[kind].btn);
  w.body = mk('div', 'cxbody', 'cxb-' + kind);
  w.rows = mk('div', '', 'cxr-' + kind);
  var two = mk('div', 'cxtwo');
  w.half = mk('button', 'btn', 'cxh-' + kind, 'Half');
  w.back = mk('button', 'btn cxback', 'cxu-' + kind, 'Back to usual');
  if (kind === 'Shake') two.appendChild(w.half);           // no Half for medicine (drawing 4)
  two.appendChild(w.back);
  w.reads = mk('div', 'cxl', 'cxl-' + kind);
  w.chg = mk('div', 'cxl', 'cxd-' + kind);
  w.hint = mk('div', 'cxhint', 'cxn-' + kind);
  [w.rows, two, w.reads, w.chg, w.hint].forEach(function (e) { w.body.appendChild(e); });
  w.rec = mk('div', 'cxl cxrec', 'cxrec-' + kind); w.rec.hidden = true;
  w.wrap.appendChild(w.btn); w.wrap.appendChild(w.rec); w.wrap.appendChild(w.body);
  w.sig = '';
  CX[kind] = w;
  var mine = function () {
    var p = idr()[kind];
    if (kind === 'Medicine') return isObj(p) && medSets(medPart(p)).length ? p : null;     // 030
    return p && usualOf(kind, p.pick) ? p : null;
  };
  w.btn.addEventListener('click', function () {
    var p = mine();
    if (!p) return;
    touch();
    var c = cxOf(kind, p);
    if (kind === 'Medicine') {                          // 030: open for every set ticked; closes if nothing was changed
      if (!c) { if (!medStart(p)) return; }
      else if (cxSame(c)) p.chgs = {};
      else { showNote('To undo the change, tap Back to usual.'); return; }
      medSync(p);
      storeDraft(true);
      render();
      return;
    }
    if (!c) {
      var s = cxStart(kind, p);
      if (!s) return;
      p.chg = s;
    } else if (cxSame(c)) {
      delete p.chg;                       // nothing changed: closes
    } else {
      showNote('To undo the change, tap Back to usual.');     // a change stays open (G026-6)
      return;
    }
    storeDraft(true);
    render();
  });
  w.half.addEventListener('click', function () {
    var p = mine(), c = p && cxOf(kind, p);
    if (!c) return;
    touch();
    c.rows.forEach(function (r, i) { if (c.base[i].amount !== '' && !isZero(amountNorm(r.amount))) r.amount = halfOf(c.base[i].amount); });
    p.touched = true;
    storeDraft(true);
    render();
  });
  w.back.addEventListener('click', function () {
    var p = mine();
    if (!p) return;
    touch();
    if (kind === 'Medicine') { p.chgs = {}; medSync(p); }          // 030
    delete p.chg;
    p.touched = true;
    storeDraft(true);
    render();
  });
  w.rows.addEventListener('input', function (e) {
    var p = mine(), c = p && cxOf(kind, p), i = Number(e.target.getAttribute('data-i'));
    if (!c || !c.rows[i]) return;
    touch();
    c.rows[i].amount = e.target.value;
    p.touched = true;
    w.rec.hidden = true;                  // touched: no longer kept as recorded (026-2)
    storeDraft(false);
    cxLines(kind, p);
  });
  w.rows.addEventListener('click', function (e) {
    var b = e.target && e.target.closest ? e.target.closest('button.cxlo') : null;
    var p = mine(), c = p && cxOf(kind, p), i = b ? Number(b.getAttribute('data-i')) : -1;
    if (!b || !c || !c.rows[i]) return;
    touch();
    c.rows[i].out = !c.rows[i].out;
    if (!c.rows[i].out && isZero(amountNorm(c.rows[i].amount))) c.rows[i].amount = c.base[i].amount;     // AC-N3
    p.touched = true;
    storeDraft(true);
    render();
  });
}
function cxBuildRows(kind, c) {
  var w = CX[kind];
  w.rows.textContent = '';
  c.base.forEach(function (b, i) {
    var r = c.rows[i];
    var row = document.createElement('div');
    row.className = 'cxrow ' + (kind === 'Medicine' ? 'med' : 'shk') + (r.out ? ' out' : '');
    var inp = document.createElement('input');
    inp.type = 'text';
    inp.className = 'cxin';
    inp.setAttribute('inputmode', 'decimal');
    inp.setAttribute('autocomplete', 'off');
    inp.setAttribute('maxlength', String(AMOUNT_TYPED_MAX));
    inp.setAttribute('data-i', String(i));
    inp.setAttribute('aria-label', 'Amount of ' + b.what);
    inp.value = r.amount;
    inp.disabled = r.out;
    var tx = function (s) { var sp = document.createElement('span'); sp.className = 'cxw'; sp.textContent = s; return sp; };
    if (kind === 'Medicine') { row.appendChild(tx(b.what)); row.appendChild(inp); row.appendChild(tx(b.unit)); }
    else { row.appendChild(inp); row.appendChild(tx((b.unit !== '' ? b.unit + ' ' : '') + b.what)); }
    var lo = document.createElement('button');
    lo.type = 'button';
    lo.className = 'cxlo';
    lo.setAttribute('data-i', String(i));
    lo.textContent = r.out ? 'Put back' : 'Leave out';
    row.appendChild(lo);
    w.rows.appendChild(row);
  });
}
function cxLine(div, label, text) {
  div.textContent = '';
  var b = document.createElement('b');
  b.textContent = label + ' ';
  div.appendChild(b);
  div.appendChild(document.createTextNode(text));
}
function cxLines(kind, p) {
  var w = CX[kind], c = cxOf(kind, p);
  if (!w || !c) return;
  var kept = [];
  c.base.forEach(function (b, i) {
    var r = c.rows[i], a = amountNorm(r.amount);
    if (!r.out && !isZero(a)) kept.push(itemText(kind, { what: b.what, amount: a, unit: b.unit }));
  });
  Array.prototype.forEach.call(w.rows.querySelectorAll('input.cxin'), function (inp) {
    var i = Number(inp.getAttribute('data-i'));
    inp.classList.toggle('chg', !c.rows[i].out && !sameAmount(amountNorm(c.rows[i].amount), c.base[i].amount));
  });
  cxLine(w.reads, CX_WORDS[kind].reads, kept.length ? kept.join(', ') : 'nothing');
  var res = cxResult(kind, p);
  cxLine(w.chg, CX_WORDS[kind].changed, res === null ? 'nothing yet' : (res.bad ? '—' : res.changed));
  if (kind === 'Medicine') {             // 030 (drawing 4)
    w.hint.textContent = res && res.contents !== undefined
      ? 'For this entry only, saved as Custom medicine (from ' + medFromLabel(p) + '). Your sets stay as they are.'
      : 'For this entry only. Your sets stay as they are.';
  }
}
// Under the ticked usual one, before the choices after it (drawings 1 to 4). A fault here hides the rows and leaves the
// rest of the screen drawn (AC-W3).
function renderCx(kind, p) {
  try { drawCx(kind, p); } catch (e) { if (CX[kind]) { CX[kind].wrap.hidden = true; CX[kind].sig = ''; } }
}
function drawCx(kind, p) {
  if (kind === 'Medicine') { drawMedCx(p ? medPart(p) : null); return; }        // 030
  var w = CX[kind];
  if (!w) return;
  var u = p ? usualOf(kind, p.pick) : null;
  var c = u ? cxOf(kind, p) : null;
  var pickBtn = null;
  if (u && (c || itemsOk(rowsOf(kind, u)))) {
    Array.prototype.forEach.call(el('c-' + kind).querySelectorAll('.choice'), function (b) {
      if (b.getAttribute('data-name') === p.pick) pickBtn = b;
    });
  }
  if (!pickBtn) { w.wrap.hidden = true; return; }
  if (pickBtn.nextSibling !== w.wrap) pickBtn.parentNode.insertBefore(w.wrap, pickBtn.nextSibling);
  w.wrap.hidden = false;
  // What a changed entry recorded, when its rows are not what the screen shows (AC-W6)
  var fx = fixOn('Intraday') ? state.fix : null, o = fx ? fx.orig : null;
  var rec = !!fx && o[kind + ' changed'] !== undefined && keptAsRecorded(fx, kind) && (!c || !recordedRows(kind, o));
  w.rec.hidden = !rec;
  if (rec) {
    cxLine(w.rec, 'This entry recorded:', String(o[kind + ' contents'] === undefined ? '' : o[kind + ' contents']) +
           ' (changed: ' + String(o[kind + ' changed']) + '). It stays that way unless you change it here; ' +
           CX_WORDS[kind].btn + ' starts from ' + u.name + ' as it is now.');
  }
  w.btn.classList.toggle('on', !!c);
  w.btn.setAttribute('aria-expanded', c ? 'true' : 'false');
  w.body.hidden = !c;
  if (!c) { w.sig = ''; return; }
  var sig = JSON.stringify([c.id, c.base, c.rows.map(function (r) { return r.out; })]);
  if (w.sig !== sig) { cxBuildRows(kind, c); w.sig = sig; }
  Array.prototype.forEach.call(w.rows.querySelectorAll('input.cxin'), function (inp) {
    var r = c.rows[Number(inp.getAttribute('data-i'))];
    if (r && document.activeElement !== inp && inp.value !== r.amount) inp.value = r.amount;
  });
  w.hint.textContent = kind === 'Shake'
    ? 'For this shake only. Your next ' + u.name + ' is the usual again, and ' + u.name + ' itself stays as it is.'
    : 'For this entry only. Your next ' + u.name + ' is the usual again.';
  cxLines(kind, p);
}

// Change this time under the sets (drawings 2 to 4): after the last set, shown once a set is ticked (030).
function drawMedCx(p) {
  var w = CX.Medicine;
  if (!w) return;
  var sets = medSets(p);
  var c = sets.length ? medView(p) : null;
  var anchor = null;
  if (sets.length && (c || sets.every(function (u) { return itemsOk(rowsOf('Medicine', u)); }))) {
    var names = USUALS.Medicine.map(function (u) { return u.name; });
    Array.prototype.forEach.call(el('c-Medicine').querySelectorAll('.choice'), function (b) {
      if (names.indexOf(b.getAttribute('data-name')) >= 0) anchor = b;
    });
  }
  if (!anchor) { w.wrap.hidden = true; return; }
  if (anchor.nextSibling !== w.wrap) anchor.parentNode.insertBefore(w.wrap, anchor.nextSibling);
  w.wrap.hidden = false;
  var fx = fixOn('Intraday') ? state.fix : null, o = fx ? fx.orig : null;
  var rec = !!fx && o['Medicine changed'] !== undefined && medKept(fx) && (!c || !medRecRows(o));
  w.rec.hidden = !rec;
  if (rec) {
    cxLine(w.rec, 'This entry recorded:', String(o['Medicine contents'] === undefined ? '' : o['Medicine contents']) +
           ' (changed: ' + String(o['Medicine changed']) + '). It stays that way unless you change it here; ' +
           CX_WORDS.Medicine.btn + ' starts from your sets as they are now.');
  }
  w.btn.classList.toggle('on', !!c);
  w.btn.setAttribute('aria-expanded', c ? 'true' : 'false');
  w.body.hidden = !c;
  if (!c) { w.sig = ''; return; }
  var sig = JSON.stringify([c.id, c.base, c.rows.map(function (r) { return r.out; })]);
  if (w.sig !== sig) { cxBuildRows('Medicine', c); w.sig = sig; }
  Array.prototype.forEach.call(w.rows.querySelectorAll('input.cxin'), function (inp) {
    var r = c.rows[Number(inp.getAttribute('data-i'))];
    if (r && document.activeElement !== inp && inp.value !== r.amount) inp.value = r.amount;
  });
  cxLines('Medicine', p);
}

// ------------------------------------------------------------------ My usual ones (025)

var PICK_NOTE = { Shake: 'Pick which shake you had, or tap Shake again to take it off.',
                  Medicine: 'Tick at least one medicine, or tap Medicine again to take it off.' };          // 030 (G030-2)
// The first of Shake and Medicine tapped with none picked yet (D173), or null.
function unpickedKind(dr) {
  return USUAL_KINDS.filter(function (k) { return !!dr[k] && dr[k].pick === null; })[0] || null;
}
var KIND_WORDS = { Shake: { one: 'shake', many: 'shakes', add: '+ Add a shake', head: 'Shakes', choices: 'Shake' },
                   Medicine: { one: 'set', many: 'medicine sets', add: '+ Add a set', head: 'Medicine', choices: 'Medicine' } };
// What is typed there, cleaned (Q38): characters that show as nothing taken out, runs of spaces made one.
function cleanTyped(s) {
  return String(s === undefined || s === null ? '' : s).replace(INVISIBLE, '').replace(INVISIBLE_TYPED, '').replace(/\s+/g, ' ').trim();
}
function nameKey(s) { return cleanTyped(s).toLowerCase(); }
// One row as it reads: a shake's "40 g oats", a medicine's "pill A 2 x 20 units".
function itemText(kind, it) {
  var parts = kind === 'Medicine' ? [it.what, it.amount, it.unit] : [it.amount, it.unit, it.what];
  return parts.filter(function (p) { return p !== ''; }).join(' ');
}
function contentsOf(kind, items) { return items.map(function (it) { return itemText(kind, it); }).join(', '); }
function itemsOk(items) {
  return Array.isArray(items) && items.length >= 1 && items.length <= ITEMS_MAX && items.every(function (it) {
    return isObj(it) && typeof it.what === 'string' && typeof it.amount === 'string' && typeof it.unit === 'string' && it.what !== '' &&
           (it.amount === '' || AMOUNT_RE.test(it.amount)) && it.what.length <= ITEM_TEXT_MAX && it.unit.length <= ITEM_TEXT_MAX;
  });
}
// The rows of a usual one: its stored rows when they read as its line, else split from the line (D172).
function rowsOf(kind, u) {
  if (itemsOk(u.items) && contentsOf(kind, u.items) === u.contents) return clone(u.items);
  if (u.contents === '') return [{ what: '', amount: '', unit: '' }];
  return u.contents.split(', ').map(function (part) { return splitItem(kind, part); });
}
// One part of a stored line as a row; a part that would not read exactly as before goes whole into What.
// "pill A 40 units (2 x 20 units)" becomes pill A, 2, "x 20 units" (D172).
function splitItem(kind, part) {
  var it = null, m;
  if (kind === 'Medicine') {
    m = /^(.*?\S)\s+(\d+(?:\.\d+)?|\.\d+)(?:\s+(.*\S))?$/.exec(part);
    if (m) {
      it = { what: m[1], amount: m[2], unit: m[3] || '' };
      var b = /^(\S+)\s*\((\d+)\s*x\s*(\d+(?:\.\d+)?)\s*(\S+)\)$/.exec(it.unit);
      if (b && b[1] === b[4] && Math.abs(Number(b[2]) * Number(b[3]) - Number(it.amount)) < 1e-9 && itemText(kind, it) === part) {
        return { what: it.what, amount: b[2], unit: 'x ' + b[3] + ' ' + b[4] };
      }
    }
  } else {
    m = /^(\d+(?:\.\d+)?|\.\d+)\s+(\S+)\s+(.*\S)$/.exec(part);
    if (m) it = { what: m[3], amount: m[1], unit: m[2] };
  }
  if (it && itemText(kind, it) === part) return it;
  return { what: part, amount: '', unit: '' };
}
// Why the usual ones cannot be changed just now, or ''.
function usualsLocked() {
  if (state.noStorage) return 'This phone’s storage could not be opened, so your usual ones can’t be changed just now. Close the page and open it again; if it keeps happening, tell Claude.';
  if (state.reading || state.usualsFrom === 'not read') return 'Your usual ones could not be read on this phone just now, so they can’t be changed. Close the page and open it again; if this stays, tell Claude.';
  if (state.usualsFrom === 'unreadable') return 'The usual ones stored on this phone cannot be read, so they can’t be changed here. Tell Claude.';
  return '';
}
var OTHER_COPY_USUALS = 'Your usual ones were changed in another open copy of the day log just now, so this shows the latest. ' +
                        'If a change of yours is missing, make it again. ' + CLOSE_OTHER;
function muRev() { return (state.mu && state.mu.rev || 0) + 1; }
function muList(note, bad) {
  var from = state.mu ? state.mu.from : 'Shake';
  state.mu = { view: 'list', from: from, note: note || '', bad: !!bad, rev: muRev() };
}
function openUsuals(kind) {
  if (fixOn('Intraday') || !state.loaded) return;
  armedId = null;
  storeDraft(true);
  closePad();
  closeTpad();
  el('nothing').hidden = true;
  state.mu = { view: 'list', from: kind, note: '', bad: false, rev: muRev() };
  render();
  window.scrollTo(0, 0);
  loadRoutines().then(function () { if (state.mu && state.mu.view === 'list') muRedraw(null); });     // 034
  loadExercises().then(function () { if (state.mu && state.mu.view === 'list') muRedraw(null); });    // 040
  loadXRoutines().then(function () { if (state.mu && state.mu.view === 'list') muRedraw(null); });    // 042
}
function closeUsuals() {
  var from = state.mu ? state.mu.from : null;
  state.mu = null;
  render();
  var p = from ? el('p-' + from) : null;
  if (p && !p.hidden) { try { p.scrollIntoView({ block: 'center' }); } catch (x) { window.scrollTo(0, 0); } } else window.scrollTo(0, 0);
}
function openUsualEdit(kind, id) {
  var u = id ? USUALS[kind].filter(function (x) { return x.id === id; })[0] : null;
  if (id && !u) return;
  state.mu = { view: 'edit', from: state.mu ? state.mu.from : kind, kind: kind, id: u ? u.id : null, base: u ? u.version : 0,
               origName: u ? u.name : '', origContents: u ? u.contents : '', name: u ? u.name : '',
               rows: u ? rowsOf(kind, u) : [{ what: '', amount: '', unit: '' }], ask: false, note: '', bad: false, rev: muRev() };
  render();
  window.scrollTo(0, 0);
}

// The screen, drawn again only when what it shows changes (rev), so typing is never interrupted.
var muDrawn = 0;
function renderUsuals() {
  var open = !!state.mu;
  document.body.classList.toggle('usualsopen', open);
  var sc = el('sc-Usuals');
  sc.hidden = !open;
  if (!open) { if (muDrawn) { sc.textContent = ''; muDrawn = 0; } return; }
  if (state.mu.rev === muDrawn) return;
  muDrawn = state.mu.rev;
  sc.textContent = '';
  var add = function (parent, tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    parent.appendChild(e);
    return e;
  };
  var m = state.mu, locked = usualsLocked();
  var bar = add(sc, 'div', 'mubar');
  var back = add(bar, 'button', 'muback', m.view === 'list' ? '‹ Back' : '‹ My usual ones');
  back.type = 'button'; back.id = 'muback';
  var ttl = m.view === 'list' ? 'My usual ones' : m.view === 'redit' ? (m.id ? 'Change ' + m.origName : 'New routine') :
            m.view === 'xedit' ? (m.id ? 'Change an exercise' : 'New exercise') :
            m.view === 'xredit' ? (m.id ? 'Change ' + m.origName : 'New routine') :
            (m.id ? 'Change ' + m.origName : (m.kind === 'Shake' ? 'New shake' : 'New medicine set'));
  if (m.view === 'redit') locked = routinesLocked();     // 034: the usual ones' state does not stop routines
  if (m.view === 'xedit') locked = exercisesLocked();    // 040: nor exercises
  if (m.view === 'xredit') locked = xroutinesLocked() || exercisesLocked();    // 042
  add(bar, 'span', 'muttl', ttl).id = 'muttl';
  if (m.note) { var n = add(sc, 'div', 'munote' + (m.bad ? ' bad' : ''), m.note); n.id = 'munote'; }
  if (locked) { var l = add(sc, 'div', 'munote bad', locked); l.id = 'mulocked'; }
  if (m.view === 'list') {
    USUAL_KINDS.forEach(function (kind) {
      var w = KIND_WORDS[kind];
      add(sc, 'h3', '', w.head);
      if (!USUALS[kind].length) add(sc, 'div', 'ucard none', 'None yet.');
      USUALS[kind].forEach(function (u) {
        var card = add(sc, 'div', 'ucard');
        card.setAttribute('data-id', u.id);
        var t = add(card, 'div', '');
        add(t, 'div', 'un', u.name);
        add(t, 'div', 'uc', u.contents);
        if (!locked) {
          var c = add(card, 'button', 'btn muchg', 'Change');
          c.type = 'button'; c.setAttribute('data-kind', kind); c.setAttribute('data-id', u.id);
        }
      });
      if (!locked) {
        var a = add(sc, 'button', 'muadd munew', w.add);
        a.type = 'button'; a.setAttribute('data-kind', kind); a.id = 'muadd-' + kind;
      }
    });
    // Workout routines (034) are no longer shown here (041, D334): kept on the phone and in the sheet, not deleted.
    // Exercises (040, sketch 1): his own list, in the groups it arrived in; one added on the phone comes last
    add(sc, 'h3', '', 'Exercises');
    var xl = exercisesLocked();
    if (xl) { var xlx = add(sc, 'div', state.ex ? 'munote bad' : 'ucard none', xl); xlx.id = 'muxlocked'; }
    else {
      var xs = state.ex.value.list;
      if (!xs.length) add(sc, 'div', 'ucard none', 'No exercises yet.');
      else add(sc, 'div', 'xhint', 'Under each name: the boxes it shows in a workout.');
      var xgrp = null, xlast = null;
      xs.forEach(function (x) {
        if (xgrp === null || x.g !== xlast) { xgrp = add(sc, 'div', 'xgrp'); xlast = x.g; }
        var row = add(xgrp, 'div', 'xrow');
        row.setAttribute('data-id', x.id);
        var tx = add(row, 'div', 'tx');
        add(tx, 'div', 'nm', x.name);
        add(tx, 'div', 'bx', exerciseBoxes(x));
        var cx = add(row, 'button', 'muxchg', 'Change');
        cx.type = 'button'; cx.setAttribute('data-id', x.id);
      });
      var ax = add(sc, 'button', 'muadd', '+ Add an exercise');
      ax.type = 'button'; ax.id = 'muadd-Exercise';
    }
    xrPartDraw(sc, add);                                                                           // 042
    add(sc, 'div', 'hint', 'A change counts from now on. Entries already saved keep what they recorded.').style.marginTop = '12px';
    return;
  }
  if (m.view === 'redit') { drawRoutineEdit(sc, add, m, locked); return; }     // 034
  if (m.view === 'xedit') { drawExerciseEdit(sc, add, m, locked); return; }    // 040
  if (m.view === 'xredit') { drawXRoutineEdit(sc, add, m, locked); return; }   // 042
  // Change or New
  var kind = m.kind;
  add(sc, 'h3', '').appendChild(document.createTextNode('Name'));
  var nm = add(sc, 'input', 'box line');
  nm.id = 'muname'; nm.type = 'text'; nm.maxLength = USUAL_NAME_TYPED_MAX; nm.autocomplete = 'off';
  nm.placeholder = kind === 'Shake' ? 'Name, like Shake 2' : 'Name, like Night set';
  nm.value = m.name;
  add(sc, 'h3', '', 'What’s in it');
  var cols = kind === 'Medicine' ? [['What', 'what'], ['Amount', 'amount'], ['Unit', 'unit']] : [['Amount', 'amount'], ['Unit', 'unit'], ['What', 'what']];
  var ph = kind === 'Medicine' ? { what: 'vitamin C', amount: '1', unit: 'tablet' } : { what: 'oats', amount: '40', unit: 'g' };     // made-up examples (025-2)
  if (m.rows.length) {
    var lb = add(sc, 'div', 'mulbls ' + kind);
    cols.forEach(function (c) { add(lb, 'span', '', c[0]); });
    add(lb, 'span', '');
  }
  m.rows.forEach(function (r, i) {
    var row = add(sc, 'div', 'murow ' + kind);
    row.setAttribute('data-i', String(i));
    cols.forEach(function (c) {
      var inp = add(row, 'input', '');
      inp.type = 'text'; inp.autocomplete = 'off';
      inp.setAttribute('data-f', c[1]);
      inp.setAttribute('aria-label', c[0] + ', item ' + (i + 1));
      inp.maxLength = c[1] === 'amount' ? 12 : ITEM_TEXT_MAX;
      if (c[1] === 'amount') inp.inputMode = 'decimal';
      if (i === 0 && !m.id) inp.placeholder = ph[c[1]];
      inp.value = r[c[1]];
    });
    var x = add(row, 'button', 'mux', '✕');
    x.type = 'button'; x.setAttribute('aria-label', 'Take item ' + (i + 1) + ' off');
  });
  var ar = add(sc, 'button', 'muadd', '+ Add an item');
  ar.type = 'button'; ar.id = 'muaddrow'; ar.style.marginTop = '8px';
  var rd = add(sc, 'div', 'mureads');
  add(rd, 'b', '', 'Reads: ');
  add(rd, 'span', '', '').id = 'mureads';
  muReads();
  add(sc, 'div', 'hint', m.id ? 'From now on, ' + m.origName + ' is what you save here. Entries already saved keep what they recorded.'
                              : 'Saved to your usual ' + KIND_WORDS[kind].many + ' and to your sheet.');
  var sv = add(sc, 'button', 'save', m.id ? 'Save changes to ' + m.origName : (kind === 'Shake' ? 'Save new shake' : 'Save new set'));
  sv.type = 'button'; sv.id = 'musave';
  if (locked) sv.disabled = true;
  var cn = add(sc, 'button', 'btn quiet wide', 'Cancel');
  cn.type = 'button'; cn.id = 'mucancel';
  if (m.id && !locked) {
    if (!m.ask) {
      var st = add(sc, 'button', 'mustop', 'Stop using ' + m.origName);
      st.type = 'button'; st.id = 'mustop';
      add(sc, 'div', 'hint', m.origName + ' comes off your ' + KIND_WORDS[kind].choices + ' choices. Your sheet keeps it, marked removed, and entries already saved keep it.');
    } else {
      var ask = add(sc, 'div', 'muask');
      ask.id = 'muask';
      add(ask, 'b', '', 'Stop using ' + m.origName + '?');
      ask.appendChild(document.createTextNode(' It comes off your ' + KIND_WORDS[kind].choices + ' choices. Entries already saved keep it.'));
      var bs = add(ask, 'div', 'muaskbtns');
      var y = add(bs, 'button', 'btn muyes', 'Yes, stop using it'); y.type = 'button'; y.id = 'muyes';
      var no = add(bs, 'button', 'btn quiet', 'No'); no.type = 'button'; no.id = 'muno';
    }
  }
}
function muReads() {
  var m = state.mu, r = el('mureads');
  if (!m || m.view !== 'edit' || !r) return;
  var rows = m.rows.map(function (x) { return { what: cleanTyped(x.what), amount: cleanTyped(x.amount), unit: cleanTyped(x.unit) }; })
                   .filter(function (x) { return x.what || x.amount || x.unit; });
  r.textContent = rows.length ? contentsOf(m.kind, rows) : '(nothing yet)';
}
function muRedraw(focus) {
  state.mu.rev = muRev();
  render();
  if (focus) { var f = document.querySelector(focus); if (f) { try { f.focus(); } catch (x) { /* ignore */ } } }
}
function wireUsuals() {
  var sc = el('sc-Usuals');
  sc.addEventListener('click', function (e) {
    var t = e.target && e.target.closest ? e.target.closest('button') : null;
    var m = state.mu;
    if (!t || !m) return;
    if (t.id === 'muback') { if (m.view === 'list') closeUsuals(); else { muList(''); render(); window.scrollTo(0, 0); } return; }
    if (t.id === 'mucancel') { muList(''); render(); window.scrollTo(0, 0); return; }
    if (m.view === 'list' && t.classList.contains('murchg')) { openRoutineEdit(t.getAttribute('data-id')); return; }     // 034
    if (m.view === 'list' && t.id === 'muadd-Routine') { openRoutineEdit(null); return; }
    if (m.view === 'redit') { routineTap(t); return; }
    if (m.view === 'list' && t.classList.contains('muxchg')) { openExerciseEdit(t.getAttribute('data-id')); return; }     // 040
    if (m.view === 'list' && t.id === 'muadd-Exercise') { openExerciseEdit(null); return; }
    if (m.view === 'xedit') { exerciseTap(t); return; }
    if (m.view === 'list' && t.classList.contains('muxrchg')) { openXRoutineEdit(t.getAttribute('data-id')); return; }     // 042
    if (m.view === 'list' && t.id === 'muadd-XRoutine') { openXRoutineEdit(null); return; }
    if (m.view === 'xredit') { xroutineTap(t); return; }
    if (m.view === 'list') {
      if (usualsLocked()) return;
      if (t.classList.contains('muchg')) { openUsualEdit(t.getAttribute('data-kind'), t.getAttribute('data-id')); return; }
      if (t.classList.contains('munew')) { openUsualEdit(t.getAttribute('data-kind'), null); return; }
      return;
    }
    if (t.classList.contains('mux')) {
      var i = Number(t.closest('.murow').getAttribute('data-i'));
      m.rows.splice(i, 1);
      m.note = '';
      muRedraw(null);
      return;
    }
    if (t.id === 'muaddrow') {
      if (m.rows.length >= ITEMS_MAX) { m.note = 'A usual one can hold up to ' + ITEMS_MAX + ' items.'; m.bad = true; muRedraw(null); return; }
      m.rows.push({ what: '', amount: '', unit: '' });
      m.note = '';
      muRedraw('.murow[data-i="' + (m.rows.length - 1) + '"] input');
      return;
    }
    if (t.id === 'musave') { muSave(); return; }
    if (t.id === 'mustop') { m.ask = true; m.note = ''; muRedraw(null); return; }
    if (t.id === 'muno') { m.ask = false; muRedraw(null); return; }
    if (t.id === 'muyes') { muStop(); return; }
  });
  sc.addEventListener('input', function (e) {
    var t = e.target, m = state.mu;
    if (!t || !m) return;
    if (m.view === 'redit') {                                                          // 034
      if (t.id === 'murname') m.name = t.value;
      else if (t.id === 'murmname' && m.box && m.box.mode === 'add') m.box.name = t.value;
      return;
    }
    if (m.view === 'xedit') { if (t.id === 'muxname') { m.name = t.value; muxReads(); } return; }     // 040
    if (m.view === 'xredit') { if (t.id === 'muxrname') m.name = t.value; return; }                     // 042
    if (m.view !== 'edit') return;
    if (t.id === 'muname') { m.name = t.value; return; }
    var row = t.closest ? t.closest('.murow') : null;
    if (!row) return;
    var i = Number(row.getAttribute('data-i')), f = t.getAttribute('data-f');
    if (m.rows[i] && f) { m.rows[i][f] = t.value; muReads(); }
  });
}

// Checks what was typed, then writes the next version (or a new one), compared first (G025-2, G025-3).
function muSave() {
  var m = state.mu;
  if (!m || m.view !== 'edit' || muBusy) return;
  if (usualsLocked()) { muRedraw(null); return; }
  var kind = m.kind, w = KIND_WORDS[kind];
  var name = cleanTyped(m.name);
  var rows = m.rows.map(function (x) { return { what: cleanTyped(x.what), amount: cleanTyped(x.amount), unit: cleanTyped(x.unit) }; })
                   .filter(function (x) { return x.what || x.amount || x.unit; });
  rows.forEach(function (x) { if (/^\.\d/.test(x.amount)) x.amount = '0' + x.amount; });
  var err = '';
  if (!name) err = 'Give it a name.';
  else if (name.length > USUAL_NAME_TYPED_MAX) err = 'A name can be up to ' + USUAL_NAME_TYPED_MAX + ' characters.';
  else if (reservedName(name)) err = '“' + reservedName(name) + '” can’t be used as a name.';          // 029 (G029-5)
  else if (kind === 'Medicine' && name !== m.origName && /(^|\s)\+(\s|$)/.test(name)) {     // 030-2 (Agent AG, N4): a new or changed name
    err = 'A set’s name can’t have a + standing on its own, because the sheet joins sets ticked together with “ + ”.';     // 030 (G030-5)
  }
  else if (USUALS[kind].some(function (u) { return u.id !== m.id && nameKey(u.name) === name.toLowerCase(); })) {
    err = 'You already have a ' + w.one + ' called ' + name + '. Pick another name.';
  } else if (!rows.length) err = 'Add at least one item.';
  else if (rows.length > ITEMS_MAX) err = 'A usual one can hold up to ' + ITEMS_MAX + ' items.';
  else if (rows.some(function (x) { return !x.what; })) err = 'Each item needs What. Fill it in, or take that item off with ✕.';
  else if (rows.some(function (x) { return x.amount !== '' && !AMOUNT_RE.test(x.amount); })) {
    err = 'Amount must be a number, like 40 or 1.5. Leave it empty if there is none.';
  } else if (rows.some(function (x) { return x.what.length > ITEM_TEXT_MAX || x.unit.length > ITEM_TEXT_MAX; })) {
    err = 'What and Unit can be up to ' + ITEM_TEXT_MAX + ' characters.';
  }
  var contents = err ? '' : contentsOf(kind, rows);
  if (!err && contents.length > USUAL_MAX) err = 'This is too long: what it holds can be up to ' + USUAL_MAX.toLocaleString('en-US') + ' characters.';
  if (err) { m.note = err; m.bad = true; muRedraw(null); window.scrollTo(0, 0); return; }
  if (m.id && name === m.origName && contents === m.origContents) {
    muList('Nothing was changed, so nothing was saved.');
    render();
    window.scrollTo(0, 0);
    return;
  }
  var stamp = DL.stampNow();
  writeUsuals(function (st) {
    var list = st[kind];
    if (m.id) {
      var i = -1;
      list.forEach(function (u, j) { if (u.id === m.id) i = j; });
      if (i < 0 || list[i].version !== m.base) return null;        // not what he opened (taken from another copy meanwhile)
      list[i] = { id: m.id, version: m.base + 1, name: name, contents: contents, items: rows, savedAt: stamp };
    } else {
      list.push({ id: newUsualId(kind, st), version: 1, name: name, contents: contents, items: rows, savedAt: stamp });
    }
    return st;
  }, m.id && name !== m.origName ? { kind: kind, from: m.origName, to: name } : null, function (wrote) {
    if (!wrote) { muList(OTHER_COPY_USUALS, true); render(); window.scrollTo(0, 0); return; }
    muList(m.id ? 'Saved. ' + name + ' is changed from now on.' : 'Saved. ' + name + ' is added to your ' + w.many + '.');
    render();
    window.scrollTo(0, 0);
  });
}
function muStop() {
  var m = state.mu;
  if (!m || m.view !== 'edit' || !m.id || muBusy) return;
  if (usualsLocked()) { muRedraw(null); return; }
  var kind = m.kind, stamp = DL.stampNow(), gone = null;
  writeUsuals(function (st) {
    var list = st[kind], i = -1;
    list.forEach(function (u, j) { if (u.id === m.id) i = j; });
    if (i < 0 || list[i].version !== m.base) return null;
    var u = list[i];
    gone = u.name;
    list.splice(i, 1);
    var r = { kind: kind, id: u.id, version: u.version + 1, name: u.name, contents: u.contents, savedAt: stamp };
    if (itemsOk(u.items)) r.items = u.items;
    st.removed = (Array.isArray(st.removed) ? st.removed : []).concat([r]);
    return st;
  }, { kind: kind, from: m.origName, to: null }, function (wrote) {
    if (!wrote) { muList(OTHER_COPY_USUALS, true); render(); window.scrollTo(0, 0); return; }
    muList('Done. ' + gone + ' is off your ' + KIND_WORDS[kind].choices + ' choices.');
    render();
    window.scrollTo(0, 0);
  });
}
function newUsualId(kind, st) {
  var used = {};
  USUAL_KINDS.forEach(function (k) { (st[k] || []).forEach(function (u) { used[u.id] = true; }); });
  (Array.isArray(st.removed) ? st.removed : []).forEach(function (u) { used[u.id] = true; });
  var id;
  do {
    var r = '';
    for (var i = 0; i < 12; i++) r += 'abcdefghijklmnopqrstuvwxyz0123456789'.charAt(Math.floor(Math.random() * 36));
    id = 'usual-' + (kind === 'Shake' ? 'shake' : 'medicine') + '-' + r;
  } while (used[id]);
  return id;
}
// The half-filled screen's pick follows a renamed usual one, or comes off one no longer used (G025-6).
function movePick(kind, from, to) {
  var dr = state.draft;
  if (kind === 'Medicine') {                 // 030: the set among those ticked
    var p = dr && isObj(dr.Medicine) ? medPart(dr.Medicine) : null;
    if (!p || p.names.indexOf(from) < 0) return;
    if (to === null) {
      var u = usualOf('Medicine', from);
      if (u) delete p.chgs[u.id];
      p.names = p.names.filter(function (n) { return n !== from; });
      if (!p.names.length && !p.se) { dr.Medicine = null; settleOf('Intraday', dr); }
    } else p.names = p.names.map(function (n) { return n === from ? to : n; });
    if (dr.Medicine) medSync(p);
    storeDraft(true);
    return;
  }
  if (!dr || !dr[kind] || dr[kind].pick !== from) return;
  if (to === null) { dr[kind] = null; settleOf('Intraday', dr); } else dr[kind].pick = to;
  storeDraft(true);
}

// One storage step: the stored usual ones are read and compared with what this page last read; only if
// unchanged is make(stored) written (it returns the new value, or null to write nothing). Once written, the
// half-filled screen's pick is moved (move: { kind, from, to }, G025-6) before the choices are put right.
// done(written or null).
var muBusy = false;
function writeUsuals(make, move, done) {
  if (muBusy) return;
  muBusy = true;
  var known = state.usualsKnown, got, wrote = null, refused = false;
  DL.db().then(function (d) {
    return new Promise(function (resolve, reject) {
      var t = d.transaction(['kv'], 'readwrite');
      var s = t.objectStore('kv');
      var q = s.get('usuals');
      q.onsuccess = function () {
        got = q.result;
        if (stable(got) !== known) { refused = true; return; }
        var base = got === undefined ? { Shake: [], Medicine: [] } : clone(got);
        wrote = make(base);
        if (!wrote) return;
        if (!usualsReadable(wrote) || !removedOk(wrote.removed)) { wrote = null; throw new Error('not a readable value'); }
        s.put(wrote, 'usuals');
      };
      t.oncomplete = function () { resolve(); };
      t.onerror = function () { reject(t.error || new Error('storage error')); };
      t.onabort = function () { reject(t.error || new Error('storage aborted')); };
    });
  }).then(function () {
    muBusy = false;
    if (refused) { loadUsuals({ ok: true, value: got }); afterUsualsChanged(false); done(null); return; }
    if (wrote) {
      loadUsuals({ ok: true, value: wrote });
      if (move) movePick(move.kind, move.from, move.to);
      afterUsualsChanged(false);
      tellKept();
      kick();
    }
    done(wrote);
  }, function () {
    muBusy = false;
    if (state.mu) {
      state.mu.note = 'Not saved: this phone could not write to its own storage just now. Try again; if it keeps happening, tell Claude.';
      state.mu.bad = true;
      muRedraw(null);
      window.scrollTo(0, 0);
    }
  });
}
// After the usual ones changed (here, or in another open copy: byOther): the choices are built again, and an open
// My usual ones goes back to its list, saying so when another copy changed them.
function afterUsualsChanged(byOther) {
  buildUsualChoices();
  settleUsualPicks(state.draft);
  if (byOther && state.mu) { muList(OTHER_COPY_USUALS, true); window.scrollTo(0, 0); }
  render();
}

// ------------------------------------------------------------------ workout routines (034)

// His routines (R128, D276 to D280): kv "routines" { list: [r], removed: [r] }, r = { id, version, name, moves: [{ k, name }],
// savedAt }. A key of its own, so pages before 034 never read or rewrite it. A routine keeps each move's name and kind only
// (D276); its moves keep the order added (D278). Sent to the Usual ones tab as Kind "Workout routine", Contents one move per
// line ("Heel slides, PT"), at each version, like the usual ones (G034-6).
var ROUTINES_MAX = 100;
var ROUTINE_ID = /^routine-[a-z0-9]{12}$/;
var OTHER_COPY_ROUTINES = 'Your routines were changed in another open copy of the day log just now, so this shows the latest. ' +
                          'If a change of yours is missing, make it again. ' + CLOSE_OTHER;
var ROUTINES_UNREAD = 'Your routines could not be read on this phone just now, so they can’t be shown or changed. Close the page and open it again; if this stays, tell Claude.';
function routineOk(r) {
  return isObj(r) && typeof r.id === 'string' && ROUTINE_ID.test(r.id) && isNum(r.version) && r.version === Math.floor(r.version) &&
         r.version >= 1 && r.version <= USUAL_VERSION_MAX && typeof r.name === 'string' && r.name.length >= 1 && r.name.length <= USUAL_NAME_TYPED_MAX + 20 &&
         Array.isArray(r.moves) && r.moves.length >= 1 && r.moves.length <= MOVES_MAX &&
         r.moves.every(function (m) { return isObj(m) && moveKind(m.k) !== null && typeof m.name === 'string' && m.name.length >= 1 && m.name.length <= MOVE_NAME_MAX + 20; }) &&
         noneOr(r.savedAt, function (x) { return typeof x === 'string'; });
}
function routinesOk(v) {
  if (!(isObj(v) && Array.isArray(v.list) && v.list.length <= ROUTINES_MAX && v.list.every(routineOk) &&
        noneOr(v.removed, function (rm) { return Array.isArray(rm) && rm.length <= REMOVED_MAX && rm.every(routineOk); }))) return false;
  var ids = {};                                                     // one ID once, a name with something in it (034-2)
  return v.list.every(function (r) { if (ids[r.id] || !cleanTyped(r.name)) return false; ids[r.id] = true; return true; });
}
function routineText(r) { return r.moves.map(function (m) { return m.name + ', ' + moveKind(m.k).name; }).join('\n'); }
// Another open copy may have changed the routines (034-2, AK F1): read again; an open list is drawn again, and a routine
// being changed goes back to the list, saying so (as the usual ones do).
function catchUpRoutines() {
  if (!state.rt || muBusy || state.noStorage) return Promise.resolve();
  return DL.get('kv', 'routines').then(function (v) {
    if (muBusy || !state.rt || stable(v) === state.rt.known) return;
    var ok = v === undefined || routinesOk(v);
    state.rt = { read: true, ok: ok, value: v === undefined ? { list: [], removed: [] } : (ok ? clone(v) : null), known: stable(v) };
    if (state.mu && state.mu.view === 'redit') { muList(OTHER_COPY_ROUTINES, true); render(); window.scrollTo(0, 0); }
    else if (state.mu && state.mu.view === 'list') muRedraw(null);
    if (!state.mu) render();                                             // Workout's choices (035)
  }, function () { /* read again next time */ });
}
// The routines offered under Workout (035, G035-10): those in use, in My usual ones' order; none while an entry is changed.
function routineChoices() {
  if (fixOn('Intraday') || !state.rt || !state.rt.ok || !state.rt.value) return [];
  return state.rt.value.list;
}
function routineById(id) {
  if (!state.rt || !state.rt.ok || !state.rt.value) return null;
  return state.rt.value.list.filter(function (r) { return r.id === id; })[0] || null;
}
var rtChoiceSig = null;
function drawRoutineChoices() {
  var list = routineChoices();
  var sig = JSON.stringify(list.map(function (r) { return [r.id, r.name, r.moves.length]; }));
  if (sig === rtChoiceSig) return;
  rtChoiceSig = sig;
  var c = el('c-Workout');
  Array.prototype.slice.call(c.querySelectorAll('.rtchoice')).forEach(function (b) { b.parentNode.removeChild(b); });
  var first = c.firstChild;
  list.forEach(function (r) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'choice rtchoice';
    b.setAttribute('data-rt', r.id); b.setAttribute('data-name', r.name); b.setAttribute('aria-pressed', 'false');
    var t = document.createElement('span'); t.className = 'cn'; t.textContent = r.name; b.appendChild(t);
    var s = document.createElement('span'); s.className = 'cc'; s.textContent = 'routine, ' + movesCount(r.moves.length) + ': tap Done as you finish each'; b.appendChild(s);
    var k = document.createElement('span'); k.className = 'chk'; k.textContent = '✓'; b.appendChild(k);
    c.insertBefore(b, first);
  });
}
function loadRoutines() {
  return DL.get('kv', 'routines').then(function (v) {
    var ok = v === undefined || routinesOk(v);
    state.rt = { read: true, ok: ok, value: v === undefined ? { list: [], removed: [] } : (ok ? clone(v) : null), known: stable(v) };
  }, function () { state.rt = { read: false, ok: false, value: null, known: null }; });
}
function routinesLocked() {
  if (state.noStorage) return 'This phone’s storage could not be opened, so your routines can’t be changed just now. Close the page and open it again; if it keeps happening, tell Claude.';
  if (!state.rt) return 'Reading your routines…';
  if (!state.rt.read) return ROUTINES_UNREAD;
  if (!state.rt.ok) return 'The routines stored on this phone cannot be read, so they can’t be shown or changed here. Tell Claude.';     // 034-2
  return '';
}
function newRoutineId(v) {
  var used = {};
  v.list.concat(Array.isArray(v.removed) ? v.removed : []).forEach(function (r) { used[r.id] = true; });
  var id;
  do {
    var s = '';
    for (var i = 0; i < 12; i++) s += 'abcdefghijklmnopqrstuvwxyz0123456789'.charAt(Math.floor(Math.random() * 36));
    id = 'routine-' + s;
  } while (used[id]);
  return id;
}
function openRoutineEdit(id) {
  if (routinesLocked()) return;
  var r = id ? state.rt.value.list.filter(function (x) { return x.id === id; })[0] : null;
  if (id && !r) return;
  state.mu = { view: 'redit', from: state.mu ? state.mu.from : 'Workout', id: r ? r.id : null, base: r ? r.version : 0,
               origName: r ? r.name : '', origMoves: r ? clone(r.moves) : [], name: r ? r.name : '', moves: r ? clone(r.moves) : [],
               past: null, names: null, pastOn: null, box: null, allNames: false, ask: false, note: '', bad: false, rev: muRev() };
  render();
  window.scrollTo(0, 0);
  loadRoutineHelp();
}
// Names used before (every kind, newest first, as on the Workout screen) and the 5 newest made-up workouts with moves
// (D277); a copied move takes the kind its name was last used with (G034-1).
function loadRoutineHelp() {
  newestEntries().then(function (newest) {
    var m = state.mu;
    if (!m || m.view !== 'redit') return;
    var vs = Object.keys(newest).map(function (id) { return newest[id]; })
      .filter(function (v) { return v && v.state !== 'undone' && !!v.test === !!state.test && Array.isArray(v.moves); })
      .sort(function (a, b) { return (b.seq || 0) - (a.seq || 0); });
    var names = [], keys = {}, kindOf = {};
    vs.forEach(function (v) {
      v.moves.slice().reverse().forEach(function (mv) {
        if (!moveOk(mv)) return;
        var key = nameKey(mv.name);
        if (!key || keys[key + '|' + mv.k]) return;                     // one per name and kind (037-2, AN F1)
        keys[key + '|' + mv.k] = true;
        if (!kindOf[key]) kindOf[key] = mv.k;                            // the kind it was last used with (G034-1)
        names.push({ k: mv.k, name: cleanTyped(mv.name).slice(0, MOVE_NAME_MAX) });
      });
    });
    var past = vs.filter(function (v) { return isObj(v.fields) && v.fields['Workout'] && v.fields['Workout'] !== 'Walk' && v.moves.some(moveOk); })
      .map(function (v) {
        var d = isDay(v.fields['Calendar date']) ? v.fields['Calendar date'] : (isDay(v.fields['Log day']) ? v.fields['Log day'] : null);
        var t = isHM(v.fields['Time']) ? v.fields['Time'] : null;
        var ms = v.moves.filter(moveOk).slice(0, MOVES_MAX).map(function (mv) {
          var nm = cleanTyped(mv.name).slice(0, MOVE_NAME_MAX);
          return { k: kindOf[nameKey(nm)] || mv.k, name: nm };
        }).filter(function (mv) { return !!mv.name; });
        return { when: (d ? weekday(d) + ' ' + usDate(d) : '') + (t ? ', ' + ampm(t) : ''), moves: ms };
      }).filter(function (p) { return p.moves.length; }).slice(0, 5);     // the 5 newest with moves (034-2, AK F4)
    m.names = names; m.past = past;
    muRedraw(null);
  }, function () {
    var m = state.mu;
    if (m && m.view === 'redit') { m.names = []; m.past = []; muRedraw(null); }
  });
}
function drawRoutineEdit(sc, add, m, locked) {
  add(sc, 'h3', '', 'Name');
  var nm = add(sc, 'input', 'box line');
  nm.id = 'murname'; nm.type = 'text'; nm.maxLength = USUAL_NAME_TYPED_MAX; nm.autocomplete = 'off';
  nm.placeholder = 'Name, like Upper body';          // a made-up example (round 3, picture 7)
  nm.value = m.name;
  if (!m.id) {
    add(sc, 'h3', '', 'Start from a past workout (optional)');
    if (m.past === null) add(sc, 'div', 'hint', 'Reading your workouts…').style.margin = '0 12px';
    else if (!m.past.length) add(sc, 'div', 'hint', 'No made-up workouts with moves on this phone yet.').style.margin = '0 12px';
    else m.past.forEach(function (p, j) {
      var b = add(sc, 'button', 'mupast' + (m.pastOn === j && stable(m.moves) === stable(p.moves) ? ' on' : ''));
      b.type = 'button'; b.setAttribute('data-j', String(j));
      add(b, 'b', '', p.when);
      var first = p.moves.slice(0, 3).map(function (x) { return x.name; }).join(', ');
      add(b, 'span', '', movesCount(p.moves.length) + ': ' + first + (p.moves.length > 3 ? '…' : ''));
    });
  }
  add(sc, 'h3', '', 'Moves, in order');
  var box = add(sc, 'div', 'wkmoves');
  box.id = 'murmoves';
  if (!m.moves.length) add(box, 'div', 'wknone', m.id ? 'No moves yet.' : 'No moves yet. Start from a past workout above, or add moves one at a time.');
  m.moves.forEach(function (mv, i) {
    var b = add(box, 'button', 'wkmove murmove' + (m.box && m.box.mode === 'move' && m.box.i === i ? ' on' : ''));
    b.type = 'button'; b.setAttribute('data-i', String(i));
    add(b, 'div', 'mn', mv.name);
    add(b, 'div', 'md', moveKind(mv.k).name);
  });
  var kinds = function (bx, on) {
    var kr = add(bx, 'div', 'wkkind');
    MOVE_KINDS.forEach(function (mk) {
      var c = add(kr, 'button', 'choice' + (on === mk.k ? ' on' : ''), mk.name);
      c.type = 'button'; c.setAttribute('data-k', mk.k); c.setAttribute('aria-pressed', on === mk.k ? 'true' : 'false');
    });
  };
  if (m.box && m.box.mode === 'move' && m.moves[m.box.i]) {
    var eb = add(sc, 'div', 'wkedit');
    eb.id = 'murbox';
    add(eb, 'div', 't', m.moves[m.box.i].name);
    kinds(eb, m.moves[m.box.i].k);
    var two = add(eb, 'div', 'wktwo');
    var out = add(two, 'button', 'wkout', 'Take this move out'); out.type = 'button'; out.id = 'murout';
    var dn = add(two, 'button', 'btn', 'Done'); dn.type = 'button'; dn.id = 'murdone';
  } else if (m.box && m.box.mode === 'add') {
    var ab = add(sc, 'div', 'wkedit');
    ab.id = 'murbox';
    add(ab, 'div', 't', 'New move');
    kinds(ab, m.box.k);                                                     // the kinds first (037, D305)
    var names = m.names || [];
    var kn = names.filter(function (x) { return m.box.k && x.k === m.box.k; }).length;     // that kind's only (037)
    if (kn) {
      var ch = add(ab, 'div', 'wkchips');
      ch.id = 'murchips';
      add(ch, 'span', 'l', 'Used before (tap one to fill it in):');
      var all = m.allNames || kn <= NAMES_FIRST, shown = 0;
      names.forEach(function (x, j) {
        if (x.k !== m.box.k) return;
        if (!all && shown >= NAMES_FIRST) return;
        shown++;
        var c = add(ch, 'button', 'wkchip' + (m.box.name && nameKey(m.box.name) === nameKey(x.name) ? ' on' : ''), x.name);
        c.type = 'button'; c.setAttribute('data-name', x.name); c.setAttribute('data-j', String(j));
      });
      if (!all) { var sa = add(ch, 'button', 'wkall', 'Show all ' + kn + ' names'); sa.type = 'button'; sa.id = 'murall'; }
    }
    if (!m.box.k) add(ab, 'div', 'hint', 'Pick the kind of move. Moves of that kind you’ve done before then show here, to tap.').style.margin = '0 0 6px';     // 037
    else {
      add(ab, 'label', 'wklbl', 'Move').setAttribute('for', 'murmname');
      var mi = add(ab, 'input', 'wkname');
      mi.id = 'murmname'; mi.type = 'text'; mi.autocomplete = 'off'; mi.maxLength = MOVE_NAME_MAX; mi.placeholder = 'Name, like Squats';     // a made-up example
      mi.value = m.box.name;
    }
    var tw = add(ab, 'div', 'wktwo');
    var cm = add(tw, 'button', 'btn quiet', 'Cancel'); cm.type = 'button'; cm.id = 'murcancelmove';
    var ok = add(tw, 'button', 'btn', 'Add this move'); ok.type = 'button'; ok.id = 'muraddok';
  } else if (m.moves.length < MOVES_MAX) {
    var am = add(sc, 'button', 'muadd', '+ Add a move');
    am.type = 'button'; am.id = 'muraddmove'; am.style.marginTop = '10px';
  } else add(sc, 'div', 'hint', 'A routine can hold up to ' + MOVES_MAX + ' moves.');
  add(sc, 'div', 'hint', 'When you start it from Workout, each move fills in the numbers from the last time you did it.');     // 035
  var sv = add(sc, 'button', 'save', m.id ? 'Save changes to ' + m.origName : 'Save routine');
  sv.type = 'button'; sv.id = 'mursave';
  if (locked) sv.disabled = true;
  var cn = add(sc, 'button', 'btn quiet wide', 'Cancel');
  cn.type = 'button'; cn.id = 'mucancel';
  if (m.id && !locked) {
    if (!m.ask) {
      var st = add(sc, 'button', 'mustop', 'Stop using ' + m.origName);
      st.type = 'button'; st.id = 'murstop';
      add(sc, 'div', 'hint', m.origName + ' comes off your routines. Your sheet keeps it, marked removed, and entries already saved keep their moves.');
    } else {
      var ask = add(sc, 'div', 'muask');
      ask.id = 'murask';
      add(ask, 'b', '', 'Stop using ' + m.origName + '?');
      ask.appendChild(document.createTextNode(' It comes off your routines. Entries already saved keep their moves.'));
      var bs = add(ask, 'div', 'muaskbtns');
      var y = add(bs, 'button', 'btn muyes', 'Yes, stop using it'); y.type = 'button'; y.id = 'muryes';
      var no = add(bs, 'button', 'btn quiet', 'No'); no.type = 'button'; no.id = 'murno';
    }
  }
}
function routineTap(t) {
  var m = state.mu;
  var note = function (text) { m.note = text; m.bad = true; muRedraw(null); window.scrollTo(0, 0); };
  if (t.classList.contains('mupast')) {
    var p = m.past && m.past[Number(t.getAttribute('data-j'))];
    if (!p) return;
    // Only while nothing would be lost (034-2, AK F2): no move half-typed, and the list empty or as the last one tapped left it.
    if (m.box && m.box.mode === 'add' && (cleanTyped(m.box.name) || m.box.k)) { note('Finish the move you are on first: tap Add this move, or Cancel.'); return; }
    var asTapped = m.pastOn !== null && m.past[m.pastOn] && stable(m.moves) === stable(m.past[m.pastOn].moves);
    if (m.moves.length && !asTapped) { note('Your list already has moves. To start from a past workout, take them out first, or tap Cancel and start again.'); return; }
    m.moves = clone(p.moves); m.pastOn = Number(t.getAttribute('data-j')); m.box = null; m.note = '';
    muRedraw(null);
    return;
  }
  if (t.classList.contains('murmove')) {
    if (m.box && m.box.mode === 'add' && (cleanTyped(m.box.name) || m.box.k)) { note('Finish the move you are on first: tap Add this move, or Cancel.'); return; }
    m.box = { mode: 'move', i: Number(t.getAttribute('data-i')) }; m.note = '';
    muRedraw(null);
    return;
  }
  if (t.closest('#murbox .wkkind') && t.getAttribute('data-k') && moveKind(t.getAttribute('data-k'))) {
    var k = t.getAttribute('data-k');
    if (m.box && m.box.mode === 'move' && m.moves[m.box.i]) m.moves[m.box.i].k = k;
    else if (m.box && m.box.mode === 'add') m.box.k = k;
    muRedraw(m.box && m.box.mode === 'add' ? '#murmname' : null);
    return;
  }
  if (t.id === 'murout') { if (m.box && m.box.mode === 'move') m.moves.splice(m.box.i, 1); m.box = null; muRedraw(null); return; }
  if (t.id === 'murdone' || t.id === 'murcancelmove') { m.box = null; m.note = ''; muRedraw(null); return; }
  if (t.id === 'muraddmove') {
    if (m.moves.length >= MOVES_MAX) { note('A routine can hold up to ' + MOVES_MAX + ' moves.'); return; }
    m.box = { mode: 'add', k: null, name: '' }; m.allNames = false; m.note = '';
    muRedraw(null);
    return;
  }
  if (t.id === 'murall') { m.allNames = true; muRedraw(null); return; }
  if (t.classList.contains('wkchip') && t.closest('#murchips') && m.box && m.box.mode === 'add') {
    var x = m.names && m.names[Number(t.getAttribute('data-j'))];
    if (x && moveKind(x.k)) { m.box.k = x.k; m.box.name = x.name; }
    muRedraw(null);
    return;
  }
  if (t.id === 'muraddok') {
    if (!m.box || m.box.mode !== 'add') return;
    var name = cleanTyped(m.box.name).slice(0, MOVE_NAME_MAX);
    if (!moveKind(m.box.k)) { note('Pick the kind of move first.'); return; }
    if (!name) { note('Give the move a name.'); return; }
    if (m.moves.length >= MOVES_MAX) { note('A routine can hold up to ' + MOVES_MAX + ' moves.'); return; }
    m.moves.push({ k: m.box.k, name: name });
    m.box = null; m.note = '';
    muRedraw(null);
    return;
  }
  if (t.id === 'mursave') { routineSave(); return; }
  if (t.id === 'murstop') { m.ask = true; m.note = ''; muRedraw(null); return; }
  if (t.id === 'murno') { m.ask = false; muRedraw(null); return; }
  if (t.id === 'muryes') { routineStop(); return; }
}
function routineSave() {
  var m = state.mu;
  if (!m || m.view !== 'redit' || muBusy) return;
  if (routinesLocked()) { muRedraw(null); return; }
  var name = cleanTyped(m.name), list = state.rt.value.list, err = '';
  if (m.box && m.box.mode === 'add' && (cleanTyped(m.box.name) || m.box.k)) err = 'The move you are on is not in the list yet: tap Add this move, or Cancel.';
  else if (!name) err = 'Give the routine a name.';
  else if (name.length > USUAL_NAME_TYPED_MAX) err = 'A name can be up to ' + USUAL_NAME_TYPED_MAX + ' characters.';
  else if (list.some(function (r) { return r.id !== m.id && nameKey(r.name) === name.toLowerCase(); })) err = 'You already have a routine called ' + name + '. Pick another name.';
  else if (['walk', 'made up as i go', 'make it up as i go'].indexOf(name.toLowerCase()) >= 0) err = '“' + name + '” can’t be used as a routine’s name, because Workout already offers it.';     // 034-2
  else if (!m.id && list.length >= ROUTINES_MAX) err = 'You can keep up to ' + ROUTINES_MAX + ' routines. Stop using one first.';     // 034-2 (AK F3)
  else if (!m.moves.length) err = 'Add at least one move.';
  else if (m.moves.length > MOVES_MAX) err = 'A routine can hold up to ' + MOVES_MAX + ' moves.';
  if (err) { m.note = err; m.bad = true; muRedraw(null); window.scrollTo(0, 0); return; }
  var moves = m.moves.map(function (x) { return { k: x.k, name: cleanTyped(x.name).slice(0, MOVE_NAME_MAX) }; });
  if (m.id && name === m.origName && stable(moves) === stable(m.origMoves)) {
    muList('Nothing was changed, so nothing was saved.'); render(); window.scrollTo(0, 0); return;
  }
  var stamp = DL.stampNow();
  writeRoutines(function (v) {
    if (m.id) {
      var i = -1;
      v.list.forEach(function (r, j) { if (r.id === m.id) i = j; });
      if (i < 0 || v.list[i].version !== m.base) return null;
      v.list[i] = { id: m.id, version: m.base + 1, name: name, moves: moves, savedAt: stamp };
    } else v.list.push({ id: newRoutineId(v), version: 1, name: name, moves: moves, savedAt: stamp });
    return v;
  }, function (wrote) {
    if (!wrote) { muList(OTHER_COPY_ROUTINES, true); render(); window.scrollTo(0, 0); return; }
    muList(m.id ? 'Saved. ' + name + ' is changed from now on.' : 'Saved. ' + name + ' is added to your routines.');
    render(); window.scrollTo(0, 0);
  });
}
function routineStop() {
  var m = state.mu;
  if (!m || m.view !== 'redit' || !m.id || muBusy) return;
  if (routinesLocked()) { muRedraw(null); return; }
  var stamp = DL.stampNow(), gone = m.origName;
  writeRoutines(function (v) {
    var i = -1;
    v.list.forEach(function (r, j) { if (r.id === m.id) i = j; });
    if (i < 0 || v.list[i].version !== m.base) return null;
    var r = v.list[i];
    v.list.splice(i, 1);
    v.removed = (Array.isArray(v.removed) ? v.removed : []).concat([{ id: r.id, version: r.version + 1, name: r.name, moves: r.moves, savedAt: stamp }]);
    return v;
  }, function (wrote) {
    if (!wrote) { muList(OTHER_COPY_ROUTINES, true); render(); window.scrollTo(0, 0); return; }
    muList('Done. ' + gone + ' is off your routines.');
    render(); window.scrollTo(0, 0);
  });
}
// One storage step for "routines", compared first with what this page last read (as writeUsuals).
function writeRoutines(make, done, fail) {
  if (muBusy) return;
  muBusy = true;
  var known = state.rt ? state.rt.known : null, got, wrote = null, refused = false;
  DL.db().then(function (d) {
    return new Promise(function (resolve, reject) {
      var t = d.transaction(['kv'], 'readwrite');
      var s = t.objectStore('kv');
      var q = s.get('routines');
      q.onsuccess = function () {
        got = q.result;
        if (stable(got) !== known) { refused = true; return; }
        var base = got === undefined ? { list: [], removed: [] } : clone(got);
        if (!Array.isArray(base.removed)) base.removed = [];
        wrote = make(base);
        if (!wrote) return;
        if (!routinesOk(wrote)) { wrote = null; throw new Error('not a readable value'); }
        s.put(wrote, 'routines');
      };
      t.oncomplete = function () { resolve(); };
      t.onerror = function () { reject(t.error || new Error('storage error')); };
      t.onabort = function () { reject(t.error || new Error('storage aborted')); };
    });
  }).then(function () {
    muBusy = false;
    if (refused) {
      var ok = got === undefined || routinesOk(got);
      state.rt = { read: true, ok: ok, value: got === undefined ? { list: [], removed: [] } : (ok ? clone(got) : null), known: stable(got) };
      done(null); return;
    }
    if (wrote) { state.rt = { read: true, ok: true, value: clone(wrote), known: stable(wrote) }; tellKept(); kick(); }
    done(wrote);
  }, function () {
    muBusy = false;
    if (fail) { fail(); return; }                                         // 037: the Workout screen says so itself
    if (state.mu) {
      state.mu.note = 'Not saved: this phone could not write to its own storage just now. Try again; if it keeps happening, tell Claude.';
      state.mu.bad = true;
      muRedraw(null);
      window.scrollTo(0, 0);
    }
  });
}
// Routines to the Usual ones tab (G034-6): each version once per kind of link, marked removed when no longer used.
var rtSeeding = false, rtSeedAgain = false;
function seedRoutines() {
  var link = state.link;
  if (!link || state.noStorage) return;
  if (rtSeeding) { rtSeedAgain = true; return; }
  rtSeeding = true;
  var which = link.test ? 'test' : 'real';
  var flagOf = function (r) { return 'routineSent-' + r.id + '-v' + r.version + '-' + which; };
  DL.get('kv', 'routines').then(function (v) {
    if (v === undefined || !routinesOk(v)) return null;
    var all = v.list.map(function (r) { return { r: r, st: 'current' }; })
      .concat((v.removed || []).map(function (r) { return { r: r, st: 'removed' }; }));
    if (!all.length) return null;
    return Promise.all(all.map(function (a) { return DL.get('kv', flagOf(a.r)); })).then(function (got) {
      var toSend = all.filter(function (a, i) { return !got[i]; });
      if (!toSend.length) return null;
      var stamp = DL.stampNow();
      return DL.run(['outbox', 'kv'], 'readwrite', function (s) {
        toSend.forEach(function (a) {
          var r = a.r;
          var fields = { 'Kind': 'Workout routine', 'Name': r.name, 'Contents': routineText(r), 'Saved at': typeof r.savedAt === 'string' && r.savedAt ? r.savedAt : stamp };
          var appR = { kind: 'Workout routine', name: r.name, moves: r.moves.map(function (m) { return { kind: moveKind(m.k).name, name: m.name }; }) };
          s.outbox.put({ key: r.id + ':' + r.version + ':' + which, seq: nextSeq(), status: 'waiting',
                         payload: { kind: 'usual', test: !!link.test, id: r.id, version: r.version, state: a.st, fields: fields,
                                    app: { page: PAGE_VERSION, routine: appR } } });
          s.kv.put(true, flagOf(r));
        });
      }).then(function () { return DL.sendWaiting(); });
    });
  }).then(function () { rtSeedDone(); }, function () { rtSeedDone(); });
}
function rtSeedDone() {
  rtSeeding = false;
  refreshStatus();
  if (rtSeedAgain) { rtSeedAgain = false; seedRoutines(); }
}

// ------------------------------------------------------------------ routines from the list (042; D335, D338, D339)
//
// His routines of the new kind: a name and exercises ticked from his list (sketch 2 of 2026-11-29). Kept on the phone under
// "xroutines" { list, removed }, each { id: "xroutine-" + 12 letters or digits, version, name, xs: [exercise IDs], savedAt };
// a routine holds no numbers (D335, G042-2). Each is its own choice under Workout, first (D338); its exercises are shown in
// the list's order, those no longer in use left out (G042-5). Every version is copied to the Usual ones tab as "Workout
// routine" (G042-8). The old routines (034, kv "routines") are kept and not shown (D334, G042-7).
var XROUTINE_ID = /^xroutine-[a-z0-9]{12}$/;
var XROUTINES_MAX = 100;
var XROUTINES_UNREAD = 'Your routines could not be read on this phone just now, so they can’t be shown or changed. Close the page and open it again; if this stays, tell Claude.';
var OTHER_COPY_XROUTINES = 'Your routines were changed in another open copy of the day log just now, so this shows the latest. ' +
                           'If a change of yours is missing, make it again. ' + CLOSE_OTHER;
function xroutineOk(r) {
  return isObj(r) && typeof r.id === 'string' && XROUTINE_ID.test(r.id) && isNum(r.version) && r.version === Math.floor(r.version) &&
         r.version >= 1 && r.version <= USUAL_VERSION_MAX && typeof r.name === 'string' && r.name.length >= 1 && r.name.length <= USUAL_NAME_TYPED_MAX + 20 &&
         Array.isArray(r.xs) && r.xs.length >= 1 && r.xs.length <= EXERCISES_MAX && r.xs.every(function (id) { return typeof id === 'string' && EXERCISE_ID.test(id); }) &&
         noneOr(r.savedAt, function (t) { return typeof t === 'string'; });
}
function xroutinesOk(v) {
  if (!(isObj(v) && Array.isArray(v.list) && v.list.length <= XROUTINES_MAX && v.list.every(xroutineOk) &&
        noneOr(v.removed, function (rm) { return Array.isArray(rm) && rm.length <= REMOVED_MAX && rm.every(xroutineOk); }))) return false;
  var ids = {};
  return v.list.every(function (r) { if (ids[r.id] || !cleanTyped(r.name)) return false; ids[r.id] = true; return true; });
}
function xrRead(v) {
  var ok = v === undefined || xroutinesOk(v);
  return { read: true, ok: ok, value: v === undefined ? { list: [], removed: [] } : (ok ? clone(v) : null), known: stable(v) };
}
function loadXRoutines() {
  return DL.get('kv', 'xroutines').then(function (v) { state.xr = xrRead(v); },
                                         function () { state.xr = { read: false, ok: false, value: null, known: null }; });
}
function catchUpXRoutines() {
  if (!state.xr || muBusy || state.noStorage) return Promise.resolve();
  return DL.get('kv', 'xroutines').then(function (v) {
    if (muBusy || !state.xr || stable(v) === state.xr.known) return;
    state.xr = xrRead(v);
    if (state.mu && state.mu.view === 'xredit') { muList(OTHER_COPY_XROUTINES, true); render(); window.scrollTo(0, 0); }
    else if (state.mu && state.mu.view === 'list') muRedraw(null);
    render();
  }, function () { /* read again next time */ });
}
function xroutinesLocked() {
  if (state.noStorage) return 'This phone’s storage could not be opened, so your routines can’t be changed just now. Close the page and open it again; if it keeps happening, tell Claude.';
  if (!state.xr) return 'Reading your routines…';
  if (!state.xr.read) return XROUTINES_UNREAD;
  if (!state.xr.ok) return 'The routines stored on this phone cannot be read, so they can’t be shown or changed here. Tell Claude.';
  return '';
}
function xrById(id) {
  if (!state.xr || !state.xr.ok || !state.xr.value) return null;
  return state.xr.value.list.filter(function (r) { return r.id === id; })[0] || null;
}
// A routine's exercises still in use, in the list's order (G042-1, G042-5).
function xrPlan(r) {
  var l = xList();
  if (!l || !r) return [];
  var want = {};
  r.xs.forEach(function (id) { want[id] = true; });
  return l.filter(function (x) { return want[x.id]; }).map(function (x) { return x.id; });
}
// The routines offered under Workout: not while an entry is being changed, and only with an exercise still in use.
function xrChoices() {
  if (fixOn('Intraday') || !state.xr || !state.xr.ok || !state.xr.value) return [];
  return state.xr.value.list.filter(function (r) { return xrPlan(r).length > 0; });
}
var xrChoiceSig = null;
function drawXrChoices() {
  var list = xrChoices();
  var sig = JSON.stringify(list.map(function (r) { return [r.id, r.name, xrPlan(r).length]; }));
  if (sig === xrChoiceSig) return;
  xrChoiceSig = sig;
  var c = el('c-Workout');
  Array.prototype.slice.call(c.querySelectorAll('.xrchoice')).forEach(function (b) { b.parentNode.removeChild(b); });
  var first = c.querySelector('.choice:not(.rtchoice)');
  list.forEach(function (r) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'choice xrchoice';
    b.setAttribute('data-xr', r.id); b.setAttribute('data-name', r.name); b.setAttribute('aria-pressed', 'false');
    var t = document.createElement('span'); t.className = 'cn'; t.textContent = r.name; b.appendChild(t);
    var n = xrPlan(r).length;
    var s2 = document.createElement('span'); s2.className = 'cc'; s2.textContent = 'routine, ' + n + (n === 1 ? ' exercise' : ' exercises') + ', Start and Done on each'; b.appendChild(s2);
    var k = document.createElement('span'); k.className = 'chk'; k.textContent = '✓'; b.appendChild(k);
    c.insertBefore(b, first);
  });
}
// A My Exercises workout: the whole list ("My Exercises"), or a routine's (under its name). A workout started from a routine
// keeps the routine's ID, its name then and its exercises then (xr, xname, xplan); it is one only while its kind is still that
// name, as the old routines' plan (035): its kind changed in Change this entry, it is no longer one.
function xrRun(r) { return !!r && typeof r.xr === 'string' && Array.isArray(r.xplan) && typeof r.xname === 'string' && r.xname === r.kind; }
function myEx(r) { return !!r && (r.kind === MY_EX || xrRun(r)); }
function xTidy(t) { return typeof t === 'string' && /^[0-9]+$/.test(t) ? String(Number(t)) : t; }
// The latest start or end of a workout's exercises (s, sa, e, ea, as on the screen and in the rows kept): a workout can't end
// before it (042-2, AS W2).
function xLast(xs) {
  var out = null;
  (Array.isArray(xs) ? xs : []).forEach(function (e) {
    if (!e || !hmOk(e.s) || !msOk(e.sa)) return;
    var ended = hmOk(e.e) && msOk(e.ea), at = ended ? e.ea : e.sa;
    if (!out || at > out.at) out = { at: at, time: ended ? e.e : e.s, ended: ended };
  });
  return out;
}
function xLastWords(xl, how) {
  return 'An exercise of this workout ' + (xl.ended ? 'ended' : 'started') + ' at ' + ampm(xl.time) + ', so the workout can’t end before that. ' + how;
}
// The rows of a workout: the whole list; or a routine's exercises, those touched in it and those added for today (G042-3).
function xShown(r, w, list) {
  if (!xrRun(r)) return list;
  var want = {};
  r.xplan.forEach(function (id) { want[id] = true; });
  (w && Array.isArray(w.xs) ? w.xs : []).forEach(function (e) { want[e.x] = true; });
  (w && Array.isArray(w.xadd) ? w.xadd : []).forEach(function (id) { want[id] = true; });
  return list.filter(function (x) { return want[x.id]; });
}
function xAddDraw(sc, add, list, shownList) {
  if (!xrRun(state.running)) return;
  var on = {};
  shownList.forEach(function (x) { on[x.id] = true; });
  var rest = list.filter(function (x) { return !on[x.id]; });
  if (!rest.length) return;
  if (!state.wk.xpick) {
    var b = add(sc, 'button', 'xwaddb', '+ Add an exercise from my list');
    b.type = 'button'; b.id = 'xwadd';
    return;
  }
  var box = add(sc, 'div', 'xwpickbox'); box.id = 'xwpickbox';
  add(box, 'b', '', 'Add which one, for today?');
  rest.forEach(function (x) {
    var p = add(box, 'button', 'xwpick', x.name);
    p.type = 'button'; p.setAttribute('data-x', x.id);
  });
  var c = add(box, 'button', 'btn quiet', 'Cancel'); c.type = 'button'; c.id = 'xwaddcancel';
}
// My usual ones: the part "Routines" in the list, and the routine screen (sketch 2).
function xrPartDraw(sc, add) {
  add(sc, 'h3', '', 'Routines');
  var xl = xroutinesLocked() || (exercisesLocked() ? 'Your routines can’t be shown or changed until your exercises can be read.' : '');
  if (xl) { var l = add(sc, 'div', state.xr && state.ex ? 'munote bad' : 'ucard none', xl); l.id = 'muxrlocked'; return; }
  if (!state.xr.value.list.length) add(sc, 'div', 'ucard none', 'No routines yet.');
  state.xr.value.list.forEach(function (r) {
    var card = add(sc, 'div', 'ucard');
    card.setAttribute('data-id', r.id);
    var t = add(card, 'div', '');
    add(t, 'div', 'un', r.name);
    var plan = xrPlan(r), names = plan.map(function (id) { var x = xById(id); return x ? x.name : ''; });
    add(t, 'div', 'uc', plan.length ? (plan.length === 1 ? '1 exercise: ' : plan.length + ' exercises: ') + names.join(', ')
                                    : 'None of its exercises is on your list any more. Change it to use it.');
    var c = add(card, 'button', 'btn muxrchg', 'Change');
    c.type = 'button'; c.setAttribute('data-id', r.id);
  });
  if (!exercisesLocked() && state.ex.value.list.length) {
    var a = add(sc, 'button', 'muadd', '+ New routine');
    a.type = 'button'; a.id = 'muadd-XRoutine';
  }
}
function openXRoutineEdit(id) {
  if (xroutinesLocked() || exercisesLocked()) return;
  var r = id ? xrById(id) : null;
  if (id && !r) return;
  var on = {};
  if (r) xrPlan(r).forEach(function (x) { on[x] = true; });
  state.mu = { view: 'xredit', from: state.mu ? state.mu.from : 'Workout', id: r ? r.id : null, base: r ? r.version : 0,
               origName: r ? r.name : '', orig: r ? clone(r) : null, name: r ? r.name : '', on: on, ask: false, note: '', bad: false, rev: muRev() };
  render();
  window.scrollTo(0, 0);
}
function drawXRoutineEdit(sc, add, m, locked) {
  add(sc, 'h3', '', 'Name');
  var nm = add(sc, 'input', 'box line');
  nm.id = 'muxrname'; nm.type = 'text'; nm.maxLength = USUAL_NAME_TYPED_MAX; nm.autocomplete = 'off';
  nm.placeholder = 'Name, like Upper body';          // the made-up example of the old routines (034), already in the page
  nm.value = m.name;
  add(sc, 'h3', '', 'Tick the exercises in it');
  var grp = null, glast = null, n = 0;
  (xList() || []).forEach(function (x) {
    if (grp === null || x.g !== glast) { grp = add(sc, 'div', 'xgrp'); glast = x.g; }
    var b = add(grp, 'button', 'xrtk' + (m.on[x.id] ? ' on' : ''));
    b.type = 'button'; b.setAttribute('data-x', x.id); b.setAttribute('role', 'checkbox'); b.setAttribute('aria-checked', m.on[x.id] ? 'true' : 'false');
    add(b, 'span', 'cb', m.on[x.id] ? '✓' : '');
    add(b, 'span', 'nm', x.name);
    if (m.on[x.id]) n++;
  });
  add(sc, 'div', 'xrcount', n + ' ticked').id = 'muxrcount';
  var sv = add(sc, 'button', 'save', m.id ? 'Save changes to ' + m.origName : 'Save routine');
  sv.type = 'button'; sv.id = 'muxrsave';
  if (locked) sv.disabled = true;
  var cn = add(sc, 'button', 'btn quiet wide', 'Cancel');
  cn.type = 'button'; cn.id = 'mucancel';
  if (m.id && !locked) {
    if (!m.ask) {
      var st = add(sc, 'button', 'mustop', 'Stop using ' + m.origName);
      st.type = 'button'; st.id = 'muxrstop';
      add(sc, 'div', 'hint', m.origName + ' comes off your routines. Your sheet keeps it, marked removed.').id = 'muxrgone';
    } else {
      var ask = add(sc, 'div', 'muask');
      ask.id = 'muxrask';
      add(ask, 'b', '', 'Stop using ' + m.origName + '?');
      ask.appendChild(document.createTextNode(' It comes off your routines. Your sheet keeps it, marked removed.'));
      var bs = add(ask, 'div', 'muaskbtns');
      var y = add(bs, 'button', 'btn muyes', 'Yes, stop using it'); y.type = 'button'; y.id = 'muxryes';
      var no = add(bs, 'button', 'btn quiet', 'No'); no.type = 'button'; no.id = 'muxrno';
    }
  }
}
function xroutineTap(t) {
  var m = state.mu;
  if (t.classList.contains('xrtk')) {
    var id = t.getAttribute('data-x');
    if (m.on[id]) delete m.on[id]; else m.on[id] = true;
    m.note = ''; muRedraw(null); return;
  }
  if (t.id === 'muxrsave') { xroutineSave(); return; }
  if (t.id === 'muxrstop') { m.ask = true; m.note = ''; muRedraw(null); return; }
  if (t.id === 'muxrno') { m.ask = false; muRedraw(null); return; }
  if (t.id === 'muxryes') { xroutineStop(); return; }
}
function newXRoutineId(v) {
  var used = {};
  v.list.concat(Array.isArray(v.removed) ? v.removed : []).forEach(function (r) { used[r.id] = true; });
  var id;
  do {
    var s = '';
    for (var i = 0; i < 12; i++) s += 'abcdefghijklmnopqrstuvwxyz0123456789'.charAt(Math.floor(Math.random() * 36));
    id = 'xroutine-' + s;
  } while (used[id]);
  return id;
}
function xroutineSave() {
  var m = state.mu;
  if (!m || m.view !== 'xredit' || muBusy) return;
  if (xroutinesLocked() || exercisesLocked()) { muRedraw(null); return; }
  var name = cleanTyped(m.name), list = state.xr.value.list, err = '';
  var xs = (xList() || []).filter(function (x) { return m.on[x.id]; }).map(function (x) { return x.id; });
  if (!name) err = 'Give the routine a name.';
  else if (name.length > USUAL_NAME_TYPED_MAX) err = 'A name can be up to ' + USUAL_NAME_TYPED_MAX + ' characters.';
  else if (list.some(function (r) { return r.id !== m.id && nameKey(r.name) === name.toLowerCase(); })) err = 'You already have a routine called ' + name + '. Pick another name.';
  else if (['walk', 'my exercises', 'made up as i go', 'make it up as i go'].indexOf(name.toLowerCase()) >= 0) err = '“' + name + '” can’t be used as a routine’s name, because Workout already offers it.';
  else if (!xs.length) err = 'Tick at least one exercise.';
  else if (!m.id && list.length >= XROUTINES_MAX) err = 'You can keep up to ' + XROUTINES_MAX + ' routines. Stop using one first.';
  if (err) { m.note = err; m.bad = true; muRedraw(null); window.scrollTo(0, 0); return; }
  var o = m.orig;
  if (m.id && o && name === o.name && JSON.stringify(xrPlan(o)) === JSON.stringify(xs)) {
    muList('Nothing was changed, so nothing was saved.'); render(); window.scrollTo(0, 0); return;
  }
  var stamp = DL.stampNow();
  writeXRoutines(function (v) {
    if (m.id) {
      var i = -1;
      v.list.forEach(function (r, j) { if (r.id === m.id) i = j; });
      if (i < 0 || v.list[i].version !== m.base) return null;
      v.list[i] = { id: m.id, version: m.base + 1, name: name, xs: xs, savedAt: stamp };
    } else v.list.push({ id: newXRoutineId(v), version: 1, name: name, xs: xs, savedAt: stamp });
    return v;
  }, function (wrote) {
    if (!wrote) { muList(OTHER_COPY_XROUTINES, true); render(); window.scrollTo(0, 0); return; }
    muList(m.id ? 'Saved. ' + name + ' is changed from now on.' : 'Saved. ' + name + ' is in your routines, and under Workout.');
    render(); window.scrollTo(0, 0);
  });
}
function xroutineStop() {
  var m = state.mu;
  if (!m || m.view !== 'xredit' || !m.id || muBusy) return;
  if (xroutinesLocked()) { muRedraw(null); return; }
  var stamp = DL.stampNow(), gone = m.origName;
  writeXRoutines(function (v) {
    var i = -1;
    v.list.forEach(function (r, j) { if (r.id === m.id) i = j; });
    if (i < 0 || v.list[i].version !== m.base) return null;
    var r = clone(v.list[i]);
    v.list.splice(i, 1);
    r.version = r.version + 1; r.savedAt = stamp;
    v.removed = v.removed.concat([r]);
    return v;
  }, function (wrote) {
    if (!wrote) { muList(OTHER_COPY_XROUTINES, true); render(); window.scrollTo(0, 0); return; }
    muList('Done. ' + gone + ' is off your routines.');
    render(); window.scrollTo(0, 0);
  });
}
// One storage step for "xroutines", compared first with what this page last read (as writeExercises).
function writeXRoutines(make, done) {
  if (muBusy) return;
  muBusy = true;
  var known = state.xr ? state.xr.known : null, got, wrote = null, refused = false;
  DL.db().then(function (d) {
    return new Promise(function (resolve, reject) {
      var t = d.transaction(['kv'], 'readwrite');
      var s = t.objectStore('kv');
      var q = s.get('xroutines');
      q.onsuccess = function () {
        got = q.result;
        if (stable(got) !== known) { refused = true; return; }
        var base = got === undefined ? { list: [], removed: [] } : clone(got);
        if (!Array.isArray(base.removed)) base.removed = [];
        wrote = make(base);
        if (!wrote) return;
        if (!xroutinesOk(wrote)) { wrote = null; throw new Error('not a readable value'); }
        s.put(wrote, 'xroutines');
      };
      t.oncomplete = function () { resolve(); };
      t.onerror = function () { reject(t.error || new Error('storage error')); };
      t.onabort = function () { reject(t.error || new Error('storage aborted')); };
    });
  }).then(function () {
    muBusy = false;
    if (refused) { state.xr = xrRead(got); done(null); return; }
    if (wrote) { state.xr = { read: true, ok: true, value: clone(wrote), known: stable(wrote) }; tellKept(); kick(); }
    done(wrote);
  }, function () {
    muBusy = false;
    if (state.mu) {
      state.mu.note = 'Not saved: this phone could not write to its own storage just now. Try again; if it keeps happening, tell Claude.';
      state.mu.bad = true;
      muRedraw(null);
      window.scrollTo(0, 0);
    }
  });
}
// Routines to the sheet's Usual ones tab (G042-8): each version once per kind of link, as the old routines (034), with the
// names of its exercises one per line.
var xrSeeding = false, xrSeedAgain = false;
function seedXRoutines() {
  var link = state.link;
  if (!link || state.noStorage) return;
  if (xrSeeding) { xrSeedAgain = true; return; }
  xrSeeding = true;
  var which = link.test ? 'test' : 'real';
  var flagOf = function (r) { return 'xroutineSent-' + r.id + '-v' + r.version + '-' + which; };
  Promise.all([DL.get('kv', 'xroutines'), DL.get('kv', 'exercises')]).then(function (a) {
    var v = a[0], ex = a[1];
    if (v === undefined || !xroutinesOk(v)) return null;
    if (ex === undefined || !exercisesOk(ex)) return null;                 // sent once the exercises' names can be read (042-2, AS N5)
    var names = {};
    ex.list.concat(ex.removed || []).forEach(function (x) { names[x.id] = x.name; });
    var all = v.list.map(function (r) { return { r: r, st: 'current' }; })
      .concat((v.removed || []).map(function (r) { return { r: r, st: 'removed' }; }));
    if (!all.length) return null;
    return Promise.all(all.map(function (q) { return DL.get('kv', flagOf(q.r)); })).then(function (got) {
      var toSend = all.filter(function (q, i) { return !got[i]; });
      if (!toSend.length) return null;
      var stamp = DL.stampNow();
      return DL.run(['outbox', 'kv'], 'readwrite', function (s) {
        toSend.forEach(function (q) {
          var r = q.r;
          var nm = r.xs.map(function (id) { return names[id] || id; });
          var fields = { 'Kind': 'Workout routine', 'Name': r.name, 'Contents': nm.join('\n'), 'Saved at': typeof r.savedAt === 'string' && r.savedAt ? r.savedAt : stamp };
          s.outbox.put({ key: r.id + ':' + r.version + ':' + which, seq: nextSeq(), status: 'waiting',
                         payload: { kind: 'usual', test: !!link.test, id: r.id, version: r.version, state: q.st, fields: fields,
                                    app: { page: PAGE_VERSION, routine: { kind: 'Workout routine', name: r.name,
                                                                          exercises: r.xs.map(function (id) { return { id: id, name: names[id] || '' }; }) } } } });
          s.kv.put(true, flagOf(r));
        });
      }).then(function () { return DL.sendWaiting(); });
    });
  }).then(function () { xrSeedDone(); }, function () { xrSeedDone(); });
}
function xrSeedDone() {
  xrSeeding = false;
  refreshStatus();
  if (xrSeedAgain) { xrSeedAgain = false; seedXRoutines(); }
}
// ------------------------------------------------------------------ the exercise list (040; R139, R146; D316, D317, D320, D322)
//
// His own list of exercises, each with the boxes it shows in a workout. Kept on the phone under "exercises"
// { list, removed } as the routines are, each exercise { id, version, name, g, sr, min, lb, lvl, each, bike, n, savedAt }:
// g is the group it is drawn in (0 for one added on the phone, drawn last), sr to bike say which boxes it has (Sets and
// Reps, Minutes, Lbs, Level, each side, on the bike), and n holds the numbers it starts with as text ({ sets, reps, min,
// lb, lvl }, empty when none). The list arrives by one scan of a picture (listFromAddress, listArrived) or one at a time
// in My usual ones. Every version is copied to the sheet's Exercises tab once per kind of link (seedExercises). Nothing
// else on the page uses the list yet (D322: the workout screen is a later step).
var EXERCISES_MAX = 200;
var EXERCISE_ID = /^exercise-[a-z0-9]{12}$/;
var EXERCISE_KEYS = ['sr', 'min', 'lb', 'lvl', 'each', 'bike'];
var EXERCISE_NUMS = ['sets', 'reps', 'min', 'lb', 'lvl'];
var EXERCISE_NUM_OK = /^[0-9:.]{0,8}$/;
var OTHER_COPY_EXERCISES = 'Your exercises were changed in another open copy of the day log just now, so this shows the latest. ' +
                           'If a change of yours is missing, make it again. ' + CLOSE_OTHER;
var EXERCISES_UNREAD = 'Your exercises could not be read on this phone just now, so they can’t be shown or changed. Close the page and open it again; if this stays, tell Claude.';
function exerciseOk(x) {
  return isObj(x) && typeof x.id === 'string' && EXERCISE_ID.test(x.id) && isNum(x.version) && x.version === Math.floor(x.version) &&
         x.version >= 1 && x.version <= USUAL_VERSION_MAX && typeof x.name === 'string' && x.name.length >= 1 && x.name.length <= USUAL_NAME_TYPED_MAX + 20 &&
         isNum(x.g) && x.g === Math.floor(x.g) && x.g >= 0 && x.g <= 99 &&
         EXERCISE_KEYS.every(function (k) { return typeof x[k] === 'boolean'; }) && (x.sr || x.min || x.lb || x.lvl) &&
         isObj(x.n) && EXERCISE_NUMS.every(function (k) { return typeof x.n[k] === 'string' && EXERCISE_NUM_OK.test(x.n[k]); }) &&
         noneOr(x.savedAt, function (t) { return typeof t === 'string'; });
}
function exercisesOk(v) {
  if (!(isObj(v) && Array.isArray(v.list) && v.list.length <= EXERCISES_MAX && v.list.every(exerciseOk) &&
        noneOr(v.removed, function (rm) { return Array.isArray(rm) && rm.length <= REMOVED_MAX && rm.every(exerciseOk); }))) return false;
  var ids = {};                                                     // one ID once, a name with something in it
  return v.list.every(function (x) { if (ids[x.id] || !cleanTyped(x.name)) return false; ids[x.id] = true; return true; });
}
// "Sets · Reps · each side": the boxes an exercise shows, as its row in My usual ones reads (sketch 1).
function exerciseBoxes(x) {
  var p = [];
  if (x.sr) { p.push('Sets'); p.push('Reps'); }
  if (x.min) p.push('Minutes');
  if (x.lb) p.push('Lbs');
  if (x.lvl) p.push('Level');
  if (x.each) p.push('each side');
  if (x.bike) p.push('on the bike');
  return p.join(' · ');
}
// "[Sets] × [Reps]  each side": how its row will read in a workout (sketch 5).
function exerciseReads(x) {
  var p = [];
  if (x.sr) p.push('[Sets] × [Reps]');
  if (x.min) p.push('[Minutes]');
  if (x.lb) p.push('[Lbs]');
  if (x.lvl) p.push('[Level]');
  if (!p.length) return '';
  if (x.each) p.push('each side');
  if (x.bike) p.push('☐ on the bike');
  return p.join(' \u00a0 ');
}
// One exercise as the Exercises tab holds it, laid out like his spreadsheet (R146, sketch 7): a box it has holds the
// number it starts with (0, or 0:00 for Minutes, when there is none yet), a box it does not have reads N/A, and Each
// side and Bike read Yes or N/A.
function exerciseFields(x, stamp) {
  var num = function (on, v, none) { return on ? (v || none) : 'N/A'; };
  return { 'Exercise': x.name, 'Sets': num(x.sr, x.n.sets, '0'), 'Reps': num(x.sr, x.n.reps, '0'), 'Minutes': num(x.min, x.n.min, '0:00'),
           'Each side': x.each ? 'Yes' : 'N/A', 'Lbs': num(x.lb, x.n.lb, '0'), 'Bike': x.bike ? 'Yes' : 'N/A', 'Level': num(x.lvl, x.n.lvl, '0'),
           'Saved at': typeof x.savedAt === 'string' && x.savedAt ? x.savedAt : stamp };
}
function exRead(v) {
  var ok = v === undefined || exercisesOk(v);
  return { read: true, ok: ok, value: v === undefined ? { list: [], removed: [] } : (ok ? clone(v) : null), known: stable(v) };
}
function loadExercises() {
  return DL.get('kv', 'exercises').then(function (v) { state.ex = exRead(v); },
                                        function () { state.ex = { read: false, ok: false, value: null, known: null }; });
}
// Another open copy may have changed the exercises: read again; an open list is drawn again, and an exercise being
// changed goes back to the list, saying so (as the routines do).
function catchUpExercises() {
  if (!state.ex || muBusy || state.noStorage) return Promise.resolve();
  return DL.get('kv', 'exercises').then(function (v) {
    if (muBusy || !state.ex || stable(v) === state.ex.known) return;
    state.ex = exRead(v);
    if (state.mu && state.mu.view === 'xedit') { muList(OTHER_COPY_EXERCISES, true); render(); window.scrollTo(0, 0); }
    else if (state.mu && (state.mu.view === 'list' || state.mu.view === 'xredit')) muRedraw(null);     // 042: xredit
    drawListAsk();
    render();                                                                  // the routines under Workout (042)
    if (state.wk && state.running && myEx(state.running)) wkRedraw(state.wk.note, state.wk.bad);     // 041
  }, function () { /* read again next time */ });
}
function exercisesLocked() {
  if (state.noStorage) return 'This phone’s storage could not be opened, so your exercises can’t be changed just now. Close the page and open it again; if it keeps happening, tell Claude.';
  if (!state.ex) return 'Reading your exercises…';
  if (!state.ex.read) return EXERCISES_UNREAD;
  if (!state.ex.ok) return 'The exercises stored on this phone cannot be read, so they can’t be shown or changed here. Tell Claude.';
  return '';
}
function newExerciseId(v) {
  var used = {};
  v.list.concat(Array.isArray(v.removed) ? v.removed : []).forEach(function (x) { used[x.id] = true; });
  var id;
  do {
    var s = '';
    for (var i = 0; i < 12; i++) s += 'abcdefghijklmnopqrstuvwxyz0123456789'.charAt(Math.floor(Math.random() * 36));
    id = 'exercise-' + s;
  } while (used[id]);
  return id;
}
function openExerciseEdit(id) {
  if (exercisesLocked()) return;
  var x = id ? state.ex.value.list.filter(function (y) { return y.id === id; })[0] : null;
  if (id && !x) return;
  state.mu = { view: 'xedit', from: state.mu ? state.mu.from : 'Workout', id: x ? x.id : null, base: x ? x.version : 0,
               origName: x ? x.name : '', orig: x ? clone(x) : null, name: x ? x.name : '',
               sr: x ? x.sr : false, min: x ? x.min : false, lb: x ? x.lb : false, lvl: x ? x.lvl : false,
               each: x ? x.each : false, bike: x ? x.bike : false, ask: false, note: '', bad: false, rev: muRev() };
  render();
  window.scrollTo(0, 0);
}
// Change an exercise, or a new one (sketch 5): its name, a tick for each box it shows in a workout, and how its row reads.
function drawExerciseEdit(sc, add, m, locked) {
  add(sc, 'h3', '', 'Name');
  var nm = add(sc, 'input', 'box line');
  nm.id = 'muxname'; nm.type = 'text'; nm.maxLength = USUAL_NAME_TYPED_MAX; nm.autocomplete = 'off';
  nm.placeholder = 'Name, like Wall sits';          // a made-up example
  nm.value = m.name;
  var tick = function (box, key, label, sub) {
    var b = add(box, 'button', 'xtick' + (m[key] ? ' on' : ''));
    b.type = 'button'; b.setAttribute('data-box', key); b.setAttribute('role', 'checkbox'); b.setAttribute('aria-checked', m[key] ? 'true' : 'false');
    add(b, 'span', 'cb', m[key] ? '✓' : '');
    var t = add(b, 'span', 'tx');
    add(t, 'span', 'nm', label);
    if (sub) add(t, 'span', 'bx', sub);
  };
  add(sc, 'h3', '', 'Boxes it shows in a workout');
  var g1 = add(sc, 'div', 'xgrp'); g1.id = 'muxboxes';
  tick(g1, 'sr', 'Sets and Reps');
  tick(g1, 'min', 'Minutes', 'typed as minutes and seconds, like 1:30');
  tick(g1, 'lb', 'Lbs');
  tick(g1, 'lvl', 'Level');
  add(sc, 'h3', '', 'Also');
  var g2 = add(sc, 'div', 'xgrp'); g2.id = 'muxalso';
  tick(g2, 'each', 'Each side');
  tick(g2, 'bike', 'Can be done on the bike', 'adds an “on the bike” tick to its row');
  var rd = add(sc, 'div', 'mureads');
  add(rd, 'b', '', 'In a workout: ');
  add(rd, 'span', '', '').id = 'muxreads';
  muxReads();
  var sv = add(sc, 'button', 'save', m.id ? 'Save changes to ' + m.origName : 'Save new exercise');
  sv.type = 'button'; sv.id = 'muxsave';
  if (locked) sv.disabled = true;
  var cn = add(sc, 'button', 'btn quiet wide', 'Cancel');
  cn.type = 'button'; cn.id = 'mucancel';
  if (m.id && !locked) {
    if (!m.ask) {
      var st = add(sc, 'button', 'mustop', 'Stop using ' + m.origName);
      st.type = 'button'; st.id = 'muxstop';
      add(sc, 'div', 'hint', m.origName + ' comes off your exercise list. Your sheet keeps it, marked removed.').id = 'muxgone';     // 040-3: the id lets a long name wrap
    } else {
      var ask = add(sc, 'div', 'muask');
      ask.id = 'muxask';
      add(ask, 'b', '', 'Stop using ' + m.origName + '?');
      ask.appendChild(document.createTextNode(' It comes off your exercise list. Your sheet keeps it, marked removed.'));
      var bs = add(ask, 'div', 'muaskbtns');
      var y = add(bs, 'button', 'btn muyes', 'Yes, stop using it'); y.type = 'button'; y.id = 'muxyes';
      var no = add(bs, 'button', 'btn quiet', 'No'); no.type = 'button'; no.id = 'muxno';
    }
  }
}
function muxReads() {
  var m = state.mu, r = el('muxreads');
  if (!m || m.view !== 'xedit' || !r) return;
  r.textContent = (cleanTyped(m.name) || '(no name yet)') + ' \u00a0 ' + (exerciseReads(m) || '(tick at least one box above)');
}
function exerciseTap(t) {
  var m = state.mu, key = t.getAttribute('data-box');
  if (t.classList.contains('xtick') && EXERCISE_KEYS.indexOf(key) >= 0) { m[key] = !m[key]; m.note = ''; muRedraw(null); return; }
  if (t.id === 'muxsave') { exerciseSave(); return; }
  if (t.id === 'muxstop') { m.ask = true; m.note = ''; muRedraw(null); return; }
  if (t.id === 'muxno') { m.ask = false; muRedraw(null); return; }
  if (t.id === 'muxyes') { exerciseStop(); return; }
}
// Checks what was typed and ticked, then writes the next version (or a new exercise, at the end of the list).
function exerciseSave() {
  var m = state.mu;
  if (!m || m.view !== 'xedit' || muBusy) return;
  if (exercisesLocked()) { muRedraw(null); return; }
  var name = cleanTyped(m.name), list = state.ex.value.list, err = '';
  if (!name) err = 'Give the exercise a name.';
  else if (name.length > USUAL_NAME_TYPED_MAX) err = 'A name can be up to ' + USUAL_NAME_TYPED_MAX + ' characters.';
  else if (list.some(function (x) { return x.id !== m.id && nameKey(x.name) === name.toLowerCase(); })) err = 'You already have an exercise called ' + name + '. Pick another name.';
  else if (!(m.sr || m.min || m.lb || m.lvl)) err = 'Tick at least one box it shows in a workout: Sets and Reps, Minutes, Lbs or Level.';
  else if (!m.id && list.length >= EXERCISES_MAX) err = 'You can keep up to ' + EXERCISES_MAX + ' exercises. Stop using one first.';
  if (err) { m.note = err; m.bad = true; muRedraw(null); window.scrollTo(0, 0); return; }
  var o = m.orig;
  if (m.id && o && name === o.name && EXERCISE_KEYS.every(function (k) { return m[k] === o[k]; })) {
    muList('Nothing was changed, so nothing was saved.'); render(); window.scrollTo(0, 0); return;
  }
  var stamp = DL.stampNow();
  // A box that stays ticked keeps the number it starts with; a box ticked now starts with none.
  var made = function (id, version, g, n) {
    return { id: id, version: version, name: name, g: g, sr: m.sr, min: m.min, lb: m.lb, lvl: m.lvl, each: m.each, bike: m.bike,
             n: { sets: m.sr ? n.sets : '', reps: m.sr ? n.reps : '', min: m.min ? n.min : '', lb: m.lb ? n.lb : '', lvl: m.lvl ? n.lvl : '' },
             savedAt: stamp };
  };
  writeExercises(function (v) {
    if (m.id) {
      var i = -1;
      v.list.forEach(function (x, j) { if (x.id === m.id) i = j; });
      if (i < 0 || v.list[i].version !== m.base) return null;
      v.list[i] = made(m.id, m.base + 1, v.list[i].g, v.list[i].n);
    } else v.list.push(made(newExerciseId(v), 1, 0, { sets: '', reps: '', min: '', lb: '', lvl: '' }));
    return v;
  }, function (wrote) {
    if (!wrote) { muList(OTHER_COPY_EXERCISES, true); render(); window.scrollTo(0, 0); return; }
    muList(m.id ? 'Saved. ' + name + ' is changed from now on.' : 'Saved. ' + name + ' is added to your exercises.');
    render(); window.scrollTo(0, 0);
  });
}
function exerciseStop() {
  var m = state.mu;
  if (!m || m.view !== 'xedit' || !m.id || muBusy) return;
  if (exercisesLocked()) { muRedraw(null); return; }
  var stamp = DL.stampNow(), gone = m.origName;
  writeExercises(function (v) {
    var i = -1;
    v.list.forEach(function (x, j) { if (x.id === m.id) i = j; });
    if (i < 0 || v.list[i].version !== m.base) return null;
    var x = clone(v.list[i]);
    v.list.splice(i, 1);
    x.version = x.version + 1; x.savedAt = stamp;
    v.removed = v.removed.concat([x]);
    return v;
  }, function (wrote) {
    if (!wrote) { muList(OTHER_COPY_EXERCISES, true); render(); window.scrollTo(0, 0); return; }
    muList('Done. ' + gone + ' is off your exercise list.');
    render(); window.scrollTo(0, 0);
  });
}
// One storage step for "exercises", compared first with what this page last read (as writeRoutines).
function writeExercises(make, done, fail) {
  if (muBusy) return;
  muBusy = true;
  var known = state.ex ? state.ex.known : null, got, wrote = null, refused = false;
  DL.db().then(function (d) {
    return new Promise(function (resolve, reject) {
      var t = d.transaction(['kv'], 'readwrite');
      var s = t.objectStore('kv');
      var q = s.get('exercises');
      q.onsuccess = function () {
        got = q.result;
        if (stable(got) !== known) { refused = true; return; }
        var base = got === undefined ? { list: [], removed: [] } : clone(got);
        if (!Array.isArray(base.removed)) base.removed = [];
        wrote = make(base);
        if (!wrote) return;
        if (!exercisesOk(wrote)) { wrote = null; throw new Error('not a readable value'); }
        s.put(wrote, 'exercises');
      };
      t.oncomplete = function () { resolve(); };
      t.onerror = function () { reject(t.error || new Error('storage error')); };
      t.onabort = function () { reject(t.error || new Error('storage aborted')); };
    });
  }).then(function () {
    muBusy = false;
    if (refused) { state.ex = exRead(got); drawListAsk(); done(null); return; }     // the box that asks follows the list (041, Q64 6)
    if (wrote) { state.ex = { read: true, ok: true, value: clone(wrote), known: stable(wrote) }; tellKept(); kick(); drawListAsk(); }     // an open ask box follows the list
    done(wrote);
  }, function () {
    muBusy = false;
    if (fail) { fail(); return; }
    if (state.mu) {
      state.mu.note = 'Not saved: this phone could not write to its own storage just now. Try again; if it keeps happening, tell Claude.';
      state.mu.bad = true;
      muRedraw(null);
      window.scrollTo(0, 0);
    }
  });
}
// Exercises to the sheet's Exercises tab (R146): each version once per kind of link, marked removed when no longer
// used, in the list's order. The app copy also holds the group and the place in the list.
var exSeeding = false, exSeedAgain = false;
function seedExercises() {
  var link = state.link;
  if (!link || state.noStorage) return;
  if (exSeeding) { exSeedAgain = true; return; }
  exSeeding = true;
  var which = link.test ? 'test' : 'real';
  var flagOf = function (x) { return 'exerciseSent-' + x.id + '-v' + x.version + '-' + which; };
  DL.get('kv', 'exercises').then(function (v) {
    if (v === undefined || !exercisesOk(v)) return null;
    var all = v.list.map(function (x, i) { return { x: x, st: 'current', at: i + 1 }; })
      .concat((v.removed || []).map(function (x) { return { x: x, st: 'removed', at: null }; }));
    if (!all.length) return null;
    return Promise.all(all.map(function (a) { return DL.get('kv', flagOf(a.x)); })).then(function (got) {
      var toSend = all.filter(function (a, i) { return !got[i]; });
      if (!toSend.length) return null;
      var stamp = DL.stampNow(), seq0 = nextSeq();     // one number for the first row and the next ones in turn, so they are sent in the list's order
      return DL.run(['outbox', 'kv'], 'readwrite', function (s) {
        toSend.forEach(function (a, i) {
          var x = a.x;
          var appX = { name: x.name, group: x.g, place: a.at, setsAndReps: x.sr, minutes: x.min, lbs: x.lb, level: x.lvl, eachSide: x.each,
                       onTheBike: x.bike, startsWith: x.n };
          s.outbox.put({ key: x.id + ':' + x.version + ':' + which, seq: seq0 + i, status: 'waiting',
                         payload: { kind: 'exercise', test: !!link.test, id: x.id, version: x.version, state: a.st, fields: exerciseFields(x, stamp),
                                    app: { page: PAGE_VERSION, exercise: appX } } });
          s.kv.put(true, flagOf(x));
        });
      }).then(function () { return DL.sendWaiting(); });
    });
  }).then(function () { exSeedDone(); }, function () { exSeedDone(); });
}
function exSeedDone() {
  exSeeding = false;
  refreshStatus();
  if (exSeedAgain) { exSeedAgain = false; seedExercises(); }
}
// The exercise list a scanned picture carries (D320): { v: 1, s: eight letters or digits, x: [[group, name, boxes,
// numbers...], ...] }. boxes is a sum: 1 Sets and Reps, 2 Minutes, 4 Lbs, 8 Level, 16 each side, 32 on the bike; the
// numbers it starts with follow as text, in that order, for the boxes it has (two for Sets and Reps). Each exercise's ID
// is made from s and its place in the picture, so the same picture gives the same IDs on any phone and the sheet takes
// each exercise once. Anything not exactly of this shape is turned away whole.
function listFromAddress(text) {
  try {
    var o = JSON.parse(base64urlDecode(text));
    if (!isObj(o) || o.v !== 1 || typeof o.s !== 'string' || !/^[a-z0-9]{8}$/.test(o.s) || !Array.isArray(o.x) || !o.x.length || o.x.length > EXERCISES_MAX) return { badList: true };
    var items = [], names = {};
    for (var i = 0; i < o.x.length; i++) {
      var a = o.x[i];
      if (!Array.isArray(a) || a.length < 4 || a.length > 8) return { badList: true };
      var g = a[0], name = typeof a[1] === 'string' ? cleanTyped(a[1]) : '', b = a[2];
      if (!(isNum(g) && g === Math.floor(g) && g >= 1 && g <= 99)) return { badList: true };     // 0 is for one added on the phone
      if (!name || name !== a[1] || name.length > USUAL_NAME_TYPED_MAX || /[\u0000-\u001f\u007f-\u009f]/.test(name)) return { badList: true };
      if (!(isNum(b) && b === Math.floor(b) && b >= 1 && b <= 63 && (b & 15))) return { badList: true };
      var nums = a.slice(3), want = (b & 1 ? 2 : 0) + (b & 2 ? 1 : 0) + (b & 4 ? 1 : 0) + (b & 8 ? 1 : 0);
      if (nums.length !== want || !nums.every(function (v) { return typeof v === 'string' && EXERCISE_NUM_OK.test(v); })) return { badList: true };
      if (names['~' + name.toLowerCase()]) return { badList: true };     // "~" first, so no name meets a word every table has
      names['~' + name.toLowerCase()] = true;
      var n = { sets: '', reps: '', min: '', lb: '', lvl: '' }, k = 0;
      if (b & 1) { n.sets = nums[k++]; n.reps = nums[k++]; }
      if (b & 2) n.min = nums[k++];
      if (b & 4) n.lb = nums[k++];
      if (b & 8) n.lvl = nums[k++];
      var place = String(i + 1);
      while (place.length < 4) place = '0' + place;
      items.push({ id: 'exercise-' + o.s + place, version: 1, name: name, g: g, sr: !!(b & 1), min: !!(b & 2), lb: !!(b & 4), lvl: !!(b & 8),
                   each: !!(b & 16), bike: !!(b & 32), n: n });
    }
    return { list: items };
  } catch (e) {
    return { badList: true };
  }
}
// Those of a scanned list he does not have yet: not by ID (in use or no longer used) and not by name among those in use.
function listNew(items) {
  if (!state.ex || !state.ex.ok || !state.ex.value) return null;
  var ids = {}, names = {};
  state.ex.value.list.forEach(function (x) { ids[x.id] = true; names['~' + nameKey(x.name)] = true; });
  (state.ex.value.removed || []).forEach(function (x) { ids[x.id] = true; });
  return items.filter(function (x) { return !ids[x.id] && !names['~' + nameKey(x.name)]; });
}
// A picture's new exercises go in all together or not at all: with too little room left, it is turned away, saying so.
function listRoom() { return EXERCISES_MAX - state.ex.value.list.length; }
function listNoRoom(n, room) {
  return 'That picture has ' + (n === 1 ? '1 new exercise' : n + ' new exercises') + ', and your list has room for ' + (room <= 0 ? 'no' : room) + ' more (it holds up to ' +
         EXERCISES_MAX + '). Stop using some first. Nothing was added.';
}
// The box that asks. It is made by the page, after the red line, so index.html is the same file as before 040.
function listBox() {
  var box = el('listask');
  if (box) return box;
  var err = el('error');
  if (!err || !err.parentNode) return null;
  box = document.createElement('div');
  box.id = 'listask'; box.className = 'fixaway ask'; box.hidden = true;
  err.parentNode.insertBefore(box, err.nextSibling);
  return box;
}
// A scanned list (sketch 6): nothing is added until he taps "Add them"; scanning the same picture again adds nothing.
function listArrived(items) {
  return loadExercises().then(function () {
    var locked = exercisesLocked();
    if (locked) { showError(locked + ' Nothing was added.'); return; }
    var fresh = listNew(items);
    if (fresh.length > listRoom()) { state.listAsk = null; drawListAsk(); showError(listNoRoom(fresh.length, listRoom())); return; }
    if (!fresh.length) {
      state.listAsk = null;
      drawListAsk();
      state.linkNote = (items.length === 1 ? 'That exercise is' : 'Those ' + items.length + ' exercises are') + ' already in your list. Nothing was added.';
      refreshStatus();
      clearNoteLater();
      return;
    }
    state.listAsk = { items: items };
    drawListAsk();
    window.scrollTo(0, 0);
  });
}
function drawListAsk() {
  var box = listBox(), a = state.listAsk;
  if (!box) return;
  box.textContent = '';
  var fresh = a ? listNew(a.items) : null;
  if (!fresh || !fresh.length) { state.listAsk = null; box.hidden = true; return; }
  if (fresh.length > listRoom()) { state.listAsk = null; box.hidden = true; showError(listNoRoom(fresh.length, listRoom())); return; }     // the list filled up meanwhile
  var mk = function (tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; box.appendChild(e); return e; };
  mk('b', '', 'Add ' + (fresh.length === 1 ? '1 exercise' : fresh.length + ' exercises') + ' to your list?');
  mk('div', 'asknames', fresh.map(function (x) { return x.name; }).join(', ')).id = 'listnames';
  var had = a.items.length - fresh.length;
  if (had) mk('div', 'askmore', had + (had === 1 ? ' more is' : ' more are') + ' already in your list and ' + (had === 1 ? 'stays as it is.' : 'stay as they are.'));
  var bs = mk('div', 'askbtns');
  var y = document.createElement('button'); y.type = 'button'; y.className = 'go'; y.id = 'listadd'; y.textContent = fresh.length === 1 ? 'Add it' : 'Add them';
  var no = document.createElement('button'); no.type = 'button'; no.className = 'btn quiet'; no.id = 'listno'; no.textContent = 'No';
  bs.appendChild(y); bs.appendChild(no);
  box.hidden = false;
}
function listAdd() {
  var a = state.listAsk;
  if (!a || muBusy) return;
  var locked = exercisesLocked();
  if (locked) { showError(locked + ' Nothing was added.'); return; }
  var added = 0, full = null, stamp = DL.stampNow();
  writeExercises(function (v) {
    var ids = {}, names = {};
    v.list.forEach(function (x) { ids[x.id] = true; names['~' + nameKey(x.name)] = true; });
    v.removed.forEach(function (x) { ids[x.id] = true; });
    var add = a.items.filter(function (x) { return !ids[x.id] && !names['~' + nameKey(x.name)]; });
    added = 0; full = null;
    if (add.length > EXERCISES_MAX - v.list.length) { full = listNoRoom(add.length, EXERCISES_MAX - v.list.length); return null; }     // all or none
    add.forEach(function (x) {
      var y = clone(x);
      y.savedAt = stamp;
      v.list.push(y); added++;
    });
    return added ? v : null;
  }, function (wrote) {
    if (!wrote && full) { state.listAsk = null; drawListAsk(); showError(full); return; }
    if (!wrote) { var nf = listNew(a.items); if (nf === null || nf.length) { drawListAsk(); return; } }     // another copy changed the list first: asked again with what is still new, or told it is full (041, Q64 6)
    state.listAsk = null;
    drawListAsk();
    state.linkNote = wrote ? (added === 1 ? '1 exercise added. It is' : added + ' exercises added. They are') + ' in My usual ones, under Exercises.'
                           : 'Those exercises are already in your list. Nothing was added.';
    if (state.mu && state.mu.view === 'list') muRedraw(null);
    refreshStatus();
    clearNoteLater();
  }, function () {
    showError('The exercises could not be added: this phone could not write to its own storage just now. Try again; if it keeps happening, tell Claude.');
  });
}
function wireListAsk() {
  var box = listBox();
  if (!box) return;
  box.addEventListener('click', function (e) {
    var t = e.target && e.target.closest ? e.target.closest('button') : null;
    if (!t || !state.listAsk) return;
    if (t.id === 'listno') { state.listAsk = null; drawListAsk(); return; }
    if (t.id === 'listadd') listAdd();
  });
}

// ------------------------------------------------------------------ sending

// Send the usual ones to the Usual ones tab once per kind of link (real or
// test), each at its version with a fixed Usual ID, so a second phone or a
// repeat is answered "already had", and a newer version marks the older one
// replaced in the sheet (009, D83). Pages up to 007-3 kept one mark,
// "usualsSent-real" (or -test), for version 1 of both. From 012 the ones sent
// are those in use, read from storage first; their IDs and versions are the
// same as before, so nothing already sent goes again. On 013 a phone with none
// stored sends none.
var seeding = false, seedAgain = false;
function seedUsuals() {
  var link = state.link;
  if (!link || !state.usualsFrom) return;
  if (seeding) { seedAgain = true; return; }          // a change made meanwhile is sent right after (025)
  var which = link.test ? 'test' : 'real';
  var oldFlag = 'usualsSent-' + which;
  var all = [];
  USUAL_KINDS.forEach(function (kind) { USUALS[kind].forEach(function (u) { all.push({ kind: kind, u: u, st: 'current' }); }); });
  // Usual ones no longer used go as a version marked removed (025, D174).
  var rem = state.usualsStored && Array.isArray(state.usualsStored.removed) ? state.usualsStored.removed : [];
  rem.forEach(function (r) { all.push({ kind: r.kind, u: r, st: 'removed' }); });
  var flagOf = function (u) { return 'usualSent-' + u.id + '-v' + u.version + '-' + which; };
  seeding = true;
  Promise.all([DL.get('kv', oldFlag)].concat(all.map(function (a) { return DL.get('kv', flagOf(a.u)); }))).then(function (got) {
    var oldDone = !!got[0];
    // The one old flag counts only for version 1 of the first two usual ones (025).
    var oldOnes = function (a) { return oldDone && a.u.version === 1 && typeof a.u.savedAt !== 'string'; };
    var toSend = all.filter(function (a, i) { return !got[i + 1] && !oldOnes(a); });
    var toMark = all.filter(function (a, i) { return !got[i + 1] && oldOnes(a); });
    if (!toSend.length && !toMark.length) return null;
    var stamp = DL.stampNow();
    return DL.run(['outbox', 'kv'], 'readwrite', function (s) {
      toSend.forEach(function (a) {
        var u = a.u;
        var fields = { 'Kind': a.kind, 'Name': u.name, 'Contents': u.contents,
                       'Saved at': typeof u.savedAt === 'string' && u.savedAt ? u.savedAt : stamp };
        var appU = { kind: a.kind, name: u.name, contents: u.contents };
        if (itemsOk(u.items)) appU.items = u.items;          // the rows, for the sheet's copy for the app (025)
        s.outbox.put({ key: u.id + ':' + u.version + ':' + which, seq: nextSeq(), status: 'waiting',
                       payload: { kind: 'usual', test: !!link.test, id: u.id, version: u.version, state: a.st, fields: fields,
                                  app: { page: PAGE_VERSION, usual: appU } } });
        s.kv.put(true, flagOf(u));
      });
      toMark.forEach(function (a) { s.kv.put(true, flagOf(a.u)); });
    }).then(function () { return toSend.length ? DL.sendWaiting() : null; });
  }).then(function () { seedDone(); }, function () { seedDone(); });
}
function seedDone() {
  seeding = false;
  refreshStatus();
  if (seedAgain) { seedAgain = false; seedUsuals(); }
}

var kickTimer = null;
function kick() {
  refreshStatus();
  refreshDone();
  seedUsuals();
  seedRoutines();                    // 034
  seedExercises();                   // 040
  seedXRoutines();                   // 042
  // Chrome's background send covers the page being closed before its own send
  // finished; the worker waits 20 seconds first, so it finds nothing left to
  // send when the page's send got through. It is asked for only when something
  // is waiting; while it runs it can hold up a new page version (Q31).
  DL.counts().then(function (c) { if (c.anyWaiting) askBackgroundSend(); }, function () { /* ignore */ });
  DL.sendWaiting().then(refreshStatus, refreshStatus);
}

function askBackgroundSend() {
  try {
    if (navigator.serviceWorker && navigator.serviceWorker.ready && 'SyncManager' in window) {
      navigator.serviceWorker.ready.then(function (reg) { return reg.sync.register('send'); }).catch(function () { /* not allowed */ });
    }
  } catch (e) { /* not available */ }
}

// ------------------------------------------------------------------ today's list (018)
// Every entry of the current day (05:00 to 05:00) that stands, newest first, from the
// phone's own storage: the newest version of each, undone ones left out (R86), with a
// grey note while it waits to send (R87) and a red one if the sheet turned it away
// (G018-3). Only entries of the same kind as the page (test or real, G018-5).
// The entries are read again only when they may have changed (listGen: a Save or Undo
// here, a message from another open copy, coming back to the page), not at every tap:
// with a year of entries stored, reading them all takes a moment (018, perf check).
var listBusy = false, listAgain = false;
var listGen = 1, listReadGen = 0, listNewest = null, listRows = null, listRowsKey = '', listDrawn = '';
var listChanged = {};             // for each entry, when it was last changed with Save changes (019, R89)
var armedId = null;               // the entry showing "Change this entry" (020, R92); never stored
var armedAt = 0;                  // when it appeared: the button works only after ARMED_MS (020-2; Agent W, W1)
var ARMED_MS = 700;
var listDay = null;               // the earlier day the list shows (022, R96); null for today; never stored (G022-1)
var listEditDay = null;           // the earlier day unlocked with Edit (R78); never stored
var listFirstDay = null;          // the first day this phone has an entry for (the ‹ arrow stops there)
var listHeadDay = null;           // the day whose heading and list are drawn now; Edit unlocks only that one (022-3; Agent Y, 12)
// The day the list shows: today unless an earlier day was picked with the arrows.
function shownDay() {
  var t = currentLogDay();
  if (listDay && listDay >= t) { listDay = null; listEditDay = null; }    // the clock was set back: today again
  return listDay || t;
}
// An earlier day not unlocked with Edit: its entries can't be opened (R78).
function dayLocked() { var d = shownDay(); return d !== currentLogDay() && listEditDay !== d; }
function showDay(d) {
  var t = currentLogDay();
  var nd = !d || d >= t ? null : d;
  if (nd === listDay) return;
  listDay = nd;
  listEditDay = null;               // leaving a day locks it again (G022-1)
  armedId = null;
  refreshList();
}
var newestReading = null, newestReadingGen = 0;
// The newest version of every entry, by id: read once for each change (listGen) and shared
// by today's list and the check marks on Morning and Evening (refreshDone), so a Save
// reads the entries once, as page 016-5 did (018-2; Agent V, F1).
function newestEntries() {
  var gen = listGen;
  if (listNewest && listReadGen === gen) return Promise.resolve(listNewest);
  if (newestReading && newestReadingGen === gen) return newestReading;
  newestReadingGen = gen;
  var p = DL.getAll('entries').then(function (all) {
    var newest = {}, changed = {};
    all.forEach(function (v) {
      if (v && typeof v.id === 'string' && typeof v.version === 'number' && (!newest[v.id] || v.version > newest[v.id].version)) newest[v.id] = v;
      if (v && typeof v.id === 'string' && typeof v.version === 'number' && v.changed && isDay(v.changed.date) && isHM(v.changed.time) &&
          (!changed[v.id] || v.version > changed[v.id].version)) changed[v.id] = { version: v.version, date: v.changed.date, time: v.changed.time };
    });
    listNewest = newest;
    listChanged = changed;
    listReadGen = gen;
    listRows = null;
    return newest;
  });
  newestReading = p;
  var clear = function () { if (newestReading === p) newestReading = null; };
  p.then(clear, clear);
  return p;
}
function refreshList() {
  if (listBusy) { listAgain = true; return Promise.resolve(); }
  listBusy = true;
  var today = currentLogDay();
  var day = shownDay();             // today, or the earlier day picked with the arrows (022)
  var done = function () { listBusy = false; if (listAgain) { listAgain = false; refreshList(); } };
  var failed = function () {
    // Nothing new to show: the last drawing stays; an empty list says so (018-2; Agent V, W5).
    var box = el('today');
    if (!box.firstChild) box.appendChild(listDiv('empty', (day === today ? 'Today’s list' : 'The list for this day') + ' could not be read just now. If this keeps happening, close the page and open it again.'));
    listDrawn = '';
    done();
  };
  return Promise.all([newestEntries(), DL.getAll('outbox')]).then(function (a) {
    var newest = a[0];
    var waiting = {}, refused = refusedNow(a[1], newest);
    a[1].forEach(function (x) {
      var pl = x && x.payload;
      if (!pl || pl.kind !== 'log') return;
      if (x.status !== 'refused') waiting[pl.id] = true;
    });
    var key = listReadGen + '|' + day + '|' + !!state.test;
    if (!listRows || listRowsKey !== key) {
      // The first day with an entry on this phone, for the ‹ arrow (022).
      var first = null;
      Object.keys(newest).forEach(function (id) {
        var v = newest[id], ld = (v.fields || {})['Log day'];
        if (v.state !== 'undone' && !!v.test === !!state.test && isDay(ld) && (!first || ld < first)) first = ld;
      });
      listFirstDay = first;
      listRows = Object.keys(newest).map(function (id) { return newest[id]; }).filter(function (v) {
        var f = v.fields || {};
        return v.state !== 'undone' && f['Log day'] === day && !!v.test === !!state.test;
      });
      listRows.sort(function (x, y) {
        var kx = listKey(x), ky = listKey(y);
        if (kx !== ky) return kx < ky ? 1 : -1;
        return (y.seq || 0) - (x.seq || 0);
      });
      listRowsKey = key;
    }
    // Drawn again only when something shown would change (018, perf check).
    var flashOn = !!(state.flash && Date.now() < state.flash.until) ? state.flash.id : '';
    var sig = key + '|' + Object.keys(waiting).sort().join(',') + '|' + Object.keys(refused).sort().join(',') + '|' + flashOn;
    // The entry just saved, when its day is not today (a time changed to before 5:00 AM or to
    // the evening before): a line says where it went (018-2; Agent V, W4).
    var bar = state.lastSaved, away = '';
    var bid = bar ? (bar.id || bar.fixId) : null;      // a change saved (019) has its entry in fixId
    if (day === today && bar && !bar.undone && bid && !barGone(bar) && newest[bid] &&
        newest[bid].state !== 'undone' && !!newest[bid].test === !!state.test) {
      var bd = (newest[bid].fields || {})['Log day'];
      if (typeof bd === 'string' && bd !== today) away = bd;
    }
    var awayFix = !!(away && bar.fix);
    if (armedId && !listRows.some(function (v) { return v.id === armedId; })) armedId = null;
    var locked = dayLocked();
    sig += '|' + away + '|' + awayFix + '|' + (armedId || '') + '|' + locked + '|' + today;
    renderDayHead(day, today, locked, listRows.length);
    if (sig !== listDrawn || !el('today').firstChild) { drawList(listRows, waiting, refused, away, awayFix, day !== today, locked, day); listDrawn = sig; }
  }).then(done, failed);
}
// Entries the sheet turned away and not since replaced by a newer version of them: a refused
// version older than the newest one no longer counts (019-2; Agent W, W3).
function refusedNow(outbox, newest) {
  var refused = {};
  outbox.forEach(function (x) {
    var pl = x && x.payload;
    if (!pl || pl.kind !== 'log' || x.status !== 'refused') return;
    var top = newest[pl.id];
    if (!top || typeof pl.version !== 'number' || pl.version >= top.version) refused[pl.id] = true;
  });
  return refused;
}
function listKey(v) {
  var f = v.fields || {};
  return String(f['Calendar date'] || f['Log day'] || '') + ' ' + String(f['Time'] || '');
}
function listScores(f, rows, out) {
  var scored = rows.filter(function (r) { return typeof f[r.key] === 'number'; });
  scored.forEach(function (r) { out.push(r.name + ' ' + signed(f[r.key])); });
  if (scored.length) rows.forEach(function (r) { if (scored.indexOf(r) < 0) out.push(r.name + ' not scored'); });
}
function listTime(t) { return typeof t === 'string' && /^\d\d:\d\d$/.test(t) ? ampm(t) : '—'; }
// What one entry shows: a title, detail lines, its words and small marks (G11, G018-4).
function listParts(f, xr) {
  var title = [], details = [], words = [], marks = [];
  var screen = f['Screen'] || 'Intraday';
  if (screen === 'Morning') {
    title.push('Morning');
    var m = [];
    MORNING_TIMES.forEach(function (k) { if (f[k] !== undefined) m.push(k + ' ' + listTime(f[k])); });
    listScores(f, MORNING_SCORES.map(function (s) { return { key: s.key, name: s.key }; }), m);
    if (f['Phone before bed'] !== undefined) m.push('Phone before bed: ' + f['Phone before bed']);
    if (m.length) details.push(m.join(' · '));
    if (f['Sleep in own words'] !== undefined) words.push(['', f['Sleep in own words']]);
  } else if (screen === 'Evening') {
    title.push('Evening');
    var e = [], wd = [];
    listScores(f, EVENING_SCORES.map(function (s) { return { key: s.key, name: s.label }; }), wd);
    if (wd.length) e.push('Whole day: ' + wd.join(', '));
    EVENING_TIMES.forEach(function (k) { if (f[k] !== undefined) e.push(k + ' ' + listTime(f[k])); });
    if (e.length) details.push(e.join(' · '));
    if (f['Day notable'] === 'Yes') marks.push('Day notable');
    if (f['Day notable why'] !== undefined) words.push(['Why notable: ', f['Day notable why']]);
  } else {
    ['Shake', 'Medicine'].forEach(function (k) {
      if (f[k] === undefined) return;
      var cu = recCustom(f, k), from = recName(f, k);                                               // 029 (D217, G029-3)
      title.push(k + ' · ' + (cu ? CUSTOM[k] : f[k]));
      if (f[k] === SOMETHING_ELSE && f[k + ' contents'] !== undefined) words.push([k + ': ', f[k + ' contents']]);
      else if (k === 'Medicine' && typeof from === 'string' && from.slice(-(JOIN + SOMETHING_ELSE).length) === JOIN + SOMETHING_ELSE &&
               f[k + ' contents'] !== undefined) words.push([k + ': ', f[k + ' contents']]);          // 030: what it held, his words in it
      if (cu) {
        var cb = [];
        if (typeof from === 'string' && from !== CUSTOM[k]) cb.push('from ' + from);
        if (f[k + ' changed'] !== undefined) cb.push(CX_WORDS[k].list + f[k + ' changed']);      // 026
        if (cb.length) details.push(cb.join('; '));
      }
    });
    if (f['Workout'] !== undefined) {
      title.push('Workout · ' + f['Workout']);
      var end = f['Workout ended'];
      details.push(end === undefined ? listTime(f['Time']) + ', not ended yet'
                   : end === END_NOT_KNOWN ? listTime(f['Time']) + ' to an end time not known'
                   : listTime(f['Time']) + ' to ' + listTime(end));
      if (typeof f['Moves'] === 'string') f['Moves'].split('\n').forEach(function (m) { if (/\S/.test(m)) details.push(m); });     // 028
      if (Array.isArray(xr)) xr.forEach(function (x) { if (isObj(x) && typeof x.nm === 'string' && hmOk(x.s)) details.push(xLine(x)); });     // 041 (G041-8)
    }
    var liq = LIQUIDS.filter(function (l) { return f[l.column] === 'Yes'; }).map(function (l) { return l.name; });
    if (liq.length) title.push('Liquids · ' + (liq.length === 1 ? liq[0] : liq.slice(0, -1).join(', ') + ' and ' + liq[liq.length - 1]));
    if (f['Other liquid, what'] !== undefined) words.push(['Liquids: ', f['Other liquid, what']]);
    if (f['Food or snack'] === 'Yes') title.push('Food');
    if (f['Food or snack, what'] !== undefined) words.push(['Food: ', f['Food or snack, what']]);
    var oTitle = otherName(f);
    if (oTitle) title.push(oTitle);
    if (f['Other'] !== undefined) words.push(['Other: ', f['Other']]);
    var sc = [];
    listScores(f, SCORE_ROWS.map(function (k) { return { key: k, name: k }; }), sc);
    if (sc.length) details.push(sc.join(' · '));
    if (f['Comments'] !== undefined) words.unshift(['', f['Comments']]);
    if (f['Notable'] === 'Yes') marks.push('Notable');
    if (f['Notable why'] !== undefined) words.push(['Why notable: ', f['Notable why']]);
    if (f['Personal'] === 'Yes') marks.push('Personal');
    if (!title.length) title.push(sc.length ? 'Scores' : 'Intraday');
  }
  // Semicolons between the things ticked, since a workout's kind can hold commas of its own (018-2; Agent V, W2; G018-6).
  return { title: title.join('; '), details: details, words: words, marks: marks };
}
function listDiv(cls, text) { var d = document.createElement('div'); d.className = cls; d.textContent = text; return d; }
// The list's heading: the day between the arrows, and on an earlier day Back to today and the read-only box (022, R96, R78).
function renderDayHead(day, today, locked, nrows) {
  var past = day !== today;
  listHeadDay = day;
  el('daytitle').textContent = (past ? '' : 'Today · ') + weekday(day) + ' ' + usDate(day);
  el('dayprev').disabled = !listFirstDay || day <= listFirstDay;
  el('daynext').disabled = !past;
  el('daytoday').hidden = !past;
  el('dayro').hidden = !past || !nrows;     // an empty earlier day: nothing to change, no box (022-3; Agent Y, 11)
  el('dayrotext').textContent = locked ? 'Read only. Tap Edit to change an entry on this day.'
                                       : 'You can change entries on this day: tap one, then Change this entry.';     // G022-4
  el('dayedit').hidden = !locked;
}
function drawList(rows, waiting, refused, away, awayFix, past, locked, day) {
  var box = el('today');
  box.textContent = '';
  box.classList.toggle('past', !!past);
  if (away) box.appendChild(listDiv('away', awayFix ? 'The entry you just changed is on ' + weekday(away) + ' ' + usDate(away) + ', not today; the ‹ arrow shows that day.'     // 022-3; Agent Y, 7
                                                    : 'The entry you just saved belongs to ' + weekday(away) + ' ' + usDate(away) + ', so it is not in today’s list. Each day in the list runs from 5:00 AM to 5:00 AM.'));
  var hint = document.querySelector('.listhint');
  if (hint) hint.hidden = !rows.length || !!past;      // no hint over an empty list (Agent W, N8), nor on an earlier day, where the grey box says it (022)
  if (!rows.length) { box.appendChild(listDiv('empty', past ? 'Nothing saved on this day.' : 'Nothing saved yet today.')); return; }
  var flash = state.flash && Date.now() < state.flash.until ? state.flash.id : null;
  rows.forEach(function (v) {
    var f = v.fields || {}, parts = listParts(f, v.xrows);
    var row = document.createElement('div');
    row.className = 'entry' + (flash && v.id === flash ? ' new' : '') + (armedId === v.id ? ' armed' : '');
    row.setAttribute('data-id', v.id);
    row.setAttribute('data-screen', f['Screen'] || 'Intraday');
    row.appendChild(listDiv('et', listTime(f['Time'])));
    var body = document.createElement('div');
    body.className = 'eb';
    body.appendChild(listDiv('ek', parts.title));
    parts.details.forEach(function (t) { body.appendChild(listDiv('ed', t)); });
    parts.words.forEach(function (w) { body.appendChild(listDiv('ew', w[0] + '“' + String(w[1]) + '”')); });
    if (parts.marks.length) body.appendChild(listDiv('em', parts.marks.join(' · ')));
    var ch = listChanged[v.id];
    if (ch) body.appendChild(listDiv('en chg', 'changed ' + whenOf(ch.date, ch.time, past ? day : dateStr(new Date()))));     // R89; with its date on an earlier day (022-3; Agent Y, 6)
    if (refused[v.id]) body.appendChild(listDiv('en bad', 'The sheet did not accept this'));
    else if (waiting[v.id]) body.appendChild(listDiv('en wait', 'waiting to send'));
    if (armedId === v.id) {
      var cb = document.createElement('button');
      cb.type = 'button';
      cb.className = 'chgbtn';
      cb.textContent = 'Change this entry';
      body.appendChild(cb);
    }
    row.appendChild(body);
    box.appendChild(row);
  });
}

function refreshStatus() {
  refreshList();                    // today's list follows every change the lines at the top follow (018)
  return Promise.all([DL.counts(), DL.get('kv', 'link'), DL.get('kv', 'codeProblem')]).then(function (a) {
    var c = a[0];
    if (!c.refused) return a;
    // Turned-away entries since replaced by a newer version that went are not counted (019-2; Agent W, W3).
    return Promise.all([DL.getAll('outbox'), newestEntries()]).then(function (b) {
      c.refused = Object.keys(refusedNow(b[0], b[1])).length;
      return a;
    }, function () { return a; });
  }).then(function (a) {
    var c = a[0], link = a[1], codeProblem = a[2];
    var lines = [];
    if (!link) lines.push(['warn', 'Not linked to your sheet yet. Scan the code on your PC.']);
    if (link && codeProblem) lines.push(['bad', 'The sheet did not accept this phone’s code. Your entries are kept on this phone. Tell Claude.']);
    if (c.refused) lines.push(['bad', 'The sheet turned away ' + (c.refused === 1 ? '1 entry' : c.refused + ' entries') + '. ' +
                                (c.refused === 1 ? 'It is' : 'They are') + ' kept on this phone. Tell Claude.']);
    if (c.usualRefused) lines.push(['bad', 'The sheet turned away your usual ones. Tell Claude.']);
    if (c.waiting) lines.push(['wait', (c.waiting === 1 ? '1 entry' : c.waiting + ' entries') + ' waiting to send']);
    if (state.linkNote) lines.push(['ok', state.linkNote]);
    var box = document.getElementById('status');
    box.textContent = '';
    lines.forEach(function (l) {
      var div = document.createElement('div');
      div.className = 'line ' + l[0];
      div.textContent = l[1];
      box.appendChild(div);
    });
    state.waiting = c.waiting;
    state.anyWaiting = c.anyWaiting;
  }).catch(function () { /* storage not ready */ });
}

// ------------------------------------------------------------------ linking by the QR code (D46)

function base64urlDecode(s) {
  s = s.replace(/-/g, '+').replace(/_/g, '/');
  while (s.length % 4) s += '=';
  var bin = atob(s);
  var bytes = new Uint8Array(bin.length);
  for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

// Read and clear the part after "#" at once, before anything else, so the
// code never stays in the address bar even if storage cannot be opened.
function takeLinkFromAddress() {
  var h = location.hash || '';
  if (!h) return null;
  try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { /* ignore */ }
  var ml = /^#list=([A-Za-z0-9_-]+)$/.exec(h);                             // his exercise list, from a scanned picture (040)
  if (ml) return listFromAddress(ml[1]);
  if (/^#list/i.test(h)) return { badList: true };
  var m = /^#link=([A-Za-z0-9_-]+)$/.exec(h);
  if (!m) return { bad: true };
  try {
    var o = JSON.parse(base64urlDecode(m[1]));
    if (!o || typeof o.u !== 'string' || typeof o.c !== 'string') return { bad: true };
    if (!/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(o.u)) return { bad: true };
    if (!/^[A-Za-z0-9_-]{16,64}$/.test(o.c)) return { bad: true };
    return { url: o.u, code: o.c, test: o.t === 1 };
  } catch (e) {
    return { bad: true };
  }
}

// Linking rules:
// - not linked yet: the link is kept at once and checked with the sheet;
// - linked to a sheet that has answered properly at least once ("confirmed"):
//   a link to a different sheet is ignored and nothing changes;
// - otherwise (same sheet with a new code, or a first link that never worked):
//   the new link replaces the old one only after the sheet has accepted it.
function applyLink(got) {
  if (!got) return Promise.resolve();
  if (got.badList) { showError('The exercise list in that picture could not be read. Nothing was added.'); return Promise.resolve(); }     // 040
  if (got.list) return listArrived(got.list);
  if (got.bad) { showError('That link could not be read. Nothing was changed.'); return Promise.resolve(); }
  return DL.get('kv', 'link').then(function (old) {
    // Storage could not be opened when the page opened, but can now (016).
    if (state.noStorage) { state.noStorage = false; refreshUnread(); }
    // The stored link could not be read when the page opened, but can now: use it (015).
    if (state.unread.link) {
      delete state.unread.link;
      state.link = old || null;
      state.test = !!(old && old.test);
      el('ver').textContent = 'page ' + PAGE_VERSION + (state.test ? ' · TEST' : '');
      refreshUnread();                  // the red line no longer names the link (015-2; Agent N, finding 3)
    }
    var link = { url: got.url, code: got.code, test: got.test, linkedAt: DL.stampNow() };
    if (old && old.confirmed && old.url !== got.url) {
      showError('This phone is already linked to your sheet. A link to a different sheet was ignored, and nothing was changed. Tell Claude.');
      return null;
    }
    if (old && old.url === got.url && old.code === got.code && !!old.test === got.test) {
      state.linkNote = 'Already linked to your sheet.';
      return null;
    }
    if (!old) {
      return storeLink(link).then(function () {
        state.linkNote = 'Checking the link with your sheet…';
        render();
        return checkLink(link);
      }).then(function (r) {
        if (r === 'ok') {
          state.linkNote = 'Linked to your sheet.';
          link.confirmed = true;
          return DL.put('kv', link, 'link');
        }
        if (r === 'refused') { state.linkNote = ''; return DL.codeProblemFor(link); }
        if (r === 'unreachable') { state.linkNote = 'Linked. The sheet could not be reached just now; entries will wait until it can.'; return null; }
        state.linkNote = 'Linked. The sheet gave an unexpected answer; entries will wait and be sent again.';
        return null;
      });
    }
    state.linkNote = 'Checking the new link with your sheet…';
    render();
    return checkLink(link).then(function (r) {
      var what = (old.url !== link.url) ? 'Linked to your sheet.' :
                 (old.code !== link.code) ? 'Linked to your sheet with the new code.' :
                 (link.test ? 'Switched to TEST: entries now go to the Test log tab.' : 'Switched back from TEST: entries now go to your log.');
      if (r === 'ok') { link.confirmed = true; return storeLink(link).then(function () { state.linkNote = what; }); }
      state.linkNote = '';
      if (r === 'refused') showError('Your sheet did not accept the code in that link. Nothing was changed.');
      else showError('That link could not be checked just now. Nothing was changed; open it again when you have signal.');
      return null;
    });
  }).then(function () {
    render();
    clearNoteLater();
    kick();
  }, function () {
    showError('The link could not be kept: this phone’s storage refused. Nothing was changed.' + (unreadText() ? ' ' + unreadText() : ''));
  });
}

function storeLink(link) {
  return DL.run(['kv'], 'readwrite', function (s) { s.kv.put(link, 'link'); s.kv.delete('codeProblem'); }).then(function () {
    state.link = link;
    state.test = link.test;
    el('ver').textContent = 'page ' + PAGE_VERSION + (state.test ? ' · TEST' : '');
    askToKeepStorage();
  });
}

// A send with no entries: the sheet answers "no entries" when the code is
// right and "not allowed" when it is wrong, and adds nothing either way.
// Answers 'ok', 'refused', 'unreachable' or 'odd'.
function checkLink(link) {
  return fetch(link.url, { method: 'POST', body: JSON.stringify({ code: link.code, entries: [] }),
                           credentials: 'omit', redirect: 'follow', cache: 'no-store' })
    .then(function (r) { return r.text(); })
    .then(function (text) {
      var ans = null;
      try { ans = JSON.parse(text); } catch (e) { ans = null; }
      if (ans && ans.ok === false && ans.error === 'no entries') return 'ok';
      if (ans && ans.error === 'not allowed') return 'refused';
      return 'odd';
    }, function () { return 'unreachable'; });
}

var noteTimer = null;
function clearNoteLater() {
  if (noteTimer) clearTimeout(noteTimer);
  noteTimer = setTimeout(function () { state.linkNote = ''; refreshStatus(); }, 10000);
}

// Ask Chrome to keep the page's stored entries even when the phone is short
// of space; asked again at every opening until Chrome agrees.
function askToKeepStorage() {
  try {
    if (navigator.storage && navigator.storage.persisted && navigator.storage.persist) {
      navigator.storage.persisted().then(function (yes) { if (!yes) return navigator.storage.persist(); }).catch(function () { /* ignore */ });
    }
  } catch (e) { /* not available */ }
}

// ------------------------------------------------------------------ drawing the screen

function el(id) { return document.getElementById(id); }

function renderHeads() {
  SCREENS.forEach(function (s) {
    var h = el('h-' + s);
    var on = state.screen === s;
    h.classList.toggle('on', on);
    h.setAttribute('aria-pressed', on ? 'true' : 'false');
    if (s !== 'Intraday') el('hk-' + s).hidden = !(state.done[s] && state.doneDay === currentLogDay());
  });
}

function render() {
  tidyEnds();
  renderUsuals();
  renderWorkout();                  // 028
  var screen = state.screen;
  document.body.classList.toggle('test', !!state.test);
  el('testbar').hidden = !state.test;
  renderHeads();
  SCREENS.forEach(function (s) { el('sc-' + s).hidden = s !== screen; });
  var fixing = fixOn(screen);
  // Morning or Evening saved today: greyed, taps on it do nothing, Edit in the grey box (023, R98)
  var grey = greyOn(screen);
  ['Morning', 'Evening'].forEach(function (s) {
    var g = greyOn(s);
    el('sc-' + s).classList.toggle('greyed', g);
    el('sc-' + s).inert = g;
  });
  el('savedro').hidden = !grey;
  if (grey) el('savedrotext').textContent = savedBoxText(screen);
  el('save').hidden = grey && !endBoxOn(screen);     // Save stays only for the walk's end (D156)
  el('edit').style.visibility = grey ? 'hidden' : '';
  if (grey) { closePad(); el('nothing').hidden = true; }
  el('else').hidden = screen !== 'Intraday' || !!state.fix;     // today's list: Intraday only (018, G018-1); hidden while changing an entry (G019-1, G021-2)
  el('fixbanner').hidden = !fixing;
  var fo = state.fix ? state.fix.orig : null;
  var fwhen = fo && isHM(fo['Time']) ? whenOf(calDateOf(fo), fo['Time'], dateStr(new Date())) : '';
  if (fixing) {
    var fs = fixScreenOf(state.fix);
    el('fixtitle').textContent = 'Changing your ' + (fs === 'Intraday' ? '' : fs + ' ') + 'entry of ' + fwhen;
  }
  // A Morning or Evening entry being changed while he is on Intraday: a line in place of today's list (G021-2).
  var away = !!state.fix && screen === 'Intraday' && !fixing;
  el('fixaway').hidden = !away;
  if (away) {
    var fa = fixScreenOf(state.fix);
    el('fixaway').textContent = 'You are changing your ' + fa + ' entry of ' + fwhen + '. Tap ' + fa +
                                ' at the top to save the changes or cancel them. The list comes back after that.';
  }
  document.body.classList.toggle('fixing', fixing);          // pale yellow while changing (020, R93)
  el('save').textContent = fixing ? 'Save changes to ' + (isHM(state.fix.orig['Time']) ? ampm(state.fix.orig['Time']) + ' ' : '') + 'entry' : 'Save';
  el('cancelfix').hidden = !fixing;
  var usig = JSON.stringify([fixExtra('Shake'), fixExtra('Medicine')]);
  if (usig !== usualSig) buildUsualChoices();

  // Green bar after Save (G10, D48)
  var bar = state.lastSaved;
  if (bar && barGone(bar)) bar = null;
  if (fixing) bar = null;                          // hidden while an entry is being changed (019-3, G019-1)
  var sb = el('savedbar');
  if (bar) {
    sb.hidden = false;
    var entryWhen = (bar.savedDate && bar.date !== bar.savedDate ? weekday(bar.date) + ' ' + usDate(bar.date) + ' ' : '') + ampm(bar.time);
    var title;
    if (bar.undone) {
      title = 'Undone: entry of ' + entryWhen;
    } else if (bar.fix) {
      title = 'Changes saved at ' + ampm(bar.savedTime || bar.time) + ' · entry time ' + entryWhen;
    } else {
      title = 'Saved at ' + ampm(bar.savedTime || bar.time);
      if (bar.savedTime && (bar.time !== bar.savedTime || bar.date !== bar.savedDate)) title += ' · entry time ' + entryWhen;
    }
    el('savedtitle').textContent = title;
    var undoneText = 'It will show in your sheet as undone.';
    if (bar.undone && bar.ended) {
      var bk = bar.ended.before.kind === 'Walk' ? 'walk' : 'workout';
      undoneText = 'The ' + bk + ' is running again' + (bar.id ? '; the other entry will show in your sheet as undone.' : '.');
    } else if (bar.undone && bar.started) {
      undoneText = 'Not started. It will show in your sheet as undone.';
    }
    el('savedwhat').textContent = bar.undone ? undoneText : bar.summary;
    el('undo').hidden = !!bar.undone || !!bar.fix || fixing;      // no Undo after Save changes (R90), nor while changing (G019-1)
    sb.classList.toggle('undone', !!bar.undone);
  } else {
    sb.hidden = true;
  }

  renderWhen();
  renderEndBox();
  renderScores();
  cxSettle();                       // 026-2 (AC-W5)
  renderIntraday();
  renderMorning();
  renderEvening();
  // The time pad goes when its screen is left or its End box is gone (Agent Q, round 2).
  if (!el('tpad').hidden && (!state.tpadFor || state.tpadFor.screen !== screen || (state.tpadFor.end && !endBoxOn(screen)) ||
                              (state.tpadFor.fixEnd && !fixOn(screen)) ||
                              (!state.tpadFor.end && !state.tpadFor.fixEnd && greyOn(screen)))) closeTpad();     // 023

  refreshStatus();
}

function renderScores() {
  Array.prototype.forEach.call(document.querySelectorAll('.srow'), function (row) {
    var s = row.getAttribute('data-s'), k = row.getAttribute('data-k');
    var v = viewOf(s).scores[k];       // the saved entry while greyed (023)
    Array.prototype.forEach.call(row.querySelectorAll('.n'), function (b) {
      var on = v !== null && v !== undefined && Number(b.getAttribute('data-v')) === v;
      b.classList.toggle('pick', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  });
}

function renderIntraday() {
  var dr = idr();
  // Comments, Notable, Personal
  var c = el('comments');
  if (c.value !== dr.comments) c.value = dr.comments;
  el('notable').checked = dr.notable;
  el('personal').checked = dr.personal;
  // 031 (R120, G031-3): no box for a plain tick; shown while it holds words or is being typed in.
  el('whywrap').hidden = !(dr.notable && (dr.why !== '' || document.activeElement === el('why')));
  var w = el('why');
  if (w.value !== dr.why) w.value = dr.why;
  el('tk-notable').classList.toggle('on', dr.notable);
  el('tk-personal').classList.toggle('on', dr.personal);

  // Shake, Medicine, Coffee, Other (increment 004)
  ['Shake', 'Medicine'].forEach(function (kind) {
    var pick = dr[kind];
    var tile = el('t-' + kind);
    tile.classList.toggle('on', !!pick);
    tile.setAttribute('aria-pressed', pick ? 'true' : 'false');
    el('p-' + kind).hidden = !pick;
    if (kind === 'Medicine' && isObj(pick)) medPart(pick);                   // 030
    Array.prototype.forEach.call(document.querySelectorAll('#p-' + kind + ' .choice'), function (c) {
      var on = !!pick && (kind === 'Medicine' ? medOn(pick, c.getAttribute('data-name')) : pick.pick === c.getAttribute('data-name'));
      c.classList.toggle('on', on);
      c.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    el('pk-' + kind).hidden = kind === 'Medicine' || !(pick && pick.pick === null);     // 025, D173; 030: the title says tick any (drawing 1)
    el('mu-' + kind).hidden = fixOn('Intraday');                          // not while changing a saved entry (G025-5)
    renderCx(kind, pick);                                                  // 026
    var wi = el('w-' + kind);
    wi.hidden = !(pick && (kind === 'Medicine' ? pick.se === true : pick.pick === SOMETHING_ELSE));     // 030
    var wanted = pick ? pick.what : '';
    if (wi.value !== wanted) wi.value = wanted;
  });
  // Workout (increment 005); a workout from a day that is over is ended in the box above (R80)
  var stale = isStale();
  var tw = el('t-Workout');
  // While an entry is being changed (019) the tile shows that entry's walk or workout, if it has one.
  var runShown = state.running && !fixOn('Intraday') ? state.running : null;
  el('lbl-Workout').textContent = runShown ? endLabel() : 'Workout';
  var won = runShown ? (dr.endTick || (stale && endAnswered(dr))) : !!dr.workout;
  tw.classList.toggle('on', won);
  tw.classList.toggle('end', !!runShown);
  tw.setAttribute('aria-pressed', won ? 'true' : 'false');
  el('p-Workout').hidden = !(dr.workout && !runShown);
  el('mu-Workout').hidden = fixOn('Intraday');                          // 034 (G034-7), as under Shake and Medicine
  // A kind kept from an earlier page (G028-6), or recorded in the entry being changed, is offered as its own choice.
  drawRoutineChoices();                                                                             // 035
  drawXrChoices();                                                                                  // 042
  var xk = dr.workout && dr.workout.kind && !dr.workout.rt && !dr.workout.xr && WORKOUT_KINDS.indexOf(dr.workout.kind) < 0 ? dr.workout.kind : null;
  var xb = el('wk-extra');
  xb.hidden = !xk;
  if (xk) { xb.setAttribute('data-name', xk); xb.querySelector('.cn').textContent = xk; }
  Array.prototype.forEach.call(document.querySelectorAll('#p-Workout .choice'), function (c) {
    var on = !!dr.workout && (c.getAttribute('data-rt') ? dr.workout.rt === c.getAttribute('data-rt')
                              : c.getAttribute('data-xr') ? dr.workout.xr === c.getAttribute('data-xr')                       // 042
                              : !dr.workout.rt && !dr.workout.xr && dr.workout.kind === c.getAttribute('data-name'));     // 035
    c.classList.toggle('on', on);
    c.setAttribute('aria-pressed', on ? 'true' : 'false');
    if (c.id !== 'wk-extra' && (c.getAttribute('data-rt') || c.getAttribute('data-name') === MADE_UP)) c.hidden = !on;     // 041 (D332)
    else if (c.getAttribute('data-name') === MY_EX) c.hidden = !on && !exChoiceOk();                                    // 041: not with an empty list
  });
  var rl = el('running');
  var rt = rl;                      // the line's words (028: Open sits beside it, in #runbox)
  // Open: the Workout screen, while a workout that is not a walk runs (028); not while an entry is being changed.
  el('wkopen').hidden = !(state.running && state.running.kind !== 'Walk' && !fixOn('Intraday') && !state.unread.running);
  var fe = el('fixend'), feOn = false;
  if (fixOn('Intraday')) {
    var o = state.fix.orig, w = o['Workout'] === 'Walk' ? 'walk' : 'workout';
    rl.hidden = o['Workout'] === undefined;
    if (o['Workout'] === undefined) rt.textContent = '';
    else if (state.running && state.running.id === state.fix.id) {
      rt.textContent = 'This ' + w + ' is still running. Its start is the time at the top. End it after you save or cancel.';
    } else if (o['Workout ended'] !== undefined) {
      // Its end can be changed here (021, R95).
      rt.textContent = 'This ' + w + ' started at the time at the top. Tap its end time below to change it.';
      feOn = true;
      renderFixEnd(state.fix, w);
    } else {
      rt.textContent = 'Its start is the time at the top.';
    }
  } else if (state.running && (!stale || dr.endTick)) {
    var r = state.running;
    rl.hidden = false;
    var mn = wkOf(r) ? wkOf(r).moves.length : 0;
    var rpl = runPlan(r), rleft = rpl ? planLeft(r, wkOf(r)).length : 0;                          // a routine (035)
    var pz = r.kind !== 'Walk' && wkOf(r) && msOk(wkOf(r).pausedAt) ? wkOf(r).pausedAt : null;     // paused (033)
    var pzE2 = pauseEnd(r, wkOf(r));
    rt.textContent = dr.endTick
      ? (pzE2 !== null && !dr.edited ? 'The workout ends at ' + hmAt(pzE2) + ', when you paused, when you tap Save'
                          : (r.kind === 'Walk' ? 'The walk' : 'The workout') + ' ends at the time at the top when you tap Save') + (mn ? ', with its ' + movesCount(mn) : '') + (myEx(r) && xStarted(wkOf(r)) ? ', with its ' + xCount(xStarted(wkOf(r))) : '') +
        (rleft ? '; ' + movesCount(rleft) + ' not done will be left out' : '') + '.'
      : r.kind === 'Walk' ? 'Walk started ' + whenOf(r.startDate, r.startTime, dateStr(new Date())) + '. Tap End walk when you finish.'
      : pz ? runName(r.kind) + ' paused since ' + whenOf(dateStr(new Date(pz)), timeStr(new Date(pz)), dateStr(new Date())) +
             (rpl ? ', ' + (rpl.length - rleft) + ' of ' + rpl.length + ' done' : (mn ? ', ' + movesCount(mn) + ' so far' : '')) +     // 035-2
             '. Tap Open to resume or end it.'
      : rpl ? runName(r.kind) + ' started ' + whenOf(r.startDate, r.startTime, dateStr(new Date())) + ', ' + (rpl.length - rleft) + ' of ' + rpl.length + ' done' +
              '. Tap Open to tap through it; End workout when you finish.'
      : myEx(r) ? r.kind + ' started ' + whenOf(r.startDate, r.startTime, dateStr(new Date())) +
                           (xStarted(wkOf(r)) ? ', ' + xCount(xStarted(wkOf(r))) + ' so far' : '') + '. Tap Open for your exercises; End workout when you finish.'     // 041
      : runName(r.kind) + ' started ' + whenOf(r.startDate, r.startTime, dateStr(new Date())) + (mn ? ', ' + movesCount(mn) + ' so far' : '') +
        '. Tap Open to add your moves; End workout when you finish.';
  } else if (state.running) {
    rl.hidden = false;
    rt.textContent = 'Still running from an earlier day. Set when the ' + (state.running.kind === 'Walk' ? 'walk' : 'workout') +
                     ' ended in the box above.';
  } else {
    rl.hidden = true;
  }
  el('runbox').hidden = rl.hidden;
  fe.hidden = !feOn;
  // Liquids and Food (increment 009)
  var lq = dr.liquids;
  el('t-Liquids').classList.toggle('on', !!lq);
  el('t-Liquids').setAttribute('aria-pressed', lq ? 'true' : 'false');
  el('p-Liquids').hidden = !lq;
  LIQUIDS.forEach(function (l) {
    var c = document.querySelector('#c-Liquids .choice[data-key="' + l.key + '"]');
    var on = !!lq && !!lq[l.key];
    c.classList.toggle('on', on);
    c.setAttribute('aria-pressed', on ? 'true' : 'false');
  });
  var wl = el('w-Liquids');
  wl.hidden = !(lq && lq.other);
  var lw = lq ? lq.what : '';
  if (wl.value !== lw) wl.value = lw;
  el('t-Food').classList.toggle('on', dr.food.on);
  el('t-Food').setAttribute('aria-pressed', dr.food.on ? 'true' : 'false');
  el('foodwrap').hidden = !dr.food.on;
  if (el('food').value !== dr.food.text) el('food').value = dr.food.text;
  // Other: the panel of ticks (024, R100); Something else is the Other box.
  var ot = dr.other;
  el('t-Other').classList.toggle('on', ot.panel);
  el('t-Other').setAttribute('aria-pressed', ot.panel ? 'true' : 'false');
  el('p-Other').hidden = !ot.panel;
  OTHER_TICKS.concat([{ key: 'se' }]).forEach(function (t) {
    var c = document.querySelector('#c-Other .choice[data-key="' + t.key + '"]');
    var on = ot.panel && (t.key === 'se' ? ot.on : ot[t.key] === true);
    c.classList.toggle('on', on);
    c.setAttribute('aria-pressed', on ? 'true' : 'false');
  });
  el('otherwrap').hidden = !ot.on;
  if (el('other').value !== dr.other.text) el('other').value = dr.other.text;
}

function setTimeButton(btn, hhmm) {
  btn.textContent = hhmm ? ampm(hhmm) : 'tap to set';
  btn.classList.toggle('set', !!hhmm);
}

function renderMorning() {
  var dr = viewOf('Morning');          // the saved entry while greyed (023)
  MORNING_TIMES.forEach(function (k) { setTimeButton(document.querySelector('.tset[data-s="Morning"][data-k="' + k + '"]'), dr.times[k]); });
  Array.prototype.forEach.call(document.querySelectorAll('#phone .ynb'), function (b) {
    var on = dr.phone === b.getAttribute('data-v');
    b.classList.toggle('on', on);
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
  });
  if (el('sleepwords').value !== dr.words) el('sleepwords').value = dr.words;
}

function renderEvening() {
  var dr = viewOf('Evening');          // the saved entry while greyed (023)
  EVENING_TIMES.forEach(function (k) { setTimeButton(document.querySelector('.tset[data-s="Evening"][data-k="' + k + '"]'), dr.times[k]); });
  el('daynotable').checked = dr.notable;
  el('tk-daynotable').classList.toggle('on', dr.notable);
  el('daywhywrap').hidden = !dr.notable;
  if (el('daywhy').value !== dr.why) el('daywhy').value = dr.why;
}

// The end of an ended walk or workout being changed (021, R95): its time (tap to change) and Don't know.
function renderFixEnd(fx, w) {
  var end = fixEndNow(fx), ne = fx.dr.newEnd;
  var b = el('fixendset');
  if (end === END_NOT_KNOWN) { b.textContent = 'not known'; b.classList.add('set'); }
  else setTimeButton(b, isHM(end) ? end : null);
  if (ne && !ne.unknown && ne.date && ne.date !== fx.dr.fixed.date) b.textContent = weekday(ne.date) + ' ' + usDate(ne.date) + ' ' + ampm(ne.time);
  var dk = el('fixendunknown');
  dk.classList.toggle('on', end === END_NOT_KNOWN);
  dk.setAttribute('aria-pressed', end === END_NOT_KNOWN ? 'true' : 'false');
  var was = fx.orig['Workout ended'];
  el('fixendnote').textContent = ne && end !== was
    ? 'Changed from ' + (was === END_NOT_KNOWN ? 'not known' : listTime(was)) + '. Saved when you tap Save changes.'
    : 'The ' + w + '’s end can be changed, not taken off.';
}

// The box about a walk or workout still running (R69, R80, D76)
function renderEndBox() {
  var box = el('endq');
  var on = endBoxOn(state.screen);
  box.hidden = !on;
  if (!on) return;
  var r = state.running, dr = cur();
  var what = r.kind === 'Walk' ? 'Your walk' : (r.kind === MADE_UP ? 'Your workout' : 'Your workout (' + r.kind + ')');
  var pz = r.kind !== 'Walk' && wkOf(r) && msOk(wkOf(r).pausedAt) ? wkOf(r).pausedAt : null;     // 033 (G033-3)
  var pzOk = pauseEnd(r, wkOf(r));                                                                  // offered only if usable (033-2)
  el('endqtext').textContent = what + ' from ' + whenOf(r.startDate, r.startTime, dateStr(new Date())) +
    (pz ? ' is paused since ' + whenOf(dateStr(new Date(pz)), timeStr(new Date(pz)), dateStr(new Date())) + '. When did it end?' : ' is still running. When did it end?');
  var pb = el('endpaused');
  pb.hidden = pzOk === null;
  if (pzOk !== null) {
    var pOn = !!(endAnswered(dr) && dr.endAns.time === timeStr(new Date(pz)) && dr.endAns.date === dateStr(new Date(pz)));
    pb.textContent = 'At the pause, ' + whenOf(dateStr(new Date(pz)), timeStr(new Date(pz)), dateStr(new Date()));
    pb.classList.toggle('on', pOn);
    pb.setAttribute('aria-pressed', pOn ? 'true' : 'false');
  }
  var a = endAnswered(dr) ? dr.endAns : null;
  setTimeButton(el('endset'), a && a.time ? a.time : null);
  if (a && a.time && a.date && a.date !== r.startDate) el('endset').textContent = weekday(a.date) + ' ' + usDate(a.date) + ' ' + ampm(a.time);
  var dk = el('endunknown');
  dk.classList.toggle('on', !!(a && a.unknown));
  dk.setAttribute('aria-pressed', a && a.unknown ? 'true' : 'false');
  var note = el('endqnote');
  if (a && a.unknown) note.textContent = 'It ends with no end time when you tap Save. Your sheet will say the end is not known.';
  else if (a && a.time) note.textContent = 'It ends at ' + whenOf(a.date || r.startDate, a.time, r.startDate) + ' when you tap Save.';
  else note.textContent = 'Set the time, or tap Don’t know. Skip it and you’ll be asked again.';
  if (state.fix && state.fix.id === r.id) note.textContent = 'You are changing this ' + (r.kind === 'Walk' ? 'walk' : 'workout') + ' on Intraday. Tap Save changes or Cancel there first, then end it here.';
}

// The entry's time (G2, G21, G23, G26)
function renderWhen() {
  var dr = viewOf(state.screen);       // the saved entry's time while greyed (023)
  var shown = dr.fixed || { date: dateStr(new Date()), time: timeStr(new Date()) };
  el('whendate').textContent = weekday(shown.date) + ' ' + usDate(shown.date) + ' · ';
  el('whentime').textContent = ampm(shown.time);
  var ld = logDayOf(shown.date, shown.time);
  var notToday = !!dr.fixed && ld !== currentLogDay() && !earlierFixDay();     // a half-filled screen from an earlier day (Agent Q, W5); not an earlier day's entry being changed (022)
  var note = el('daynote');
  if (ld !== shown.date || notToday) {
    note.hidden = false;
    note.textContent = 'Counts for ' + weekday(ld) + ' ' + usDate(ld) + (ld !== shown.date ? ' (before 5:00 AM)' : '') +
                       (notToday ? ', not today. Edit changes it.' : '.');
  } else note.hidden = true;
}

// The choices under Shake and Medicine: the usual ones in use, then Something
// else, with a note when there are none. Built again once the stored usual ones
// have been read (012, 013).
var usualSig = '';
function buildUsualChoices() {
  usualSig = JSON.stringify([fixExtra('Shake'), fixExtra('Medicine')]);
  USUAL_KINDS.forEach(function (kind) {
    var box = el('c-' + kind);
    box.textContent = '';
    var extra = fixExtra(kind);     // while changing an entry: the usual one it recorded, if no longer in use (019)
    var why = usualsNote(kind);
    if (why) {
      var n = document.createElement('div');
      n.className = 'pnote';
      n.setAttribute('data-why', why.why);
      n.textContent = why.text;
      box.appendChild(n);
    }
    USUALS[kind].map(function (u) { return { name: u.name, contents: u.contents }; })
      .concat(extra ? [extra] : [])
      .concat([{ name: SOMETHING_ELSE, contents: '' }])
      .forEach(function (o) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'choice';
        b.setAttribute('data-name', o.name);
        var t = document.createElement('span');
        t.className = 'cn';
        t.textContent = o.name;
        b.appendChild(t);
        if (o.contents) {
          var c = document.createElement('span');
          c.className = 'cc';
          c.textContent = o.contents;
          b.appendChild(c);
        }
        var k = document.createElement('span');
        k.className = 'chk';
        k.textContent = '✓';
        b.appendChild(k);
        b.addEventListener('click', function () {
          touch();
          if (kind === 'Medicine') {                                        // 030: tick any (D215)
            medTick(o.name, !!extra && o.name === extra.name);
            storeDraft(true);
            render();
            if (o.name === SOMETHING_ELSE && idr().Medicine && idr().Medicine.se) el('w-Medicine').focus();
            return;
          }
          if (!idr()[kind]) idr()[kind] = { pick: o.name, what: '' };
          if (idr()[kind].pick !== o.name) delete idr()[kind].chg;          // another pick drops the change (G026-6)
          idr()[kind].pick = o.name;
          storeDraft(true);
          render();
          if (o.name === SOMETHING_ELSE) el('w-' + kind).focus();
        });
        box.appendChild(b);
      });
  });
}

function buildButtons() {
  buildUsualChoices();
  USUAL_KINDS.forEach(function (kind) {
    el('t-' + kind).addEventListener('click', function () {
      touch();
      // The usual one is already picked (S8); tapping the button again takes it off.
      // One shake: picked at once; two or more: none until he picks (025, D173); none: Something else. Medicine: none until
      // he picks, however many sets (029, R104 as changed, G029-6).
      var n = USUALS[kind].length;
      if (kind === 'Medicine') idr()[kind] = idr()[kind] ? null : medEmpty();          // 030: nothing ticked, or Something else with no sets
      else idr()[kind] = idr()[kind] ? null : { pick: n === 1 && kind === 'Shake' ? USUALS[kind][0].name : (n ? null : SOMETHING_ELSE), what: '' };
      settle();
      storeDraft(true);
      render();
    });
    el('mu-' + kind).addEventListener('click', function () { openUsuals(kind); });     // 025
    buildCx(kind);                                                                   // 026
    el('w-' + kind).setAttribute('maxlength', String(WHAT_MAX));
    el('w-' + kind).addEventListener('input', function () {
      touch();
      if (idr()[kind]) idr()[kind].what = el('w-' + kind).value;
      if (kind === 'Medicine' && isObj(idr().Medicine) && Array.isArray(idr().Medicine.names) && idr().Medicine.names.length) idr().Medicine.touched = true;     // 030
      limitNote('w-' + kind, WHAT_MAX, 'That line');
      storeDraft(false);
    });
  });
  WORKOUT_KINDS.concat([null]).forEach(function (k) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'choice';
    if (k) b.setAttribute('data-name', k); else { b.id = 'wk-extra'; b.hidden = true; }     // the extra one (G028-6)
    var t = document.createElement('span'); t.className = 'cn'; t.textContent = k ? WORKOUT_WORDS[k][0] : ''; b.appendChild(t);
    if (k) { var s = document.createElement('span'); s.className = 'cc'; s.textContent = WORKOUT_WORDS[k][1]; b.appendChild(s); }
    var c = document.createElement('span'); c.className = 'chk'; c.textContent = '✓'; b.appendChild(c);
    b.addEventListener('click', function () {
      if (fixOn('Intraday') && !idr().workout) return;
      var kind = b.getAttribute('data-name');
      if (!kind) return;
      if (kind === 'Walk' && fixOn('Intraday') && fixHasMoves()) { showNote('This workout has moves, so it can’t be changed to a walk.'); return; }     // 028-3 (Agent AE, N5)
      if (kind === 'Walk' && fixOn('Intraday') && fixHasBreaks()) { showNote('This workout has breaks, so it can’t be changed to a walk.'); return; }     // 033-2 (AJ F1)
      if (fixOn('Intraday') && kind !== state.fix.orig['Workout'] && (fixHasXs() || isNum(state.fix.xr0))) {     // 041; 042 (G042-10)
        showNote('This workout has exercises, so its kind can’t be changed.'); return;
      }
      if (kind === MY_EX && fixOn('Intraday') && (fixHasMoves() || fixHasBreaks())) { showNote('This workout has moves, so it can’t be changed to My Exercises.'); return; }     // 041
      touch();
      if (!idr().workout) idr().workout = { kind: null };
      idr().workout.kind = kind;
      delete idr().workout.rt;                                           // not a routine (035)
      delete idr().workout.xr;                                           // nor one from the list (042)
      el('nothing').hidden = true;
      storeDraft(true);
      render();
    });
    el('c-Workout').appendChild(b);
  });
  el('c-Workout').addEventListener('click', function (e) {             // a routine (035, D289)
    var b = e.target && e.target.closest ? e.target.closest('.rtchoice') : null;
    if (!b || fixOn('Intraday')) return;
    var rr = routineById(b.getAttribute('data-rt'));
    if (!rr) return;
    touch();
    if (!idr().workout) idr().workout = { kind: null };
    idr().workout.kind = rr.name;
    idr().workout.rt = rr.id;
    delete idr().workout.xr;                                           // 042
    el('nothing').hidden = true;
    storeDraft(true);
    render();
  });
  el('c-Workout').addEventListener('click', function (e) {             // a routine from the list (042)
    var b = e.target && e.target.closest ? e.target.closest('.xrchoice') : null;
    if (!b || fixOn('Intraday')) return;
    var xr = xrById(b.getAttribute('data-xr'));
    if (!xr) return;
    touch();
    if (!idr().workout) idr().workout = { kind: null };
    idr().workout.kind = xr.name;
    idr().workout.xr = xr.id;
    delete idr().workout.rt;
    el('nothing').hidden = true;
    storeDraft(true);
    render();
  });
  el('wkopen').addEventListener('click', openWorkout);      // 028
  el('mu-Workout').addEventListener('click', function () { openUsuals('Workout'); });     // 034 (G034-7)
  el('t-Workout').addEventListener('click', function () {
    if (fixOn('Intraday')) {        // a walk or workout can't be added or taken off a saved entry (019, G019-4)
      showNote(idr().workout ? 'A walk or workout can’t be taken off a saved entry. You can change its kind.'
                             : 'A walk or workout can’t be added to a saved entry. Tap Cancel, then start it as a new entry.');
      return;
    }
    if (state.running && isStale() && !idr().endTick) {        // ended in the box above (R80)
      try { el('endq').scrollIntoView({ block: 'center' }); } catch (e) { /* ignore */ }
      openTpad({ screen: 'Intraday', end: true }, el('endrow'));
      return;
    }
    touch();
    if (state.running) idr().endTick = !idr().endTick;
    else idr().workout = idr().workout ? null : { kind: null };
    settle();
    storeDraft(true);
    render();
  });
  // Liquids (R85): any that apply (D84); tapping Liquids again takes them all off.
  LIQUIDS.forEach(function (l) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'choice';
    b.setAttribute('data-key', l.key);
    var t = document.createElement('span'); t.className = 'cn'; t.textContent = l.name; b.appendChild(t);
    var c = document.createElement('span'); c.className = 'chk'; c.textContent = '✓'; b.appendChild(c);
    b.addEventListener('click', function () {
      touch();
      if (!idr().liquids) idr().liquids = { coffee: false, water: false, other: false, what: idr().liqWhat || '' };
      idr().liquids[l.key] = !idr().liquids[l.key];
      el('nothing').hidden = true;
      storeDraft(true);
      render();
      if (l.key === 'other' && idr().liquids.other) el('w-Liquids').focus();
    });
    el('c-Liquids').appendChild(b);
  });
  el('t-Liquids').addEventListener('click', function () {
    touch();
    // Taking Liquids off keeps the Something else words for when it is tapped again, as Food and Other do (Agent C, W2).
    if (idr().liquids) {
      idr().liqWhat = idr().liquids.what || '';
      idr().liquids = null;
    } else {
      idr().liquids = { coffee: false, water: false, other: false, what: idr().liqWhat || '' };
    }
    settle();
    storeDraft(true);
    render();
  });
  el('w-Liquids').setAttribute('maxlength', String(WHAT_MAX));
  el('w-Liquids').addEventListener('input', function () {
    touch();
    if (idr().liquids) idr().liquids.what = el('w-Liquids').value;
    limitNote('w-Liquids', WHAT_MAX, 'That line');
    storeDraft(false);
  });
  // Food (R84): the tap, and words if he wants (R66).
  el('t-Food').addEventListener('click', function () {
    touch();
    idr().food.on = !idr().food.on;
    settle();
    storeDraft(true);
    render();
    if (idr().food.on) el('food').focus();
  });
  el('food').setAttribute('maxlength', String(FOOD_MAX));
  el('food').addEventListener('input', function () {
    touch();
    idr().food.text = el('food').value;
    limitNote('food', FOOD_MAX, 'The Food box');
    settle();
    storeDraft(false);
  });
  // Other (024, R100): the tap opens the ticks; tapping it again takes them off and keeps the Other words,
  // as Liquids does (D165).
  OTHER_TICKS.concat([{ name: SOMETHING_ELSE, key: 'se' }]).forEach(function (t) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'choice';
    b.setAttribute('data-key', t.key);
    var n = document.createElement('span'); n.className = 'cn'; n.textContent = t.name; b.appendChild(n);
    var c = document.createElement('span'); c.className = 'chk'; c.textContent = '✓'; b.appendChild(c);
    b.addEventListener('click', function () {
      touch();
      var o = idr().other;
      if (!o.panel) return;
      if (t.key === 'se') o.on = !o.on; else o[t.key] = !o[t.key];
      el('nothing').hidden = true;
      settle();
      storeDraft(true);
      render();
      if (t.key === 'se' && o.on) el('other').focus();
    });
    el('c-Other').appendChild(b);
  });
  el('t-Other').addEventListener('click', function () {
    touch();
    var o = idr().other;
    if (o.panel) {
      o.panel = false;
      o.on = false;
      OTHER_TICKS.forEach(function (t) { o[t.key] = false; });
    } else {
      o.panel = true;
    }
    settle();
    storeDraft(true);
    render();
  });
  el('other').setAttribute('maxlength', String(OTHER_MAX));
  el('other').addEventListener('input', function () {
    touch();
    idr().other.text = el('other').value;
    limitNote('other', OTHER_MAX, 'The Other box');
    settle();
    storeDraft(false);
  });
}

// Score rows for one screen: rows are { label, key } (key = the sheet's column).
function buildScoreBlock(boxId, screen, rows) {
  var box = el(boxId);
  rows.forEach(function (r) {
    var row = document.createElement('div');
    row.className = 'srow';
    row.setAttribute('data-s', screen);
    row.setAttribute('data-k', r.key);
    var lab = document.createElement('div');
    lab.className = 'lab';
    lab.textContent = r.label;
    row.appendChild(lab);
    SCORE_VALUES.forEach(function (v) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'n ' + (v < 0 ? 'vm' + Math.abs(v) : 'vp' + v);
      b.setAttribute('data-v', String(v));
      b.setAttribute('aria-label', (screen === 'Morning' ? 'Sleep ' + r.label.toLowerCase() : (screen === 'Evening' ? 'Whole day ' : '') + r.label) + ' ' + signed(v));
      b.textContent = signed(v);
      b.addEventListener('click', function () {
        if (state.screen !== screen) return;
        touch();
        var dr = draftOf(screen);
        dr.scores[r.key] = (dr.scores[r.key] === v) ? null : v;   // tap again clears (G4)
        settle();
        storeDraft(true);
        render();
      });
      row.appendChild(b);
    });
    box.appendChild(row);
  });
}

function buildScores() {
  buildScoreBlock('scores', 'Intraday', SCORE_ROWS.map(function (k) { return { label: k, key: k }; }));
  buildScoreBlock('scores-Morning', 'Morning', MORNING_SCORES);
  buildScoreBlock('scores-Evening', 'Evening', EVENING_SCORES);
}

// The rows of times on Morning and Evening ("tap to set").
function buildTimes(boxId, screen, keys) {
  var box = el(boxId);
  keys.forEach(function (k) {
    var row = document.createElement('div');
    row.className = 'trow';
    var lab = document.createElement('span');
    lab.className = 'tl';
    lab.textContent = k;
    row.appendChild(lab);
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'tset';
    b.setAttribute('data-s', screen);
    b.setAttribute('data-k', k);
    b.setAttribute('aria-label', k + ': set the time');
    b.textContent = 'tap to set';
    b.addEventListener('click', function () {
      if (state.screen !== screen) return;
      openTpad({ screen: screen, key: k }, row);
    });
    row.appendChild(b);
    box.appendChild(row);
  });
}

function buildMorningEvening() {
  buildTimes('times-Morning', 'Morning', MORNING_TIMES);
  buildTimes('times-Evening', 'Evening', EVENING_TIMES);
  Array.prototype.forEach.call(document.querySelectorAll('#phone .ynb'), function (b) {
    b.addEventListener('click', function () {
      touch();
      var v = b.getAttribute('data-v');
      var md = draftOf('Morning');
      md.phone = md.phone === v ? null : v;      // tap again clears
      settle();
      storeDraft(true);
      render();
    });
  });
  el('sleepwords').setAttribute('maxlength', String(WORDS_MAX));
  el('sleepwords').addEventListener('input', function () {
    touch();
    draftOf('Morning').words = el('sleepwords').value;
    limitNote('sleepwords', WORDS_MAX, 'Sleep in your own words');
    settle();
    storeDraft(false);
  });
  el('daywhy').setAttribute('maxlength', String(WHY_MAX));
  el('daynotable').addEventListener('change', function () {
    touch();
    draftOf('Evening').notable = el('daynotable').checked;
    settle();
    storeDraft(true);
    render();
    if (draftOf('Evening').notable) el('daywhy').focus();
  });
  el('daywhy').addEventListener('input', function () {
    touch();
    draftOf('Evening').why = el('daywhy').value;
    limitNote('daywhy', WHY_MAX, 'The Why line');
    settle();
    storeDraft(false);
  });
  el('endset').addEventListener('click', function () {
    openTpad({ screen: state.screen, end: true }, el('endrow'));
  });
  // The end of the walk or workout being changed (021, R95).
  el('fixendset').addEventListener('click', function () {
    if (!fixOn('Intraday') || state.screen !== 'Intraday') return;
    openTpad({ screen: 'Intraday', fixEnd: true }, el('fixendrow'));
  });
  el('fixendunknown').addEventListener('click', function () {
    if (!fixOn('Intraday') || state.screen !== 'Intraday') return;
    state.interacted = true;
    state.fix.dr.newEnd = { unknown: true };        // sets "not known"; a time is given again by typing it (G021-4)
    clearFixLine();                                   // 021-3
    closeTpad();
    storeDraft(true);
    render();
  });
  el('endpaused').addEventListener('click', function () {        // the pause time as the end (033, G033-3)
    var r = state.running, w = r && wkOf(r);
    if (!r || !w || pauseEnd(r, w) === null) return;
    var pd = new Date(w.pausedAt);
    var em = endMoment(r, timeStr(pd), new Date());
    if (!em.ok) { showError(em.msg); return; }
    touch();
    var dr = cur();
    dr.endAns = { forId: r.id, unknown: false, time: em.time, date: em.date };
    if (state.screen === 'Intraday') dr.endTick = false;
    closeTpad();
    storeDraft(true);
    render();
  });
  el('endunknown').addEventListener('click', function () {
    var r = state.running;
    if (!r) return;
    touch();
    var dr = cur();
    dr.endAns = (dr.endAns && dr.endAns.unknown && dr.endAns.forId === r.id) ? null : { forId: r.id, unknown: true, time: null, date: null };
    if (state.screen === 'Intraday' && dr.endAns) dr.endTick = false;
    closeTpad();
    settle();
    storeDraft(true);
    render();
  });
}

// The number pad for a time: the time as he would say it, then AM or PM (D75).
function openTpad(target, row) {
  closePad();
  state.tpadFor = target;
  var p = el('tpad');
  row.parentNode.insertBefore(p, row.nextSibling);
  p.hidden = false;
  state.longOk = null;
  el('tpadlabel').textContent = target.end || target.fixEnd ? 'Ended at' : target.key;
  el('tpadinput').value = '';
  var dr = draftOf(target.screen);
  var has = target.fixEnd ? false : target.end ? endAnswered(dr) && !!dr.endAns.time : !!dr.times[target.key];   // no Clear for a changed end (R95)
  el('tpadclear').hidden = !has;
  el('tpadmsg').textContent = 'Type the time, like 1130 or 645, then tap AM or PM.';
  el('tpadmsg').className = 'padmsg';
  el('tpadinput').focus();
}
function closeTpad() {
  state.tpadFor = null;
  state.longOk = null;
  var p = el('tpad');
  if (!p) return;
  p.hidden = true;
  var home = el('save');
  if (p.nextSibling !== home) home.parentNode.insertBefore(p, home);   // keeps the lines between rows (Agent Q, W7)
}
function setFromTpad(half) {
  var t = state.tpadFor;
  if (!t || t.screen !== state.screen) { closeTpad(); return; }
  var four = typedTime(el('tpadinput').value.trim(), half);
  if (!four) {
    el('tpadmsg').textContent = 'Not a time. Type it like 1130 or 645, then tap AM or PM.';
    el('tpadmsg').className = 'padmsg bad';
    return;
  }
  var hhmm = four.slice(0, 2) + ':' + four.slice(2);
  var dr = cur();
  if (t.fixEnd) {
    // A new end for the ended walk or workout being changed (021, R95), worked out from its start as it now stands.
    var fx = state.fix;
    if (!fixOn('Intraday') || !fx || fx.orig['Workout ended'] === undefined) { closeTpad(); render(); return; }
    var kind = fx.orig['Workout'];
    var pr = { kind: kind, startAt: dr.fixed.at || momentOf(dr.fixed.date, dr.fixed.time).getTime(),
               startDate: dr.fixed.date, startTime: dr.fixed.time };
    var fm = endMoment(pr, hhmm, new Date());
    if (!fm.ok) {
      el('tpadmsg').textContent = fm.msg;
      el('tpadmsg').className = 'padmsg bad';
      return;
    }
    var fh = (fm.at - Math.floor(pr.startAt / 60000) * 60000) / 3600000;
    var fk = fx.id + '|' + hhmm;
    if (fh > LONG_HOURS && state.longOk !== fk) {
      state.longOk = fk;
      el('tpadmsg').textContent = 'That makes the ' + (kind === 'Walk' ? 'walk' : 'workout') + ' more than ' + LONG_HOURS +
        ' hours long (' + whenOf(pr.startDate, pr.startTime, dateStr(new Date())) + ' to ' + whenOf(fm.date, hhmm, pr.startDate) +
        '). Tap ' + half + ' again to keep it, or type a different time.';
      el('tpadmsg').className = 'padmsg bad';
      return;
    }
    state.longOkEnd = fh > LONG_HOURS ? fx.id + '|' + hhmm + '|' + pr.startAt : null;   // asked at the pad (021-2)
    state.longOk = null;
    state.interacted = true;
    dr.newEnd = { unknown: false, time: hhmm, at: fm.at, date: fm.date, from: pr.startAt };
    clearFixLine();                                   // 021-3
  } else if (t.end) {
    var r = state.running;
    if (!r) { closeTpad(); render(); return; }
    var em = endMoment(r, hhmm, new Date());
    if (!em.ok) {
      el('tpadmsg').textContent = em.msg;
      el('tpadmsg').className = 'padmsg bad';
      return;
    }
    // Over 12 hours is most likely a slip (AM for PM, or a walk left for days):
    // asked once more before it is taken (Agent Q, F3 and W4).
    var hours = (em.at - Math.floor(r.startAt / 60000) * 60000) / 3600000;
    var key = r.id + '|' + hhmm;
    if (hours > LONG_HOURS && state.longOk !== key) {
      state.longOk = key;
      el('tpadmsg').textContent = 'That makes the ' + (r.kind === 'Walk' ? 'walk' : 'workout') + ' more than ' + LONG_HOURS +
        ' hours long (' + whenOf(r.startDate, r.startTime, dateStr(new Date())) + ' to ' + whenOf(em.date, hhmm, r.startDate) +
        '). Tap ' + half + ' again to keep it, or type a different time.';
      el('tpadmsg').className = 'padmsg bad';
      return;
    }
    state.longOk = null;
    touch();
    dr.endAns = { forId: r.id, unknown: false, time: hhmm, date: em.date };
    if (state.screen === 'Intraday') dr.endTick = false;
  } else {
    touch();
    dr.times[t.key] = hhmm;
  }
  storeDraft(true);
  closeTpad();
  render();
}
function clearFromTpad() {
  var t = state.tpadFor;
  if (!t || t.screen !== state.screen) { closeTpad(); return; }
  var dr = cur();
  if (t.fixEnd) { closeTpad(); render(); return; }          // an end is never taken off (R95)
  if (t.end) dr.endAns = null; else dr.times[t.key] = null;
  settle();
  storeDraft(true);
  closeTpad();
  render();
}

var nothingTimer = null;
function showNote(text) {
  var n = el('nothing');
  n.textContent = text;
  n.hidden = false;
  if (nothingTimer) clearTimeout(nothingTimer);
  nothingTimer = setTimeout(function () { n.hidden = true; }, 4000);
}

function showNothing() {
  var n = el('nothing');
  n.textContent = 'Nothing to save yet';
  n.hidden = false;
  if (nothingTimer) clearTimeout(nothingTimer);
  nothingTimer = setTimeout(function () { n.hidden = true; }, 2500);
}

function showError(text) {
  var e = el('error');
  e.textContent = text;
  e.hidden = false;
  try { e.scrollIntoView({ block: 'center' }); } catch (x) { /* ignore */ }
}

// Edit: the number pad, then AM or PM (R65 as changed)
// The earlier day of the entry being changed on this screen, if it is one (022): its Edit keeps it on that day (R97).
function earlierFixDay() {
  if (!fixOn(state.screen)) return null;
  var d = state.fix.orig['Log day'];
  return isDay(d) && d < currentLogDay() ? d : null;
}
// A time typed for an entry of an earlier day: on that day, before 5:00 AM the early morning after it (R75, R97).
function timeOnDay(four, day) {
  var H = Number(four.slice(0, 2)), M = Number(four.slice(2, 4));
  if (H > 23 || M > 59) return null;
  var time = p2(H) + ':' + p2(M);
  var date = H < DAY_STARTS_AT ? dayAfter(day) : day;
  var t = momentOf(date, time);
  if (timeStr(t) !== time || dateStr(t) !== date) return { skipped: true };     // a time the clocks skipped that night (022-3; Agent Y, 3)
  var later = new Date(t.getTime() + 3600000);
  if (timeStr(later) === time && dateStr(later) === date) t = later;            // the hour that repeats: the later one, as editedTime (Agent Y, 2)
  return { date: date, time: time, at: t.getTime() };
}
// A time typed with Edit for today's entry (036, R131): on today, the day that runs 5:00 AM to 5:00 AM; refused if it has
// not come yet. now's minute counts as come (at 5:14:30 PM, 514 PM is fine).
function todayMoment(four, now) {
  var H = Number(four.slice(0, 2)), M = Number(four.slice(2, 4));
  if (H > 23 || M > 59) return null;
  var time = p2(H) + ':' + p2(M);
  var day = logDayOf(dateStr(now), timeStr(now));
  var date = H < DAY_STARTS_AT ? dayAfter(day) : day;
  var t = momentOf(date, time);
  var nowMin = new Date(now.getTime() - now.getTime() % 60000);     // not setSeconds: in the hour that repeats it jumps back an hour
  if (timeStr(t) !== time || dateStr(t) !== date) return t.getTime() > nowMin.getTime() ? { future: true, time: time } : { skipped: true };     // skipped that night
  var later = new Date(t.getTime() + 3600000);
  if (timeStr(later) === time && dateStr(later) === date && later.getTime() <= nowMin.getTime()) t = later;     // the hour that repeats
  if (t.getTime() > nowMin.getTime()) return { future: true, time: time };
  return { date: date, time: time, at: t.getTime() };
}
function openPad() {
  closeTpad();
  el('pad').hidden = false;
  el('padinput').value = '';
  var ed = earlierFixDay();
  el('padmsg').textContent = 'Type the time, like 205 or 1130, then tap AM or PM.' + (ed ? ' It stays on ' + weekday(ed) + ' ' + usDate(ed) + '.' : '');
  el('padmsg').className = 'padmsg';
  el('padinput').focus();
}
function closePad() { el('pad').hidden = true; }
function padShowing(id) { var p = el(id); return !p.hidden && p.offsetParent !== null; }
function setFromPad(half) {
  var four = typedTime(el('padinput').value.trim(), half);
  var ed = earlierFixDay();
  var got = four ? (ed ? timeOnDay(four, ed) : todayMoment(four, new Date())) : null;
  if (got && got.future) {                                                         // 036, R131
    var early = Number(got.time.slice(0, 2)) < DAY_STARTS_AT && new Date().getHours() >= DAY_STARTS_AT;     // 036-2 (AM F2)
    el('padmsg').textContent = (early ?
      'Times before 5:00 AM count for the night: last night’s ' + ampm(got.time) + ' belongs to yesterday, and tonight’s hasn’t come yet. ' :
      ampm(got.time) + ' hasn’t come yet today, so it can’t be used. Check the time and AM or PM. ') +
      'Something from last night: log it now and put its time in Comments.';
    el('padmsg').className = 'padmsg bad';
    return;
  }
  if (got && got.skipped) {
    el('padmsg').textContent = 'There was no ' + ampm(four.slice(0, 2) + ':' + four.slice(2)) + ' that night: the clocks went forward an hour. Type another time.';
    el('padmsg').className = 'padmsg bad';
    return;
  }
  if (!got) {
    el('padmsg').textContent = 'Not a time. Type it like 205 or 1130, then tap AM or PM.';
    el('padmsg').className = 'padmsg bad';
    return;
  }
  state.interacted = true;
  var dr = cur();
  dr.fixed = got;
  dr.edited = true;
  // The "another day" question is about the time asked; a new time asks again if needed (020-2; Agent W, W3).
  if (fixOn(state.screen)) {
    state.fixConfirm = null;
    clearFixLine();                                   // asked again at Save changes if it still applies (021-3)
  }
  storeDraft(true);
  closePad();
  render();
}

function showScreen(s) {
  if (SCREENS.indexOf(s) < 0 || s === state.screen) return;
  armedId = null;                   // the Change button goes when he leaves Intraday (020)
  storeDraft(true);
  state.screen = s;
  closePad();
  closeTpad();
  el('nothing').hidden = true;
  render();
  window.scrollTo(0, 0);
}

// ------------------------------------------------------------------ start

function wire() {
  // First of all: taps in the screen just after it jumped are dropped (019-2; Agent W, W1).
  document.addEventListener('click', function (e) {
    var now = Date.now();
    if (tapShield - now > 5 * TAP_SHIELD_MS) tapShield = 0;     // the phone's clock was set back: no long shield (022-3; Agent Y, 8)
    if (now >= tapShield) return;
    var t = e.target;
    if (t && t.closest && t.closest('main')) { e.stopImmediatePropagation(); e.preventDefault(); }
  }, true);
  ['click', 'beforeinput', 'change'].forEach(function (ev) {
    document.addEventListener(ev, function (e) {
      var t = e.target;
      if (t && t.closest && t.closest('section.greyed')) { e.stopImmediatePropagation(); e.preventDefault(); }     // 023
    }, true);
  });
  el('savededit').addEventListener('click', function () {      // Edit on the grey Morning or Evening screen (023, R98)
    var s = state.screen;
    if (!greyOn(s)) { refreshDone(); render(); return; }     // e.g. just after 5:00 AM: the new day shows at once (023-2; Agent Z, W3)
    var v = state.shown && state.shown[s];
    if (!v) return;
    shieldTaps(TAP_SHIELD_MS);      // the screen changes under his finger
    openFix(v.id, s);
  });
  el('save').addEventListener('click', function () { if (fixOn(state.screen)) saveFix(); else save(); });
  el('cancelfix').addEventListener('click', function () { cancelFix(''); });
  // Tapping an entry in today's list opens it to change (019, R88).
  // From 020 a tap only shows "Change this entry" under the entry; that button opens it (R92).
  el('today').addEventListener('click', function (e) {
    var t = e.target;
    var row = t && t.closest ? t.closest('.entry') : null;
    if (!row || !row.getAttribute('data-id')) return;
    var id = row.getAttribute('data-id');
    if (dayLocked()) return;                                   // an earlier day is read only until Edit (R78; 022)
    shieldTaps(TAP_SHIELD_MS);
    if (t.closest('.chgbtn')) {
      var since = Date.now() - armedAt;
      if (since >= 0 && since < ARMED_MS) return;                   // (a clock set back since: no wait, 022-3)             // the button only just appeared under his finger (020-2)
      armedId = null; openFix(id); return;
    }
    armedId = armedId === id ? null : id;
    armedAt = Date.now();
    refreshList();
  });
  // Earlier days (022, R96): the arrows step a day at a time; Edit unlocks the day shown (R78).
  el('dayprev').addEventListener('click', function () {
    var d = dayBefore(shownDay());
    if (!listFirstDay || d < listFirstDay) return;
    showDay(d);
  });
  el('daynext').addEventListener('click', function () { if (shownDay() !== currentLogDay()) showDay(dayAfter(shownDay())); });
  el('daytoday').addEventListener('click', function () { showDay(null); });
  el('dayedit').addEventListener('click', function () {
    var d = shownDay();
    if (d === currentLogDay() || d !== listHeadDay) return;          // only the day he sees (022-3)
    listEditDay = d;
    shieldTaps(TAP_SHIELD_MS);      // the box changes under his finger
    refreshList();
  });
  el('undo').addEventListener('click', undo);
  el('edit').addEventListener('click', openPad);
  el('padam').addEventListener('click', function () { setFromPad('AM'); });
  el('padpm').addEventListener('click', function () { setFromPad('PM'); });
  el('padcancel').addEventListener('click', closePad);
  el('padinput').addEventListener('keydown', function (e) {
    if (e.key === 'Enter') { e.preventDefault(); el('padmsg').textContent = 'Now tap AM or PM.'; el('padmsg').className = 'padmsg'; }
  });
  el('tpadam').addEventListener('click', function () { setFromTpad('AM'); });
  el('tpadpm').addEventListener('click', function () { setFromTpad('PM'); });
  el('tpadcancel').addEventListener('click', closeTpad);
  el('tpadclear').addEventListener('click', clearFromTpad);
  el('tpadinput').addEventListener('keydown', function (e) {
    if (e.key === 'Enter') { e.preventDefault(); el('tpadmsg').textContent = 'Now tap AM or PM.'; el('tpadmsg').className = 'padmsg'; }
  });
  SCREENS.forEach(function (s) { el('h-' + s).addEventListener('click', function () { showScreen(s); }); });
  el('comments').setAttribute('maxlength', String(COMMENT_MAX));
  el('why').setAttribute('maxlength', String(WHY_MAX));
  el('comments').addEventListener('input', function () {
    touch();
    idr().comments = el('comments').value;
    limitNote('comments', COMMENT_MAX, 'Comments');
    settle();
    if (!idr().fixed) renderWhen();
    storeDraft(false);
  });
  el('notable').addEventListener('change', function () {
    touch();
    idr().notable = el('notable').checked;
    settle();
    storeDraft(true);
    render();                                        // 031: no box opens, so nothing takes the focus (R120)
  });
  el('why').addEventListener('input', function () {
    touch();
    idr().why = el('why').value;
    limitNote('why', WHY_MAX, 'The Why line');
    settle();
    if (!idr().fixed) renderWhen();
    storeDraft(false);
  });
  el('personal').addEventListener('change', function () {
    touch();
    idr().personal = el('personal').checked;
    settle();
    storeDraft(true);
    render();
  });
  el('error').addEventListener('click', function () { el('error').hidden = true; });
  wireUsuals();      // 025
  wireListAsk();     // 040
  wireWorkout();     // 028

  window.addEventListener('online', kick);
  // A link opened while the page is already open in this tab (W3 of the checks).
  window.addEventListener('hashchange', function () { applyLink(takeLinkFromAddress()); });
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden') {
      // His changes not yet stored are written at once first, as at closing: the comparing
      // write below waits for its reads, and the page can be stopped in that moment (016-5; Agent T, F1).
      storeAtClose();
      // Not while a screen could not be read: what he typed there is not stored (015-2; Agent N, finding 2).
      storeDraft(true).then(function () { if (state.reloadWhenHidden && !unreadScreen()) location.reload(); });
    } else {
      listGen++;                    // read today's list again on coming back (018)
      catchUp();                    // another open copy may have changed things meanwhile (016)
      render();
      kick();
      checkForNewVersion();
    }
  });
  window.addEventListener('pagehide', storeAtClose);
  // His own taps and typing on the screen in front (anything but the headings, the
  // green bar, the lines and Save), counted only to decide what is written at closing (016-4).
  ['click', 'input', 'change'].forEach(function (type) {
    document.addEventListener(type, function (e) {
      var t = e.target;
      if (!t || !t.closest || !t.closest('main') || t.closest('#savedbar, #error, #status, #listask, #save, #nothing, #else, #cancelfix, #fixbanner, #sc-Usuals, .mubtn, #sc-Workout, #wkopen')) return;
      var k = screenKey(state.screen);
      state.edits[k] = (state.edits[k] || 0) + 1;
    }, true);
  });
  window.addEventListener('pageshow', function (e) { if (e.persisted) { listGen++; catchUp(); } });
  try {
    var bc = new BroadcastChannel('daylog');
    keptChannel = bc;               // this page's own messages do not come back to it
    bc.onmessage = function (e) {
      // Another open copy saved or undid something ('kept'): today's list reads the entries
      // again. A finished send ('changed', also this page's own) touches only what waits to
      // be sent, which the list reads every time anyway (018-2; Agent V, F1).
      if (e && e.data === 'kept') listGen++;
      refreshStatus();
      if (e && e.data === 'kept' && document.visibilityState === 'visible') catchUp();
    };
  } catch (e) { /* not available */ }

  // The clock at the top moves until the first tap (G26); the green bar goes at
  // 05:00, when the check marks and the End box are looked at again too.
  var lastDay = currentLogDay();
  setInterval(function () {
    var b = state.lastSaved;
    if (!cur().fixed) renderWhen();
    if (greyOn(state.screen)) el('savedrotext').textContent = savedBoxText(state.screen);     // "Today's" becomes the day's name at midnight (023-3)
    if (b && barGone(b) && !el('savedbar').hidden) render();
    var d = currentLogDay();
    if (d !== lastDay) { lastDay = d; armedId = null; refreshDone(); render(); }     // the Change button goes at 5:00 AM (022-3)
    if (state.wk && state.wk.day !== dateStr(new Date())) { state.wk.day = dateStr(new Date()); state.wk.rev = wkRev(); render(); }     // 028-3
  }, 10000);
  // Anything waiting is tried again every minute while the page is open.
  setInterval(function () { if (state.anyWaiting) kick(); }, 60000);
}

// A new approved version takes over by itself (D23). It is used at once if
// he has not touched the screen yet, otherwise as soon as he leaves the page.
// The half-filled screens and waiting entries are in storage, so nothing is lost.
function watchUpdates() {
  if (!('serviceWorker' in navigator)) return;
  var hadController = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', function () {
    if (!hadController) { hadController = true; return; }
    if (!state.interacted) {
      storeDraft(true).then(function () { location.reload(); });
    } else {
      state.reloadWhenHidden = true;
    }
  });
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(function (reg) {
    try { reg.update(); } catch (e) { /* offline */ }
  }).catch(function () { /* the page still works while open */ });
}

function checkForNewVersion() {
  try {
    if (navigator.serviceWorker) {
      navigator.serviceWorker.getRegistration().then(function (reg) { if (reg) return reg.update(); }).catch(function () { /* offline */ });
    }
  } catch (e) { /* not available */ }
}

var limitTimer = null;
function limitNote(id, max, name) {
  if (el(id).value.length < max) return;
  var n = el('nothing');
  n.textContent = name + ' can hold up to ' + max.toLocaleString('en-US') + ' characters; anything beyond that was not kept.';
  n.hidden = false;
  if (limitTimer) clearTimeout(limitTimer);
  limitTimer = setTimeout(function () { n.hidden = true; n.textContent = 'Nothing to save yet'; }, 5000);
}

// The six things kept for him on the phone, read when the page opens, with
// what the red line calls each one if it cannot be read (015).
var KEPT = [['draft', 'the half-filled Intraday screen'], ['lastSaved', 'the green bar of your last Save'],
            ['link', 'the link to your sheet'], ['running', 'whether a walk or workout is running'],
            ['draft-Morning', 'the half-filled Morning screen'], ['draft-Evening', 'the half-filled Evening screen'],
            [KEY_FIX, 'a change you were making to an entry'], [KEY_WK, 'the moves of your workout']];
function readKept(key) {
  var once = function () { return DL.get('kv', key).then(function (v) { return { ok: true, value: v }; }); };
  return once().catch(function () { return once(); }).catch(function () { return { ok: false }; });
}
function readAllKept() { return Promise.all(KEPT.map(function (k) { return readKept(k[0]); })); }
function andList(a) { return a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]; }
// Screens holding an end given for a walk or workout that could not be read (015-3).
function heldEnds() {
  var out = [];
  if (state.draft && (state.draft.endTick || state.draft.endAns)) out.push('Intraday');
  if (state.edraft && state.edraft.endAns) out.push('Evening');
  return out;
}
function unreadScreen() { return SLOTS.some(function (k) { return !!state.unread[k]; }); }
// The red line about what could not be read, or '' when everything was (015).
function unreadText() {
  // Storage not opened at all: nothing can be saved, whatever arrives (016; session 15 records check).
  if (state.noStorage) {
    return 'This phone’s storage could not be opened, so nothing can be saved. Close the page and open it again; if it keeps happening, tell Claude.';
  }
  var missed = KEPT.filter(function (k) { return state.unread[k[0]]; }).map(function (k) { return k[1]; });
  if (!missed.length) return '';
  var screens = SCREENS.filter(function (s) { return state.unread[draftKey(s)]; });
  var held = heldEnds();
  return 'This phone could not read part of what it keeps: ' + andList(missed) + '. ' +
         (!state.unread.running ? 'You can still save. ' :
          !held.length ? 'You can still save, but not start or end a walk or workout. ' :
          'A walk or workout can’t be started or ended until it can be read, and the ' + andList(held) + ' screen' +
          (held.length > 1 ? 's, which hold' : ', which holds') + ' an end you gave, can’t be saved until then. ') +
         (screens.length ? 'Anything you type on ' + (screens.length === 1 ? 'that screen' : 'those screens') +
                           ' is kept only once you tap Save. ' : '') +
         'Close the page and open it again; if this keeps happening, tell Claude.';
}
var unreadShown = '';
function showUnread(scroll) {
  var t = unreadText();
  unreadShown = t;
  if (!t) return;
  if (scroll) { showError(t); return; }
  el('error').textContent = t;
  el('error').hidden = false;
}
// When something more could be read later (the link, 015-2): the line is brought up to date
// if it is the one showing.
function refreshUnread() {
  var e = el('error');
  if (e.hidden || e.textContent !== unreadShown) return;
  if (unreadText()) showUnread(false); else { unreadShown = ''; e.hidden = true; }
}

function start() {
  var arrived = takeLinkFromAddress();
  el('ver').textContent = 'page ' + PAGE_VERSION;
  buildScores();
  buildButtons();
  buildMorningEvening();
  wire();
  // The usual ones are read on their own, so a failed read of them alone cannot
  // stop the half-filled screens, the running walk or the link being read (Agent K, W1).
  // The screen counts as loaded only once both reads are done (013).
  var usualsRead = readKept('usuals');     // also tried twice (015-2; Agent N, note 5)
  // From 015 the six things kept for him are read one by one, each tried twice,
  // so one that cannot be read does not throw the others away (Q37). One that
  // still cannot be read is listed in state.unread and never written over or
  // deleted while the page is open (storeDraft, save, undo).
  readAllKept().then(function (r) {
    if (r.some(function (x) { return x.ok; })) return { r: r, opens: true };
    // Nothing could be read. If storage opens now, everything is read once more (015-2; Agent N, note 4).
    return DL.db().then(function () {
      return readAllKept().then(function (r2) {
        usualsRead = usualsRead.then(function (u) { return u.ok ? u : readKept('usuals'); });
        return { r: r2, opens: true };
      });
    }, function () { return { r: r, opens: false }; });
  }).then(function (res) {
    var r = res.r;
    return usualsRead.then(function (u) {
      state.reading = false;
      loadUsuals(u);
      var got = {}, missed = [];
      KEPT.forEach(function (k, i) {
        if (r[i].ok) got[k[0]] = r[i].value;
        else { state.unread[k[0]] = true; missed.push(k[1]); }
      });
      // Each of the five is taken as read, and remembered for comparing before
      // writing (016); a damaged one counts as not read (Agent N, note 7).
      GUARDED.forEach(function (k) {
        if (!state.unread[k] && !take(k, got[k])) missed.push(k);
      });
      state.loaded = true;
      state.link = got['link'] || null;
      state.test = !!(state.link && state.link.test);
      state.noStorage = !res.opens;
      buildUsualChoices();
      render();
      loadRoutines().then(function () { render(); });                  // routines under Workout (035)
      loadExercises().then(function () { render(); });                  // his exercise list (040); the Workout choices (041)
      loadXRoutines().then(function () { render(); });                  // his routines from the list (042)
      askToKeepStorage();
      if (state.noStorage || missed.length) showUnread(true);
      // A link arriving is taken even then: applyLink reads the stored link itself (Q37).
      return applyLink(arrived);
    });
  }).then(function () {
    el('ver').textContent = 'page ' + PAGE_VERSION + (state.test ? ' · TEST' : '');
    kick();
  });
  watchUpdates();
}

state.draft = emptyDraft();
state.mdraft = emptyMorning();
state.edraft = emptyEvening();
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
