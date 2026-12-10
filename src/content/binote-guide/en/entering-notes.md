---
# 원본은 바이노트 저장소 docs/guide/en.md (beta). 여기서 고치지 말고 scripts/sync-binote-guide.mjs 로 다시 가져오세요.
num: 4
title: "Entering notes"
heading: "4. Entering notes"
---
Changes made in the piano roll, the MML editor, the tab and the staff (Labs) all apply to the same song.

### Piano roll

| Action | Mouse | Touch / pen |
|---|---|---|
| Add a note | Click an empty cell (drag to make it longer) | Tap an empty cell |
| Move | Drag the note | Drag the note |
| Change length | Drag the end of the note | Drag the end of the note |
| Delete | Right-click | Eraser tool |
| Select several notes | Ctrl+click, or Ctrl+drag on empty space | Drag with the Select tool |
| Place the play cursor | Shift+click | — |
| Loop range | Shift+drag | Turn on **Draw loop**, then drag the bar number row |
| Tie to the next note with & | Alt+click | — |

- **Grid off while dragging**: hold **Alt** while dragging a note to turn the grid off for a moment and move by the shortest cell the game can write (1/64, or the current grid if it is finer). Alt+click is the & tie, so press Alt after you grab the note.
- **Edge auto-scroll**: when you drag notes, draw a selection box or draw a loop range up to the edge of the screen, the view keeps scrolling even if you hold your hand still.
- **Preview of notes that get cut**: a track plays one note at a time, so an earlier note that overlaps a placed note has its end cut, and notes that start inside it are deleted.
  - While you draw, move or resize a note, the part that will be lost (the tail of a note to be cut, a whole note to be deleted) is shown with red hatching.
  - After you drop it, the status bar tells you how many were cut or deleted, like "Trimmed the end of 2 overlapping note(s)".
  - Moving with the arrow keys, pasting and duplicating also report this.
  - When you type a length in the selected-note box of the status bar and it would cut or delete other notes, you are asked first with the count (Cancel leaves everything as is).
  - Undo reverts it.

- **New note** length: "Grid" uses one grid cell; pick a length to add notes of that length regardless of the grid (triplets included)
- **Tuplets**: pick **Tuplet…** at the bottom of the new note length list and choose "N notes in the time of a note" (2–15 notes; whole, 1/2, 1/4, 1/8, 1/16, 1/32 and their dotted notes).
  - One note is the base number × N: 5 in a quarter = l20, 7 in a quarter = l28, 2 in a dotted quarter = l8.
  - The tuplet becomes the new note length, and **Also set the grid** (on by default) changes the grid too (1/20 for 5 in a quarter).
  - The game accepts only l1–l64, so shorter notes such as 5 in a 16th (l80) cannot be picked (nothing is rounded).
  - Your tuplet is remembered in this browser
- The grid list also gets the cell of your tuplet and a cell that fits the new note length.
  - With 5 in a dotted quarter (l20.), 1/40 appears.
  - Grids whose cell is shorter than the game's shortest length are not offered, because a note or rest of that length cannot be written for the game.
  - Mobile songs go down to 1/64; PC Mabinogi songs, whose shortest length is l128, also offer 1/96 and 1/128, and 128 appears as a new note length (Labs, PC game songs only).
  - When you switch a PC song to mobile, 1/128 goes back to 1/64 and 1/96 to 1/48.
  - The Snap selected notes to grid window works the same way.
  - To continue right after a 64., use the tab fret pad or MML text.
- An edit that would leave a note or rest whose length cannot be written exactly for the game (for example cutting a 5-in-a-quarter note on the 1/28 grid, which leaves a 1/70 piece) is not made, and the reason is shown.
  - This applies not only to adding, cutting, pasting, resizing, moving, arpeggio, slide, grace notes and trills, but also to song edits such as Delete bar, Split / merge tracks, Distribute chords and Merge chords.
  - Only MML text you type or paste is kept as written.
