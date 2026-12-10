---
# 원본은 바이노트 저장소 docs/guide/en.md (beta). 여기서 고치지 말고 scripts/sync-binote-guide.mjs 로 다시 가져오세요.
num: 5
title: "Editing notes"
heading: "5. Editing notes"
---
### Changing selected notes

| Task | How |
|---|---|
| Move one step | Arrow keys |
| Octave up / down | Shift+↑ / Shift+↓ |
| Volume up / down | Alt+↑ / Alt+↓, Alt+wheel |
| Set volume directly | Alt+digit (6–9 → v6–9, 0 → v10, 1–5 → v11–15, Alt+\` → v0, Alt+Shift+0–5 → v0–5) |
| Length ×2 / ½ | Ctrl+] / Ctrl+[, + / - (numpad +/− too). With no notes selected, doubles / halves the new-note length (toolbar length picker). Notes you didn't select are never removed; a note is lengthened only up to the next one |
| Add/remove dot | `.` (numpad `.` too). Adds or removes a dot on the selected notes (quarter ↔ dotted quarter); with nothing selected, on the new-note length. Lengths that cannot be one token, such as triplets or tied lengths, are left as they are. If the dotted note would overlap the next note, nothing changes and a message says so (no partial lengthening; the next note is never moved or removed) |
| Exact length | Type an MML length (8, 8., 16..) or a fraction into the selected-note box in the status bar and press Enter. Fractions are in whole notes, so `1/7` is one seventh of a whole note. Only lengths that can be written exactly for the game as lengths 1–64 (up to one dot) joined with & are accepted; others (such as `1/100`) are not applied, and the reason is shown |
| Tie / untie | Alt+L |
| Split | Scissors tool, or Alt+S at the play cursor |
| Glue | Alt+G (makes touching notes of the same pitch one note for editing; different from tying with &) |
| Copy / cut / paste | Ctrl+C / Ctrl+X / Ctrl+V (pastes at the play cursor) |
| Paste in place | Ctrl+Shift+V (pastes at the bar and beat it was copied from; for moving a part to another track) |
| Select several tracks (piano roll) | Set a loop range with Shift+drag, then Alt+A (Edit → Select ▸ → Select all tracks in range), or Alt+drag with the select tool (Ctrl+Alt+drag with other tools). Selects the notes starting in that time on every track; copy, cut, delete and paste keep each part on its own track. Drag any one of the selected notes (on any track) or press the arrow keys to move the selected notes on all tracks together (one undo step; nothing moves if a locked track is included) |
| Duplicate | Ctrl+D. Places one more copy of the selected notes right after them (shifted by the span from the first start to the last end) and selects the new notes. Press again to add another copy after that. Notes you copied earlier stay on the clipboard. In tab, chords are duplicated with their track split |
| Select all notes before / after the cursor | Shift+Home / Shift+End (piano roll). Selects all notes of the selected track that start before the edit cursor (play cursor) / at the cursor or after it. Without a cursor, the start of the first selected note is used |

**Editing in the staff** (Labs): in the Staff tab, clicking a note selects it too (Shift or Ctrl+click adds or removes, dragging from an empty spot selects a box), and the commands in the table above work on the selected notes as in the piano roll: delete, copy, cut, paste, ↑↓ semitone, Shift+↑↓ octave, length ×2 · ½ · dot, split (Alt+S), join (Alt+G), duplicate (Ctrl+D) and tie (&).

- Select notes across tracks with a box dragged from an empty spot, **Alt+click** (notes starting together at that spot) or **Alt+A** (the loop range).
- Open the arpeggio, slide, grace-note and trill windows from the piano roll or tab.
- The details are in [chapter 12, Labs: Staff](#labs-staff).

### Techniques & ornaments

**Arpeggio** (Edit → Techniques & ornaments ▸): select notes in the piano roll and open it to spread their chords out in order.

- There are three styles. **Spread on one track** places the chord notes one after another on the selected track (chord-track notes can be removed or kept); **Roll (keep original lengths)** keeps the original chord notes and only delays their starts in order; **Repeat across tracks** plays again every note length, cycling through the score's tracks (adding tracks within the track limit if needed).
- Chord notes come from notes starting together / selected notes only / a chord name (Major, Minor, 7, M7, m7, sus4, sus2, dim, aug, add9), and you pick the order (up, down, up and down, random), note length (including the triplets l3, l6, l12, l24, l48 and your tuplet, sorted by length), octave span (1–3), and repeat.
- **Separate length** gives the lowest note, the highest note, or both a different length.
- The length is the gap until the next note, so lowest 8 with note length 16 plays the bass as an 8th and then the upper notes as 16ths (spread and repeat), or waits an 8th after the bass and rolls the upper notes 16ths apart (roll).
- Lowest and highest mean within one pass of the order.
- Check the preview and apply; one undo reverts it.
- For notes starting together, tick the **Tracks in the chord** above the preview (the selected track is always in).
- From the first to the last start of the selected notes, every place where ticked tracks start notes together becomes a chord, so selecting a single note uses the whole chord at that place.
- A chord lasts until its latest-ending note, so a long bass note is not cut short.

- A **rolled chord** (the wavy line in guitar music) is **Roll + 64th**.
  - No new notes are made: the original chord notes stay in place (same track, volume and tab string) and only their starts are delayed in order, each keeping its original end.
  - **Up = low notes first** (from the guitar's 6th string), Down = high notes first.
  - Opened from the tab view, the order follows **string order** instead of pitch: Up plays from the bottom string to the top, so a voicing where a higher string holds a lower note (such as an open string) comes out in hand order (the same goes for spread, cycle and up-down).
  - Roll ignores octave span and repeat. Notes starting together rolls the whole chord at each spot, Selected notes only rolls just the selected notes, and Chord name falls back to notes starting together because it would need new notes.
  - In the tab view the selected notes on every string (or the chord at the cursor) are used together, even though each string is its own track.
  - Notes too short to delay are left as they are.
- Repeat across tracks makes new notes, but notes at the same pitch as an original note take its track, volume and tab string, and a chord whose original notes would be shortened is not made (you are told). Unticked tracks are neither read nor changed.
- It also works in the **tab view**: the notes selected in the tab, otherwise the **chord at the tab cursor** (notes of the same score starting there).

**Slide** (Edit → Techniques & ornaments ▸): makes a guitar-like slide.

- **Between two notes** fills two adjacent notes with short in-between notes a semitone apart; **Slide in / Slide out** starts a note a few semitones below (or above) or falls off at its end.
- The notes are joined with `&`, so the pitch changes without re-striking.
- Pick the slide length and step length (Auto splits it to fit the game's shortest note length and skips semitones if needed).
- Places more than 24 semitones from the first note of the chain are not made, and you are warned when a long upward slide may cut off at the end of the sample.
- Each in-between note adds a few characters, so check the character count in the dialog.

- Opens from both the piano roll and the tab view. In the tab view it uses the selected notes, or the whole chord starting at the cursor when nothing is selected.
- **Slide in and out** adds both to one note (tab `/14\`, `\14/`). Each side has its own direction (from below/above, down/up), distance (frets = semitones) and length. The slide-out notes are taken from the end of the note.
- **On the beat** (default) takes the slide in from the start of the target, so the target sounds a little late. **Before the beat**, like grace notes before the beat, takes it from the tail of the previous note (or rest) so the target lands on its beat. If the previous note would be left shorter than l64 or can't be written exactly, that note is skipped.
- With a chord selected, every string (track) slides on its own track at the same time.
  - Sliding into a whole chord from nothing (e.g. `2/1/2/1/`) takes one step, and selecting two chords with **Between two notes** slides each string from the first chord to the next.
  - No tracks are added, so the chord limit stays the same.
  - When the picked notes are on several lines, untick lines under **Lines (tracks) to slide** to slide only some of them (like "Tracks in the chord" for arpeggio).
  - Unticked lines are left as they are, and Edit again remembers which lines were left out.
- **Break where the timbre changes** (on by default): when notes joined with `&` cross a sample zone boundary (o3e, o4e, o5f, ..., differs per instrument), the game switches to another sample and the timbre jumps.
  - When on, the `&` in the new chain is dropped there and the note is struck again.
  - When off, it is marked with a red dashed line in the preview.
  - The preview sound is not changed, because sound pack samples differ from the game; it is only marked.
- An existing `&` that crosses a timbre boundary shows up in the song checks. **Break all** in the checks panel removes all of them at once (one undo; locked tracks are left alone). The slide tool never removes an existing `&` on its own.

**Add grace notes** (Edit → Techniques & ornaments ▸): adds short grace notes before the selected notes (the main notes).

- In the piano roll it uses the selected notes; in Tab, the selected notes or, with nothing selected, the note at the cursor.
- Enter pitches separated by spaces: in Tab as fret numbers on the main note's string (for example `6 8` before a note on fret 6), in the piano roll as semitones from the main note (for example `-2` or `-1 +1`).
- One grace note is made per number. Pick the grace note length from l64, l48, l32, l24 and l16.
- MML has no zero-length grace notes, so one side really gets shorter.
- **On the beat** (default) puts the grace notes on the beat and starts the main note that much later; if the main note is a chord, the same player's chord notes on other tracks start later too, and other players are left alone.
- **Before the beat** keeps the main note on the beat and takes the time from the end of the previous note (or rest); it cannot be used on the first note of the song or when the previous note is too short.
- Shortened notes keep at least the game's shortest length (l64) and only lengths that can be written exactly are used, so the length list shows the most grace notes that fit (for example 7 at l64 on an eighth note), and more than that is refused.
- If you select chord notes on several tracks, each track gets its own grace notes (pitches counted from its own main note).
- Turn on **Tie with &** (off by default) to join the grace notes and the main note with `&`, so the pitch changes without re-striking (like a hammer-on or pull-off).
- Notes that are tied into (not struck again) get no grace notes.
- When the picked notes are on several lines (tracks), tick the lines to use under **Lines (tracks) for grace notes**; untick the top line to put grace notes on the lower one only (for example the bass).
- On the beat, unticked chord notes struck at the same time are still delayed together.

**Trill / tremolo** (Edit → Techniques & ornaments ▸): splits the selected notes into several short notes of equal length.

- Game MML has no trill sign, so the notes are really split.
- Notes are picked the same way as for grace notes (the selected notes in the piano roll; in Tab, the selected notes or, with nothing selected, the note at the cursor).
- A **trill** alternates the main note with another note.
- Enter the other note in Tab as a fret number on the main note's string (for example `7` for a note on fret 5), in the piano roll as semitones from the main note (`+1` half step up, `+2` whole step up, `-1` half step down).
- If you select a chord, each track gets its own trill (counted from its own main note).
- A **tremolo** repeats the same note, and every selected chord note is repeated on its own track.
- Speed is picked as the **note length** (l64 to l8), so it follows the tempo; the dialog also shows how many notes per second that is at the tempo of the first note.
- If the main note doesn't divide evenly, the leftover goes to the last note (for example a triplet quarter split at l32 becomes four l32 and one l24).
- Nothing is rounded, so a note is skipped, with the reason shown, when the last length can't be written exactly or the main note is shorter than twice the note length.
- Trills also have **Start on the other note**, **End on the main note** (a final other note is merged into the main note before it) and **Tie with &** (changes pitch without re-striking and fades like a hammer-on).
- Splitting adds many notes and characters (one quarter note split at l32 goes from about 2 to 13 characters), so the dialog shows how many characters are added and whether the limit is passed.
- If the other note is outside the instrument's range, the game folds it by an octave and the interval changes, so that note is skipped.
- The tab string stays as on the main note, and v also stays as on the main note while v shape is All the same (the default).
- **v shape** changes how loud each split note is: All the same (default), Every other softer, Accent first note, Accent each beat (notes starting on a quarter-note position), Getting louder and Getting softer.
- Softer notes are **Softer by** steps below the main note's v, and **Lower all by** lowers every split note (for when fast re-striking sounds too loud). v stays within 0-15, and each v change costs 2-3 more characters.
- **Staccato** makes each note sound for its first half and leaves the second half as a rest (note length l32 or longer; notes tied to the next note are skipped; not combined with Tie with &; on a track's last note the last piece is not cut, so the song end doesn't get shorter).
- With Tie with &, the game plays the chain at the first note's v, so v shape is not used and only Lower all applies.
- If the chosen speed is fast enough to blur in the game (more than 20 notes per second, 12 for violin and flute), you are told.
- Measured in the game, Getting louder and Getting softer come through most clearly, Accent each beat moderately, and Every other softer is hard to hear when fast.
- Staccato keeps the same loudness and sounds clearer.
- Fast re-striking sounds louder than one note and doesn't fade, so **Lower all by** defaults to **Auto** (one note −3, chord −5).
- When the picked notes are on several lines (tracks), tick only the lines to use under **Lines (tracks) to split**.
- Tremolo splits only the ticked lines, and a trill goes on every ticked line too (untick the other lines to trill one line only).
- Unticked lines stay as they are, and Edit again remembers which lines were left out.

**Restore original / Edit again** (Edit → Techniques & ornaments ▸): notes made with the arpeggio, slide, grace note or trill dialogs keep a record in the song, so you can still change them after other edits.

- Select at least one of those notes (in tab view, with nothing selected, the chord at the cursor) and choose **Restore original** to remove the made notes and put the original notes back (one undo step).
- For an arpeggio, a window lets you tick which tracks to restore.
- Leaving out a track the chord notes came from keeps its original notes out; leaving out the arpeggio track keeps the arpeggio so you can restore it later.
- Slides and grace notes are restored straight away.
- **Edit again** reopens that dialog with the settings it was made with, on the original notes.
- Applying new settings restores and remakes in one undo step, and Cancel changes nothing.
- The dialog's **Restore original** button restores on the spot.
- If you changed some made notes by hand afterwards, you are told how many and they go back too.
- If you transposed or moved the whole song, the original notes move with it.
- If notes added later sit where the originals go, or another dialog was used on top (grace notes on arpeggio notes, for example), nothing is restored and the notes in the way are selected.
- The record is saved only in project files (.mme); MML, 3MLE, .mmi and MIDI output and the character count stay the same.
- Songs opened from .mml and other formats, notes made before this feature, and pasted copies are plain notes.
- For such an arpeggio, select its notes and choose **Recognize as arpeggio**: BiNote guesses the style, order, length and original chords from the layout and keeps a record, so Restore original and Edit again work afterwards.
- It looks for joined notes of the same length (spread on one track) or notes that start one step later in turn across tracks of the same score (repeat across tracks, roll).
- Each original chord is guessed as notes lasting the whole chord; for a spread, the lowest note goes on that track and the rest on tracks of the same score that are free there (chord notes still on other tracks stay as they are).
- Only the selected notes are checked, never the whole song, and the guessed chords are shown before anything is added.
- No notes change, and one undo removes the record.

### Whole-song editing

- **Transpose** (Alt+P): moves the selected notes, this track, this score or the whole song by semitones or octaves.
  - It tells you in advance how many notes will be range-folded in the game.
  - For this track, this score or the whole song, the **Bars** row works as in Adjust volume: **Selected bars only** (the bars the loop range covers) or **Type bars** (`12-16, 20`) moves only the notes that start inside those bars.
  - A note tied with & into a later bar moves with its whole chain, and notes tied in from an earlier bar stay as they are.
  - In Tab you can also move only the selected notes; when a note can no longer be played on its string, another string is picked, as with Octave up / down.
- **Key lock** (piano roll and Tab toolbar **Key lock**, Alt+K): when on, new notes get the key signature's sharps and flats.
  - Clicking the F row in G major enters F#, and the B row in F major enters B♭.
  - Clicking a black-key row outside the key enters the natural (the note below in sharp keys and C major, the note above in flat keys).
  - Dragging a note up or down or moving it with ↑↓ steps within the key, so a whole chord stays in the key (notes outside the key move by the same semitones as the grabbed note).
  - Moving only sideways keeps the pitch. Rows outside the key are shaded in the roll.
  - Existing notes are not changed; to enter an accidental, turn it off for a moment with Alt+K.
  - Pick the key in the box that appears next to it; it changes the key at the playback cursor (the whole song if there is no key change).
  - Key signatures are saved only in the project (.mme); MML output and sound do not change.
  - For a key change mid-song, add a key signature on the **Event row** below.
  - Note letters (c-b) typed in the MML editor or entered with the MML keypad also get the key's + or - at the cursor (typing `f` in G major gives `f+`).
  - Typing + or - right after replaces the added one, so you never get `f++`.
  - Nothing is added inside comments.
- **Fit to key signature** (Song → Change all at once ▸): fits only the notes outside the key in the selected notes, this track, this score or the whole song to the key signature there (white keys get the key's sharp or flat; black keys outside the key move to the natural).
  - For this track, this score and the whole song you can narrow it with the **Bars** row (Selected bars only, Type bars) as in Adjust volume; only notes that start inside those bars are fitted.
  - The window shows how many notes will change, and one undo reverts it.
- **Adjust volume** (Song → Change all at once ▸): changes the v of the selected notes (piano roll or tab), this track, this score or the whole song.
  - **One value** sets every note to the same v, **Shift up/down** moves the current v by ±steps (stops at v0–v15 and tells you how many notes hit the limit), and **Target dB** treats v15 as 0 dB and picks the nearest v by the loudness law measured in game, dB = 40·log10(v/15) (−6 dB ≈ v11).
  - The dialog shows how many notes change and the v range now and after; one apply is one undo step.
  - The game ignores v after &, so a & chain changes together with its first note (selecting only a middle or last note of the chain changes the whole chain too).
  - You can also select all notes of a track first with Select all (Ctrl+A).
  - For this track, this score or the whole song, the **Bars** row narrows which bars change.
  - **Selected bars only** uses the bars the loop range covers (Shift+drag on the roll, or drag the bar number row), and **Type bars** uses bars you write like `12-16, 20` (`20-` means from bar 20 to the end; numbers match the bar number row).
  - Only sounds that start inside those bars change.
  - Notes tied in with & from an earlier bar play at their first note's v, so they stay as they are (a chain that starts inside and continues into a later bar changes as a whole).
- **Chord attenuation** (Song → Change all at once ▸): counts how many notes of the same score sound together and lowers the v of notes in chords from their current v.
  - The more notes play at the same v, the louder they are in game, so this keeps chords from sticking out above single notes.
  - The range (selected notes, this track, this score, whole song) and the **Bars** row work like Adjust volume; notes outside the range still count as sounding together when they are in the same score.
  - **Include overlapping notes** (default) counts not only notes that start together but also notes already ringing and notes rolled in within the **Roll width** (default 1/16).
  - It uses the largest number of notes sounding at once from the note's start through the roll width, so every note of a rolled or smeared chord is lowered as one chord, while a fast single line has one note at a time and is not lowered.
  - **Same start only** counts only notes starting at the same spot, like the chord attenuation of MIDI import.
  - **Count separately** picks **Pitch gap** (upper and lower apart when the notes sounding at that moment have a gap of 8 semitones or more, default), **Track role** (melody, bass and the rest apart) or **Whole score together**.
  - **Lower by** picks **Steps** (default 2 notes −1, 3 notes −2, 4+ notes −3, the same as MMLCS chord attenuation, editable) or **Loudness law** (following the measurement that twice the notes at the same v is 3 dB louder, the v that makes the whole chord as loud as a single note), and never goes below the **Lowest** v (default 5; notes already below it stay as they are).
  - With **Start from** set to **One value for all**, the chosen notes are first set to that v and then lowered.
  - The dialog shows how many notes change, counts per number of notes sounding together, how many notes were counted higher than with same start only, and the v range now and after; one apply is one undo step.
  - A & chain counts as one note ringing to the end of the chain and changes with its first note's v (the game ignores v after &).
  - Running it again where you already attenuated lowers the notes again, so undo first or use One value for all.
  - Your settings are remembered in this browser.
- **Split / merge tracks**: move selected notes to another track (or a new track), merge a score's tracks into one, or re-split them by pitch. Overlapping notes are not moved and stay where they are.
- **Insert bar / Delete bar**: inserts or deletes one bar at the play cursor (all tracks, tempos and time signatures move together).
  - In tab view it uses the tab cursor. With no cursor (after pressing ⏮ Back to start, or right after opening a song) it works at **the start of the song**.
  - Pressing ⏮ also scrolls the roll to the start, so you see the inserted bar right away.
  - The buttons are always on the toolbar (in the same place in the piano roll, tab and staff, right after the tools; when the toolbar overflows they stay in place and only drop their text, leaving the + and − icons between two bar lines), and they are always in **Song → Bars & time signature ▸** too (just above Delete bars…), whatever the screen width or view (piano roll or tab).
  - The shortcuts are **Alt+I** to insert and **Alt+Shift+I** to delete; you can change them in key settings.
  - Inserting at the very start of the song keeps the first tempo at the start, so the inserted bar plays at that tempo.
  - Tracks with no notes after that point (a tempo-only track, a track that keeps the score length with trailing rests, and so on) also have their source tempos (t) and trailing rests pushed or pulled.
  - Tracks whose notes move get their MML text rewritten (spacing is lost; comments and line breaks stay in place), and the length the source kept with trailing rests is kept.
  - When you use the reference audio or a background video, the reference offset and the background video offset move by the same rule as Delete bars: inserting at the very start of the song or before the reference (video) starts moves them by the real length of the inserted bar (seconds at that tempo); inserting while it is playing leaves them as they are and the status bar tells you from which bar it is out of sync.
  - Undo restores them too.
- **Delete bars** (Song → Bars & time signature ▸): deletes several bars at once.
  - As in the Bars row of Adjust volume, pick **Selected bars only** (the bars the loop range covers) or **Type bars** (`12-16, 20`; `20-` means from bar 20 to the end of the song).
  - The bars are deleted from every track and later notes, tempos, time signatures and markers are pulled forward; even several separate ranges are one undo step.
  - The dialog shows how many bars and notes will be deleted and how many notes crossing a bar line keep only their outside part.
  - If arpeggio, grace note, slide or trill notes fall in the deleted bars, that record is cut and can no longer be restored or re-edited (the notes stay as they are; Delete bar does the same).
  - When you use the reference audio and the deleted bars come before the reference starts playing, or start at the very beginning of the song, the reference offset moves by the real length of the deleted bars (seconds at their tempo) so the rest of the song stays aligned, and undo restores the offset too (Delete bar does the same).
  - Deleting bars while the reference is playing cannot be fixed with one offset, so the offset stays as it is and the dialog tells you from which bar the song is out of sync with the reference (Delete bar shows it in the status bar); realign it afterwards with the offset or Align bar line.
  - The background video offset moves by the same rule (undo restores it too), and deleting bars while the video is playing tells you from which bar the song is out of sync with the video.
  - If a track is locked, you are asked first.
- **Song info** (top of the Song menu): enter the song's title, author and memo. They are saved together in 3MLE, MabiIcco and project files. In 3MLE files the author goes into the Source field and the memo into the Memo field; MabiIcco files get only the title and author. Those two formats use one-line fields, so line breaks become spaces. It can be undone.
- **Track lock**: click the lock to stop a track from being edited in the roll, tab or editor. Selecting and copying still work. If a locked track is in the range of a transpose, it is moved too after you confirm. The padlock next to the Select tool in the toolbar (for dragging selected notes) is a different feature from the track lock.

### Undo

Ctrl+Z / Ctrl+Y (or Ctrl+Shift+Z). Whole-song commands are undone in one step.
