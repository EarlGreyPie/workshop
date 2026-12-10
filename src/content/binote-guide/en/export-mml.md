---
# 원본은 바이노트 저장소 docs/guide/en.md (beta). 여기서 고치지 말고 scripts/sync-binote-guide.mjs 로 다시 가져오세요.
num: 9
title: "Export MML"
heading: "9. Export MML"
---
Check the output and copy it in File → **Export MML…**.

### Export MML window

Like the structure list, each score row has its track rows under it, and every track of every score has a checkbox. Characters, tracks, folded notes, errors and warnings are shown per score.

1. Tick the tracks for one paste. **You can pick from several scores, up to 6 tracks at a time** (once 6 are ticked, the other boxes lock). The checkbox on a score row ticks or unticks all of that score's tracks.
2. Click **Copy picked tracks** to copy them, in song track order, as one `MML@…;` text. If nothing is copied, check the browser's clipboard permission.
3. Open an empty score in the game and paste. One paste takes one MML@ text.
4. Copied tracks are marked **Copied**, and tracks not copied yet are pre-ticked for the next copy. For example, after copying tracks 1·2·3 of score 1 and 1·3·6 of score 2, tracks 4·5·6 of score 1 and 2·4·5 of score 2 are ticked next. When the window first opens, only the first score is ticked.

- Use the arrow on a score row to collapse or expand it. All scores start expanded, and a score whose tracks are all copied collapses when you copy.
- If you edit a track after copying, it shows "Changed after copy" and counts as not copied again. Copied marks stay when you close and reopen the window, and are cleared when you open another song.
- **Include tempo** (on by default): every copy starts with the tempo from the start of the song. The game only reads the pasted text and plays at t120 when it has no tempo (it never takes the tempo from another paste). When off, the text is copied without tempo and you are reminded that the game plays it at t120. If the starting tempo is t120 it is left out, since that is the game default (saves 4 characters).
- If the picked scores have different tempos (scores whose own text has a different t), you choose which tempo to use, and the window keeps using it for later copies until it closes. BiNote keeps one tempo map per song, so this rarely appears.
- Picking a whole music box or gramophone score adds the player's other tracks as silent channels, as before, so the loop length and tempo match. If a music box track ends up outside the first 3 channels because you mixed it with another score's tracks, you are told it won't sound.
- Tracks over the character limit turn red, and the button changes to "Copy picked tracks (over limit)".
- The output MML is rewritten to use fewer characters. For each track, though, if the source text (with only the tempos fixed and comments and spaces removed) is shorter and has the same sound and tempo, the source is used, so the output is never longer than the source. The text in the editor is not changed. The trailing rest is kept to match the longest picked track.
- Bass drum and cymbal sound the same in game at any pitch, so in the output MML every bass drum and cymbal note is written at the single pitch o4c, with no octave commands or sharps and flats (Send to game, Export MML, score books). The notes in the editor and saved files stay as they are.
- Tracks go into the MML@ slots in song order (score by score, then track by track), whatever order you tick them in.
  - The small number beside a ticked track is its slot, and the **Paste order** list below shows the slots in order with score number and track color.
  - Dragging ⠿ at the start of a line to any slot, or moving a track with ▲ ▼, makes it a **Custom order** (lines you move slide into place and change color), and tracks ticked after that go into the last slot.
  - **Song order** or copying brings back song order.
  - The song track order does not change. Clicking the fold, error or warning marks opens Checks on the status bar.
- If a tempo change falls in the middle of a note on every picked track, it is written at the next note boundary so no note is lost, and you are told.

### If the tempo is outside the game range

If it is faster than t255, BiNote shows how to shorten the note lengths in that section and lower the tempo; if it is slower than t32, how to lengthen them and raise the tempo. The speed stays the same.