- **Tools**: Draw (default) · Select (only selects by tapping or dragging; unlock the padlock next to it to drag selected notes) · Eraser · Scissors (cuts a note where you tap)
- **Layer**: draws only the Selected track, the same Score, or All tracks in the roll. Notes of other tracks appear faded; with "Click other tracks' notes to switch" (Edit → Select ▸) on, clicking one switches to that track.
- Clicking a note highlights its place in the MML text; double-clicking lets you type there right away.
- Moving around: wheel (time) · Shift+wheel (pitch) · Ctrl+wheel (wider/narrower bars) · Ctrl+Shift+wheel (bigger/smaller keys) · Fit whole song button. Ctrl+wheel keeps the spot under the mouse in place, and Ctrl+Shift+wheel keeps the note under the mouse in place. The zoom buttons and menu zoom around the playhead on screen (or the cursor if there is none); if neither is on screen, around the start of the view
- The buttons in the lower-right corner of the roll also zoom (⇆−/+ narrower/wider bars, ⇅−/+ smaller/bigger keys) and fit the whole song (in the vertical roll, at the right just above the keyboard strip). They stay faint until you hover them. Turn on **Show button names** in Settings → Labs to see each button's name above it when you hover with a mouse or a hovering pen (Apple Pencil hover, S Pen Air view) or reach it with the keyboard; on touch, long-press (a long press does not count as a press). on a very narrow screen, use smaller/bigger keys from the toolbar or the ⋯ menu
- Turn on Settings → Display → **Note volume numbers** to show the volume above the selected track's notes, like `v12` (to the right of the note start in the vertical roll).
  - **Changes only** writes it on notes whose volume differs from the previous note and on the first note on screen; **All notes** writes it on every note.
  - Notes tied with `&` after the first are skipped, and overlapping numbers are skipped when crowded (zoom in to see them)
- Turn on Settings → Display → **Show timbre zones** to draw faint accent-colored lines where the selected track's instrument switches samples (timbre) in game (o3e · o4e · o5f · o6f for piano and guitar; it differs by instrument), with every other zone shaded faintly.
  - The keyboard on the left also gets a short line at each boundary.
  - Where notes tied with `&` cross a boundary so the timbre jumps in game, the tie line turns red with a red dot at the start of the later note (all tracks, each judged by its own instrument).
  - Out-of-range notes follow the zone of the pitch they fold to, and boundaries outside the range are drawn as faint dashed lines.
  - Picking and dragging notes are not affected (off by default)
- **Vertical roll**: for tracing falling-note videos Set Settings → Display → **Roll during playback** to **Scroll continuously** and notes keep falling onto the keyboard while playing (for recording vertical videos).

### MML editor

Write MML directly. Your edits show up in the piano roll and in playback. If there is a syntax error, check the underline and Checks in the status bar.

| Command | Meaning |
|---|---|
| `c d e f g a b` | Notes (`+` or `#` sharp, `-` flat), followed by a length (`c8`, `e4.`) |
| `r` | Rest |
| `n<number>` | Note by number |
| `o<number>` `<` `>` | Set octave, octave down, octave up |
| `l<number>` | Default length |
| `v<number>` | Volume 0–15 |
| `t<number>` | Tempo |
| `&` | Tie to the next note (same pitch: slur; different pitch: slide) |

- When the same pitch is tied with `&`, the game ignores any v after the &.
- When different pitches are tied with `&`, the note is not struck again; only the pitch changes at the join (it is not a gliding sound). BiNote calls this a slide. Removing the `&` makes them separate notes and changes how it plays.
- On iPad, turn on **MML keypad** (View → Input pads ▸) to type with an MML keypad instead of the on-screen keyboard.
- **Find and replace**: **Ctrl+F** finds, **Ctrl+H** replaces, and **F3** / **Shift+F3** go to the next / previous match. You can also search with match case, regexp or by word. Each editor holds one track, so the search stays inside the selected track's text. Pressing these outside the editor also goes to the selected track's editor. Replace all is undone with a single undo. A locked track can only be searched.
- **Following the text cursor**: when you move the text cursor in the editor (click, arrow keys, find), the play cursor goes to that spot, and if it is on a note, that note is selected and scrolled into view in the piano roll. During playback the playing position is not changed. The status bar shows the bar:beat of the text cursor, like "MML cursor 3:2".

### Tab (guitar tablature)

Switch with the Piano roll/Tab button (Alt+T). The tab gathers the tracks of the selected score and picks strings and frets automatically.

