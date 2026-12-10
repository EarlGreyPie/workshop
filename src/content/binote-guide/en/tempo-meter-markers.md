---
# 원본은 바이노트 저장소 docs/guide/en.md (beta). 여기서 고치지 말고 scripts/sync-binote-guide.mjs 로 다시 가져오세요.
num: 6
title: "Tempo, meter and markers"
heading: "6. Tempo, meter and markers"
---
### Event rows

Two rows above the roll show tempo, meter and markers. They are on from the start; turn them off or on with View → Show ▸ → **Events** (your choice is remembered).

- Double-click an empty spot (long-press on touch) or right-click a label to add or edit.
- Drag a label to move it. Over a tempo label, the wheel changes it by ±1 (Shift ±10), and Del deletes it.
- Keyboard: **Alt+B** adds a tempo at the cursor, **Alt+M** a marker
- **Key signature**: turn on the **Key** box in the window and pick a key; it applies from here to the next key signature (key change mid-song). Key labels (e.g. `G/e`) appear on the lower row; drag them to move or press Del to delete. Inserting or deleting bars moves them along like tempo and meter.

### Time signature

Song → Bars & time signature ▸ → Change time signature (the toolbar **Meter** field works the same). The change starts from the bar containing the play cursor (or from the start of the song if there is no cursor). In the tab view it starts from the bar containing the tab cursor. 6/8, 9/8 and 12/8 show three eighth notes as one beat.

### Tap tempo

Song → Tempo → Tap tempo. Play the original (or a video) and press the **T** key or [Tap] **on the first beat of each bar**; the tempos are set when playback stops.

- If the first beat is hard to hear, switch to **Per beat** and tap along as if counting beats.
- **Smooth jitter** in the tap tempo bar (Light 30ms · Normal 60ms · Strong 100ms): taps that drift within the chosen range are treated as hand jitter and merged into one tempo. This also reduces the number of tempo commands and MML characters.
- **Resume**: type a bar number in **Bar to resume from** and press **Resume**. Playback starts one bar earlier and the taps continue from the one you press on that bar's downbeat. Tempos you already applied stay, and after applying the last tapped bar is filled in. If you move the play position or a loop jumps back while tapping, the taps so far are applied before a new run starts.
- Tempos are integers, so they are rounded; the rounding error is carried into the next bar, so the drift does not build up over many bars.
- **Odd taps** (Off · 10% · 20% (default) · 35%): after applying, intervals that differ from their neighbours by more than this (missed or double taps) are listed as bar buttons. Pressing one jumps there. Nothing is changed. Raise the threshold or turn it off for jazz, rubato or fast songs.
- **Speed** (100% (default) · 85% · 75% · 60% · 50%): slow fast songs down while you tap.
  - The original, the MML and the background video slow down together, and taps are measured in song time, so they are entered as the real-speed tempo (tapping every 2 s at 50% means 1 s in the song).
  - Hand jitter shrinks by the same factor. The original drops in pitch like tape (75% ≈ 5 semitones, 50% = one octave), but the beats stay exactly in place.
  - The one-bar lead-in of Resume plays at the same speed, and odd taps and snap to waveform work as usual.
  - Changing it during playback restarts from the current spot at the new speed; closing the tap tempo bar returns to the playback speed chosen in the menu next to the play button (see Playback in section 3).
  - **Taps on close** (Discard (default) · Ask · Apply) sets what happens to taps not yet applied when you close the bar.
- **Snap to waveform** (Off (default) · ±30ms · ±60ms, with the original loaded): after applying, only taps where the score has a note starting on that beat are checked for a nearby onset in the original, and you are asked whether to **Snap**. Nothing changes before you press it, and one undo reverts the snap.
- **Bar line drag** in the original bar: **From the front** (default) changes the tempo from the previous tempo change up to the dragged bar line and shifts everything after. **Both sides only** keeps the previous and next bar lines in place and recalculates only the two bars on either side (for fixing one spot after tapping). The new tempos are shown next to the bar line while dragging.

### Cleaning up tempos

