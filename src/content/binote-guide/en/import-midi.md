---
# 원본은 바이노트 저장소 docs/guide/en.md (beta). 여기서 고치지 말고 scripts/sync-binote-guide.mjs 로 다시 가져오세요.
num: 10
title: "Importing MIDI"
heading: "10. Importing MIDI"
---
Choosing a .mid file with Open score opens the **Import MIDI** window.

1. For each **MIDI part**, look at the note count, range and polyphony, and choose which **Player** gets it. You can also Skip it or send it to Percussion. If no instrument matches, a close one is picked.
2. Set the number of **Chords** for each player. The chord total for the whole song is shown at the top.
3. Choose the order in which notes are dropped where they overflow.
   - Middle first (keep outer, default) · Bottom first · Top first · Soft notes first · Short notes first
   - Hand to drop first (Both hands evenly · Right-hand chords first · Left-hand chords first), Protect melody
4. **Grid** (Auto or manual) and **Keep triplets**.
   - With Keep triplets on, quarter and half note triplets that cross beats are also kept as triplets instead of being chopped up, and when the grid is a 16th or finer, 5-, 7- and 9-note tuplets packed into one quarter beat are fitted to l20, l28 and l36 (when the beat has at least 4, 6 or 8 onsets respectively).
   - Slightly uneven regular rhythms and runs of 32nd notes are not turned into tuplets.
   - Heavily uneven 7- and 9-note tuplets in fast songs may still be fitted to the regular grid.
   - Quintuplets that span more than one beat are fitted too: eighth-note quintuplets over two beats to l10 and quarter-note quintuplets over a whole bar to l5 (when at least three of the group's four spots after the first have a note).
   - Notes in other parts played on the beat at the same time (left-hand quarter notes and so on) stay on the beat.
   - Half-note quintuplets over two bars are not fitted yet.
   - When it is off, 5-, 7- and 9-note tuplets are not used either
5. **Merge chords** (on by default): moves notes from moments where the chord briefly grows into a resting track of the same instrument, so they don't end up in a track of their own (see Merge chords in section 9). Runs before Fill empty channels.
6. **Fill empty channels**: puts chord notes dropped by compression back into resting channels. If this goes over the character limit, the added notes are removed first.
7. Check the summary at the bottom (dropped notes, notes put back, merged notes, longest channel's character count) and click **Import**.

Importing MIDI does not copy the original exactly. Notes beyond the chord count are dropped, and note lengths are adjusted to the grid. Listen after importing and fix what needs fixing.

Markers in the MIDI file are imported as song markers (aligned to the grid). Saving as MIDI also writes the song markers.

**Pedal** (1.1.0-beta.9): if the file has notes lengthened by the sustain pedal, the window gets a **Pedal** box. It has the same names and meaning as Pedal in the keyboard recording bar.

- **Keep full length** (default): as before, notes stay lengthened until the pedal is released. Tails take up tracks, so newly played notes can be dropped.
- **Trim tails first**: where the chord count overflows, tails that only ring on the pedal after the finger lifted are cut before any newly played note is dropped. The earliest tails are cut first and the lowest note's tail last, and a tail is never shorter than the played length. The player row shows how many tails were trimmed.
- **Ignore**: notes end where the finger lifted.
- A pedal value of 64 or more counts as down, below 48 as up, and anything in between keeps the previous state (the same thresholds as keyboard recording).

**Apply channel volume and expression to velocity** (1.1.0-beta.9, on by default): the channel volume (CC7) and expression (CC11) at the moment a note is struck are multiplied into its velocity and stored as v.

- String and wind MIDI files with even velocities and dynamics in CC11 no longer come in flat.
- The game cannot change v in the middle of a note, so only the value at the strike is used.
- The switch shows only for files with such values; turn it off to use velocity alone, as before.

**Key signature** (1.1.0-beta.9): the key signature in MIDI and MusicXML files is read as the song key (used by key-aware input in the piano roll, the event rows and the staff). Saving as MIDI or MusicXML writes the song key too. MIDI key signatures are written as major. Sound and the MML for the game do not change.