- Click on a string to place the cursor, then **type the fret number** (0 to 24; two digits in a row), move with the arrow keys, delete with Delete
- **There is one place** (from 1.1.0-beta.8). The time of the tab cursor is the piano roll's edit cursor (play cursor).
  - Clicking a tab cell or moving with the arrows makes that place the place for paste, insert bar, tempo, marker, time signature, split and move commands, and **Space plays from that place**.
  - Clicking the bar-number row or pausing (snapped to a tab cell) brings the tab cursor to that place on the same string.
  - If the place is off the grid (for example the end of a paste with l7), the first ← or → snaps to the neighbouring cell. ⏮ (to start) clears the place, so the cursor cell disappears
- When the cursor moved by keyboard or the fret pad goes off screen, the view scrolls with it (turn this on or off with View → Show ▸ → **Follow cursor**; on by default)
- Click the **bar number row** at the top to play from that spot (while playing, playback continues from there; clicking the play position again clears it), or drag it to set a loop, with a mouse (with a pen or finger, turn on the **Draw loop** button next to the loop button in the top bar first; it turns off after one range. Without it a drag only jumps to where you pressed, so a slipping pen no longer makes a loop. In the piano roll, the same button lets you drag the bar number row to set a loop).
  - The play position and loop are shared with the piano roll, so they stay when you switch views.
  - Assign a key to **Move play position to the edit cursor** in the key settings to move the play position to the tab cursor (no key by default)
- The bottom of the bar number row has **beat ticks** (long) and input-grid **cell ticks** (short, hidden when cells get too narrow).
  - No lines are drawn over the tab strings. The cell under the cursor shows as a faint vertical band across all strings and the volume lane below, so you can line up volume bars with the cursor (the volume lane also has faint beat lines).
  - On PC, hovering the mouse over the fretboard shows a faint dashed box on the cell and string a click would pick.
  - A click puts the cursor at the left edge of that cell (on a beat or cell tick)
- `+` / `-`: double / halve the cursor note (also sets the new-note length). On the fret pad, changing **New note** also changes the note at the cursor. Lengthening stops at the next note in the same track
- `.`: add or remove a dot on the selected notes, or with nothing selected on the cursor note (for tied notes, the one at the cursor), e.g. quarter ↔ dotted quarter. With no cursor note either, it applies to the new-note length. The fret pad has a **.** button at the end of the note length pad
- Typing a fret over an existing note changes only its pitch, not its length
- `L`: tie to the note right after with & · `(5)` slur · `5/7` slide. If nothing follows, adds the same pitch for the new-note length, tied (an eighth + L rings as a quarter)
- Chord notes at the same spot go into free tracks of the same score
- Choose the tuning (Standard, Drop D, DADGAD, Nashville, Baritone and more) and the capo in the **Tuning and capo** window, opened from the **tuning chip** at the right end of the toolbar ("Standard (EADGBE) · Capo 0").
  - The chip always shows the current tuning and capo, and its border is highlighted when the tuning is not standard, so you don't forget a Drop D left on.
  - When the toolbar is narrow, the chip moves into the ⋯ menu as **Tuning and capo…**.
  - The string names on the left of the tab (E B G D A E) follow the tuning, and when the capo is 1 or more, **Capo N** is written above them (1.1.0-beta.8)
- If you entered a tab under the wrong tuning, use **Retune…** in the Tuning and capo window. It keeps every string and fret number and changes the pitches to the new tuning (capo included). One undo restores the tuning too. For a songbook tuning marked "up 1/2 step", pick the same tuning with capo 1
- For a tuning not in the list, choose **Custom…** in the tuning box and set the open note and octave of each string.
  - String 1 is the highest string (top line of the tab); for strings tuned an octave up, as in Nashville tuning, just enter that octave.
  - You can load a preset and edit it, move every string at once with **All down a half step / All up a half step**, and change the number of strings (1-12).
  - A custom tuning is saved per score in the .mme file.
  - Use this for "down 1/2 step" tunings that a capo cannot make (for example partial Nashville baritone down a half step, A♭ D♭ G♭ B E♭ A♭).
  - To keep the tab numbers you already entered, choose **Custom** in **Retune…**
- **Draw · Select · Next|Stack · &** at the front of the toolbar are the same buttons as Select, Stack and & tie on the fret pad (pressing one shows the other pressed too), so on a PC you can also turn Select or Stack on with the mouse.
  - The **Next | Stack** switch picks where the cursor goes after you enter a note: **Next** (default) moves sideways by the note length like a melody line, and **Stack** stays put so changing strings stacks notes up and down at the same time (→ moves on; it is not chord-name input).
  - Hover a button to see its help. On a narrow screen Stack and & move into the ⋯ menu (1.1.0-beta.8)