- **Change all tempos**: sets every tempo in the song to one value (**All to**), shifts them all up or down (**± BPM**), or scales them by a percentage (**%**).
  - The **Bars** row picks where: **All bars**, **Selected bars only** (the bars the loop range covers; chosen from the start when a loop range is set) or **Type bars** (`12-16, 20`, several separate ranges at once).
  - When the loop range does not sit on bar lines, **Loop range as is** is offered too.
  - The changed tempo goes at the start of the chosen bars and the old tempo comes back at their end, so the speed outside them stays as it was.
  - **Keep real time** also applies only to the chosen bars, and later notes move by however much they grew or shrank.
  - The MML text of every score is updated too, and you are warned before anything leaves the game tempo range (t32–255).
  - One Ctrl+Z undoes it. If a score has no place to put the range-edge tempo (only spots that would change its end length, or n notes that can't be split), that score's text is left as is and you are told which score it was.
  - Turn on **Keep real time (adjust note lengths too)** to scale note lengths and time signatures by the same ratio as the tempo, so the song sounds just as fast.
    - For example, t120 → t60 turns quarter notes into eighth notes, and t120 → t240 turns them into half notes.
    - With several tempos, each one gets its own ratio.
    - With a loop range set, only that range changes and the notes after it shift by however much it grew or shrank.
    - The MML text of changed tracks is rewritten, so spacing is lost; comments and line breaks stay in place.
    - If a length can't be written exactly as a game length (e.g. t120 → t100), nothing changes and the window tells you which track, bar and beat.
- **Gradual tempo (rit./accel.)** (Song → Tempo ▸): game MML has no gradual tempo, so this writes stepped t changes at a fixed interval across the chosen spot to imitate rit./accel.
  - Pick the spot in the **Bars** row at the top of the window: **Loop range as is** (when the loop range is not on bar lines), **Selected bars only** (the bars the loop range covers), **Selected notes** (when notes are selected) or **Type bars**.
  - There is no whole-song choice; type `1-` if you need it.
  - Type bars takes several ranges such as `12-16, 24-25` and writes one ramp per range (touching or overlapping ranges become one). `20-` means bar 20 to the end, and `16:3-17` means bar 16 beat 3 to the end of bar 17. A beat follows the bar's time signature (a quarter note in 4/4, an eighth note in 6/8), and half beats such as `16:2.5` work too. Only the start can have a beat.
  - **Start** is **Tempo at that spot** (default, read for each range) or a value, and **End** is a **% of the start** or a value. With one range End starts as a value, with several as a %. **Slow down** fills 75% of the start and **Speed up** 125%. Also pick the interval (**Every** l1, l2, l4 (default), l8 or l16) and the **Shape** (Even, Most at the end, Most at the start).
  - **Don't split notes** (on by default) skips steps that fall in the middle of a note on any track and writes only where a note or rest starts. The remaining steps keep their values from their original positions, so the slope does not change, and no & is added, so fewer characters are used. Turn it off to split notes with & at every step (it sounds the same).
  - Before applying, the window shows a step graph, the start → end tempo of each range, scores that cannot take a tempo (such as an n note that cannot be split) and each track's character count.
    - Tempos already inside a range are replaced by the steps, and the original tempo comes back after the range (untick it to let the last step carry on).
    - Ranges whose start and end are the same, and ranges with no notes, are skipped.
    - A score that already ended or a final rest is never lengthened, and values outside the game tempo range (t32-t255) are clamped.
    - One undo reverts every range.
- **Find off-beat lengths**: 3MLE and MabiIcco count lengths in whole ticks, so some scores use values like `r21` (= r32.), `b19.` (= b16&b64) or an `l27` after six l28 to line up with the beat.
  - They line up there, but BiNote and the game play exact lengths, so everything after them drifts slightly.
  - This window finds only groups that pass a 16th or 8th-triplet spot by a tiny amount (at most 1/96 of a quarter note) and never land back exactly, and shows the clean value that lands there (`r21 → r32.`, `d27 → d28`).
  - Each spot has **Go**, **Listen (original)**, **Listen (fixed)** and **Fix**, with **Fix all** below.
  - You can type your own length in the fix box (`32.`, `16&64`); if it differs from the suggestion, the window shows how much later or earlier that group ends, which shifts everything after it.
  - Listening plays the whole song with the current mute (M) and solo (S) settings, so the window shows which tracks are soloed or muted and marks a spot whose track is silent now.
  - Nothing is changed by itself, and one Ctrl+Z undoes a fix.
  - Tuplets that land exactly (five l20, etc.), triplets and swing are left alone.
  - When you open a 3MLE or MabiIcco file or MML@ text that has such spots, this window opens by itself.
  - Tracks read from a MabiIcco .mmi are matched against the way MabiIcco rewrites lengths (`e32.` → `e21`, `l28` → `l29`, `l36` → `l38`, `l40` → `l42`, and so on) to recover the original values.
  - Numbers such as `r7`, `r19`, `g19.` and `d21` in a score made in MabiIcco are its piano-roll steps (96 per quarter note) written as one number, so they are not guessed: they are written out exactly as MabiIcco reads them (`r7` → `r8r64`, `r19` → `r32r48`, `g19.` → `g16&g64`, `d21` → `d32.`).
  - Tuplets written with mixed numbers to fit the steps (four `l20` + `c19`) become plain tuplets (five `l20`).
  - Notes written with the same number get the same value, and a fix is offered only when exactly one combination lands on the beat.
  - Rests and notes cut where the tempo changes are fixed with the tempo marks left in place, and fixing the track that carries the tempo (the melody of the first mml-track) moves the song tempo with it.
  - Mistakes MabiIcco made while reading a 3MLE file (such as reading the double flat `a--` as a single flat) can't be seen from the .mmi alone, so open the original 3MLE file if you have it.
- **Fold review**: the game folds notes the instrument cannot play as written (measured range) by octaves, note by note, so when only some notes in a passage fold, the melody jumps.
  - This window compares **as is** with **moving the whole passage up or down by octaves** for each rest-separated passage, showing folds left, octave jumps, notes doubled with another track at the same pitch and & across a timbre boundary, and preselects the recommended choice.
  - Each passage has **Go**, **Listen now**, **Listen fixed** and **Move**, and **Move chosen passages** applies them all (one Ctrl+Z).
  - It also lists other instruments that play all the track notes as written.
  - Nothing changes on its own. You can also open it from the fold line in Checks on the status bar.
- **Clear all tempos**: keeps only the tempo at the start of the song. With a loop range set, only the tempos inside it are cleared.
- **Copy tempo to every score**: writes the song tempo into the MML text of scores that lack it. (Export MML and Split into score books add tempo to every score even without this.)
- Tempos outside the game range (t32–t255) can be used while editing; Export MML tells you how to convert them, and the **Convert keeping real time** button can convert them for you (see section 9).