Press **Convert keeping real time** on a notice row to have it done for you (the same job as MabiIcco's "tick conversion").

- Only the part from that tempo up to the next tempo (to the end of the song for the last tempo) changes.
  - The tempo is brought into range, and note lengths and time signatures are scaled by the same factor.
  - For example, t300 becomes t150, and in that part quarter notes become eighth notes and 4/4 becomes 4/8.
  - The speed you hear and the bar lines stay the same, and everything after the part shifts by however much it grew or shrank.
- A single undo reverts it. After converting, the converted tempo and factor are shown at the top of the notices. If tempo × factor is not a whole number, it is rounded and you are told (the speed of that part changes very slightly).
- If a length that cannot be written exactly in game note lengths would appear (such as half of l64), nothing is converted, and the row tells you which track, bar and beat.
- The MML text of tracks that touch the part is rewritten, so spacing is lost; comments and line breaks stay in place. If such a track's text has a syntax error, fix it first. If a locked track would change, you are asked first.
- If the converted tempo would still be outside the game range, the button is not shown. If there are no notes after that tempo, you are told there is nothing to convert; delete the tempo or change it to a value in range.

### If there are too many characters

Picking Distribute chords, Merge chords or Split into score books under Song menu → Fit the character limit opens the **Fit the character limit window** on that tab.

- The top of the window shows each track's in-game character count per score as a bar (red when over the limit), and you switch tabs below to fit everything in one window.
- Applying in a tab does not close the window; the bars and tabs redraw for the changed song.
- Try these in order.

1. **Distribute chords**: the Distribute chords tab of the Fit the character limit window (also opened from an over-the-limit line in the Export MML window) moves notes from a track over the character limit (send from) into bars where tracks of the same score and instrument (receiving tracks) rest, **a span of bars at a time**.
   - Tick the receiving tracks and **Find free spots** lists the bar spans that can move (spans where the receiving track is empty come first; where it has a few notes, those swap into the sending track).
   - Tick spans yourself or press **Pick as much as needed**; every change shows the character counts after the move.
   - It never cuts where a note or & chain crosses a bar line, drops no notes, and keeps the sound (checked by re-reading the game output).
   - If you need another receiving track, **Add empty track** adds one to the same score.
   - If the score's tracks are already full, adding a track creates one more score for the same instrument (one more person plays in game), so use Split into score books to play it alone.
2. **Split into score books**: cuts all tracks at the same point into several books.
   - **Distribute chords before splitting** (on by default): before splitting, moves notes between tracks that match by the same rules as the Distribute chords window (same score and instrument, same mute, solo, volume and pan) to even out channel lengths.
     - If the moved result would sound different in game, nothing is moved.
     - If every channel then fits the limit, no split is needed; if it saves books, the split uses the moved result.
     - The song you are editing stays as it is; "Apply to song" moves the notes in the song too (undo with Ctrl+Z).
     - When off, only the book split runs, and a "N → M books" hint appears if moving notes would help.
   - **Thorough split** (off by default): at each book end, follows several more cut points near the limit to find a split with fewer books. It takes longer, so the stage and a progress bar show at the bottom while it runs. Short songs always get the exact fewest books even without this option.
   - Places where everyone rests are chosen first. If every track (including notes that fold because they are too low or high) rests for the roughly 1 second the next book starts late, nothing is lost, so the book is cut there wherever it is in the book (about a half note at t120, about one bar at t240). If there is no such place, the place that loses the least sound is chosen.
   - Octave, volume and tempo are written again at the start of each book.
   - Each book ends early by the delay before the next one starts (about 1 second) to keep the beat. Notes in that stretch can be shortened or dropped. Check "notes cut at the end" and the length warnings in the result, and listen around the book boundaries before using it.
   - The **strip** above the books shows the whole song with one block per book; the delay span before each cut is grey when every track rests and red when sound is cut. Each book shows its **cut** (bar and beat) and either "Every track rests" or "0.40 s of sound cut · N notes cut".
   - **Go there** moves the cursor and piano roll to the cut.
     - Picking from **Move to another spot…** (other spots that don't add books, with how much sound each cuts) fixes the cut there and splits again.
     - **Fix this cut** fixes the current spot, and **Cut at cursor** fixes the cursor position.
     - Fixed cuts get a thick line and a "Fixed" tag and stay put when splitting again.
     - The parts between fixed cuts are each split into as few books as possible, so fixing can add books.
     - **Unfix** and **Unfix all** undo it. Fixed cuts last only while the song is open (to keep one, put a marker there: marker spots are picked first).
     - With fixed cuts, Thorough split is not used.
   - **Show score book cuts** (View → Show ▸, or the checkbox next to the tabs): draws each cut line with a "Book 2" label above the piano roll, plus the delay span before it (grey when resting, red when sound is cut). After you pause editing it splits again in the background (without Thorough split) and keeps showing the previous result meanwhile. If the window already split the song, that result is shown.

For Distribute chords and Merge chords, check the character counts before and after in the window, then apply. Applied changes can be undone with Ctrl+Z. Split into score books does not change the original song; it only makes the output for each book. Use the per-score copy buttons in each book.

**Tidy MML text** (Song menu → Fit the character limit, formerly "Shrink MML") rewrites every track's MML in the editor shorter while keeping each note's pitch, start and length.

- Your own spaces are lost (comments and line breaks stay in place), and if shrinking would drop notes nothing is changed and you are told.
- Sending to the game, Export MML and score books have always used the shortest rewritten text, so this **does not change the in-game character count**.
- That is why it is not part of the Fit the character limit window.

### Merge chords

Song menu → Fit the character limit → **Merge chords** works on a group of tracks of the same score and instrument.

- Mark each track **Keep / Empty / Exclude** (an excluded track neither gives nor takes notes and stays as it is); notes of the tracks you empty move into rests of the tracks you keep, and emptied tracks are removed (if the song has more than one score and removing a track would pull later tracks into an earlier score, the empty track is kept instead).
- Use it when MIDI import leaves tracks with a few scattered notes, or to use fewer tracks.
- When rests run out, the **level** decides: **Level 1** (default) drops nothing and leaves that track as it is.
- **Level 2** drops only doubled notes, whose pitch (or its octave) sounds on another track at that moment.
- **Level 3** drops notes that have no room, keeping the top and bottom notes where possible and dropping middle notes first.
- Notes of the **priority** track (a track marked as melody is picked first) are never dropped; when room runs out, other tracks' notes are dropped instead (protects a melody in a middle voice).
- Every note to be dropped is listed with its place (bar, beat, pitch) and shown in red on the strip, and the apply button shows the count.
- Where chord notes are dropped, the remaining notes of the same hand that started at that spot get a higher v so the whole chord stays as loud as before (the window shows how many).
- Apart from dropped notes and raised v, the sound is checked to be the same by re-reading the game output.

- Notes that overlap other tracks have nowhere to go and stay where they are.
- A note is not put into a track whose neighbouring notes are more than a perfect fifth away (so the line doesn't jump), or where it would become tied with &.
- Notes are not moved if the receiving track would newly go over the character limit. When a track can't be emptied and only some notes move, they move only if the total character count doesn't grow, so quieter fragments with a different v may stay.
- Locked tracks, and tracks that differ in mute, solo or channel volume, are left alone.
- Check the character counts before and after in the preview, then apply. Undo with Ctrl+Z.
- With **Keep tracks, move only the notes that fit** (off by default), a track that can't be emptied still sends the notes that have a rest to go to, and the rest stay in that track.
  - The track isn't removed and no note is dropped, so the sound is the same.
  - Moving only part of a track can raise the total character count (the rests left behind), so it isn't blocked; check the before/after table.
  - At levels 2 and 3 it applies to tracks that can't be emptied because some notes can't be dropped at that level (such as priority notes).
- When notes are dropped, the **Listen** row plays **Before / After / Dropped only** before you apply.
  - The song, undo, loop and cursor don't change, and the metronome and reference audio stay silent.
  - It plays from the cursor (Dropped only starts at the bar of the first dropped note after the cursor); pressing another button while it plays continues from the same spot with that sound.
  - **These tracks only** (on by default) plays just the group's tracks regardless of mute/solo; turn it off to hear the whole song.
- Press **▶** on a row of the dropped-note list to loop that bar (up to the bar where the note ends; a bar shorter than 2 seconds gets the previous bar added). While it loops, switch the sound with the buttons above, and use **◀ ▶** to go to the previous/next bar with dropped notes. Playback stops when you change a choice, apply, switch tabs or close the window.

In Settings → **Chords** you choose Merge chords when importing MIDI (on by default) and Distribute chords before splitting into score books (on by default).

### Song checks

See problems in the whole song in **Checks N** in the status bar or **Song → Checks ▸ → Song checks**.

- Over the character limit; tempo, length or volume out of range
- Notes outside the instrument's range that get **range-folded** (shown gray in the roll)
- **Long notes whose end is silent** because the game sample runs out (game sounds play once without looping)
- Too many tracks for one player; tracks of the same player overlapping on the same note
- Two notes tied with & that cross a timbre boundary
- Octaves outside the game range (o10 and so on), and notes whose pitch cannot be written in MML (lower than o0c- or higher than o9b+; when rewritten, they are moved by octaves into range). If you edit a track whose original text has such notes and the original text is dropped, BiNote tells you once in **Messages** at that moment