- The zoom buttons are in the strip below the tab (next to the time scroll bar) on both PC and touch screens (from 1.1.0-beta.8; the top toolbar keeps only what you use for input). **Fit whole song** (⛶) fits the whole song on screen, and narrower/wider bars (⇆−/+) set the bar width
- Turn on Settings → Display → **Note volume numbers** to add a `v` row at the bottom of the fretboard (below the × marks) that shows the volume of the selected track's notes, with the same rules as the piano roll. Numbers of selected notes are shown darker. Turn it off to remove the row
- Use `A−` / `A+` to change the tab size (string spacing and text), and the **fretboard position** button next to them (⤒ / ↕ / ⤓) to place the fretboard at the top, middle, or bottom of the area when there is spare height.
  - Each click goes top → middle → bottom (middle by default), and the choice is remembered in this browser.
  - The same position is kept while the fret pad is open (within the height left above the pad), and the pad's top row has the same fretboard position button
- With several tracks, each number is tinted with its track color and numbers from other tracks are dimmed (turn off in Settings → Display → Track colors on tab numbers)
- On touch, use the **Tab fret pad**. Pick the length of new notes in **New note** at the top of the pad (Grid / l4 / l8 / triplets…, the same setting as New note in the toolbar). With "Advance after entering" on, the cursor moves on by that length
- Above the fret numbers is the **note length pad**, one row (Grid / 1 / 2 / 4 / 8 / 16 / 32 / 64; swipe sideways if it does not fit).
  - The pressed button is the new-note length, and a note at the cursor changes to it too.
  - Add a dot with the **.** button at the end of the row.
  - Triplet buttons (3, 6, 12, 24, 48) appear when you turn on Settings → Input → **Triplets on the note length pad**.
  - A button for your tuplet (for example 20) appears at the end when you turn on Settings → Input → **Tuplet on the note length pad**.
  - Settings → Input → **After tapping a fret on the tab pad** picks where the cursor goes: **Next slot** (default, by the entered length) or **Next string down (chord)** (same time, one string lower; stays put on the bottom string)
- Turn on View → Input pads ▸ → **Tab fret pad** to open the fret pad when you click the fretboard with a mouse too (when off, only touch and pen open it). The setting is remembered in this browser
- Close the pad with **×** at its top right (or Esc). To bring it back, tap a fretboard string again or press **Fret pad** in the toolbar under the tab. Without a cursor it goes to the first visible cell
- The event row at the top has two lanes, like the piano roll: **the upper lane is tempo, the lower lane is time signature and markers** (same order and colors as the piano roll).
  - **Double-click** the upper lane (long-press on touch or pen) to add a tempo there (even at the very start of the song where 4/4 sits, the upper lane adds a tempo); double-click an empty spot in the lower lane to add a marker.
  - On a tempo label it edits that tempo, and on a time signature label it edits the time signature (for a new time signature, edit a time signature label or use the **Meter** box in the toolbar).
  - `Alt+B` works too (at the tab cursor, otherwise the edit cursor or the start of the song).
  - Hovering over an empty spot shows the hint for that lane.
  - A **single click** on the event row moves the play position (dotted line) there, like the piano roll event row.
  - The event row has the same background as the bar number row, so it stands apart from the tab lines.
  - Pick its text size (10, 13 default, 16 or 20px) in Settings → Display → **Event row text (tab, piano roll)** (the piano roll event row follows it too).
  - The dialog that opens on double-click has tempo, time signature and marker rows together: tick several to add them all at that spot, untick an existing one to delete it (one undo step)
- The toolbar **Meter** field also changes the time signature from the bar containing the tab cursor (with no tab cursor, the play cursor's bar or the start of the song)
- Markers added in the piano roll show in the lower lane (a song has one set of markers, shared by both views). **Double-click** a marker label (long-press on touch or pen) to open the marker dialog and rename or delete it. Long names show only their first 12 characters followed by …; hover to see the full name
- **Selecting notes**: `Shift+←/→` widens or narrows a time range from the cursor slot and selects every note that starts inside it, on any string or track (a whole vertical column).
  - With the mouse, `Shift`+click (from the cursor to the clicked slot) or `Shift`+drag; `Ctrl+A` selects all notes of the tracks shown in the tab.
  - On touch, turn on **Select** in the fret pad and tap the fretboard to widen the range (tap it again or press Esc to turn it off).
  - Selected numbers are lightly tinted with the accent color; a click without `Shift`, the arrow keys or Esc clear the selection.
  - While notes are selected, `Shift+↑/↓` moves them up or down an octave as in the piano roll and keeps the selection so you can press it again (or whatever keys you set for the octave commands)
- The Edit menu and shortcuts work on selected notes as in the piano roll: delete (Delete), cut, copy, paste, length ×2/½ (`+`/`-`; lengthening stops before the next unselected note), octave and volume up/down, tie (`L`), split (Alt+S, at the tab cursor) and glue (Alt+G).
  - If an octave change makes a note unplayable on its string, the string is chosen again.
  - With nothing selected, Delete, `L` and `+`/`-` act on the cursor note as before.
  - Locked tracks are not changed and you are told
- **Copying and pasting chords**: copying in the tab keeps the split across tracks; pasting in the tab starts at the tab cursor (otherwise the original position) and puts the first layer in the first track, the next layer in the next track, and so on.
  - If a track already has overlapping notes, a free track is used, and tracks are added up to the score's track limit if needed.
  - If even one layer does not fit within the limit, nothing is pasted and you are told.
  - Pasting overlapping chord notes into the piano roll is refused with a message (one track holds one note at a time)

### Staff

With Labs on, the view buttons on the toolbar become **Piano roll · Tab · Staff** (a Labs feature). Choose Staff and the whole editing area shows the staff wrapped into lines like a printed score, and you can enter notes there too. Notes you enter go into the same song as the piano roll and tab. The details are in [chapter 12, Labs: Staff](#labs-staff).

1. Click a note or an empty spot of the track you want to write in to place the edit cursor.
2. Turn on **Note entry** (Alt+W) in the toolbar.
3. Pick the new-note length with digits **1-8** (1 whole, 2 half, 3 quarter, 4 eighth, 5 16th, 6 32nd, 7 eighth triplet, 8 16th triplet). Dot is `.`.
4. Press a note-name key **A-G** to enter a note of that length; the cursor moves on. The octave is the one closest to the note you just entered, and the note name follows that bar's key signature.
5. Fix the note you just entered with ↑↓ (a semitone, for accidentals) or Shift+↑↓ (an octave). **0** is a rest, **+** lengthens the note you just entered, and **Backspace** undoes one step.
6. When you are done, press Esc or click **Note entry** again to turn it off.

- **Chords**: during note entry, **Shift+A-G** stacks a chord note on the note you just entered. Chord notes go into empty tracks of the same score (the same rule as chords in the piano roll and tab).
- **Re-enter pitches** (Alt+E): keeps the rhythm and changes only the pitches, one after another, with A-G. Use it to fix a song imported from MIDI or one where you entered the rhythm first.
- **Input pad**: on iPad and phones, turning on note entry shows length buttons, rest, ♯ · ♭, 8va · 8vb and a two-octave on-screen keyboard under the staff. With a mouse, turn it on with **Input pad** in the toolbar.
- **MIDI keys**: with note entry on, notes go in at the cursor like step input in the piano roll. MIDI keyboard recording does not work in the staff; record in the piano roll.

### MIDI keys

Turn on File menu → **Connect MIDI keyboard** and connect a MIDI keyboard to use **step input**, one note at a time. Notes go at the play cursor (or the end of the selected track if there is none) with the **New note** length, and the input position moves on by that length. The time you hold a key is not recorded as the length.

- Keys held together are entered as one chord when you release one of them (they do not have to go down at exactly the same moment).
  - The highest note goes into the current track and the rest go, from high to low, into the following tracks of the same score (locked tracks are skipped).
  - If there are not enough following tracks, tracks are added up to the score's track limit; notes beyond the limit are not entered and you are told.
- While MIDI keys are on, number keys pick the new note length directly: **1–6** are whole, half, quarter, 8th, 16th and 32nd notes, **7** and **8** are 8th and 16th triplets, **0** is a rest (moves the cursor on by the new note length) and **.** toggles a dot. Number keys then change the new note length instead of the grid (not in text fields).
- The first time you turn on MIDI keys, BiNote asks once whether to use key velocity as v. You can change it later in Settings → Input → "Velocity → v".

> [!NOTE]
> We recommend Chrome or Edge on PC. MIDI keyboards do not work in Safari (Mac and iPad) or in other browsers on iPad.
