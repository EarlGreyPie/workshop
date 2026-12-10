---
# 원본은 바이노트 저장소 docs/guide/en.md (beta). 여기서 고치지 말고 scripts/sync-binote-guide.mjs 로 다시 가져오세요.
num: 3
title: "A tour of the screen"
heading: "3. A tour of the screen"
---
```
┌ Top bar: File · Edit · Song · View · Undo · Play · Play options · Volume · Help (?) · Settings ┐
├ Toolbar: Piano roll/Tab/Staff · Tools · Bars · Grid · New note · Input v · Key lock … Layer (tab: tuning chip) · ⋯     ┤
├ Work area: Piano roll (or Tab)  │  Track panel (structure list + MML editor)                  ┤
└ Status bar: Selected track · Characters · MML cursor · Checks · Sound packs · Help              ┘
```

### Menus

| Menu | Contents |
|---|---|
| File | New score, Open score, Paste MML@, Restore recent work, **Import ▸** (Load original, Load background video), Save as project (.mme) and Save as, **Save in another format ▸** (3MLE, MabiIcco, MIDI, WAV), Export MML, Add sound pack, Connect MIDI keyboard |
| Edit | Undo and Redo, delete, Cut, Copy, paste, Paste in place, Duplicate notes, **Select ▸** (Select all, Select all tracks in range, select all notes before / at and after the edit cursor, Click other tracks' notes to switch), **Edit notes ▸** (Length ×2 and ½, dot, volume and octave up/down, tie, split, glue), **Techniques & ornaments ▸** (Arpeggio, Slide, Grace notes, Trill / tremolo, Restore original and Edit again, Recognize as arpeggio) |
| Song | Song info, Add track, Add score…, **Change all at once ▸** (Transpose, Fit to key signature, Adjust volume, Chord attenuation), **Bars & time signature ▸** (Change time signature, Insert bar, Delete bar, Delete bars), **Tempo ▸** (Tap tempo, Clear tempos, Change all tempos, Gradual tempo, Copy tempo to every score), **Tracks & scores ▸** (Split / merge tracks), **Checks ▸** (Song checks, Find off-beat lengths, Fold review, Restore tuplets), **Fit the character limit ▸** (Distribute chords, Merge chords and Split into score books open that tab of the Fit the character limit window; Tidy MML text) |
| View | Piano roll/Tab, **Layout ▸** (Panel below/beside, Side by side, Vertical roll, 1–4 editors), **Show ▸** (Events, Show score book cuts, Mark stop position in MML, Follow cursor), **Panels ▸** (Note list), **Input pads ▸** (MML keypad, Tab fret pad), **Language ▸** |
| Labs | Only while Labs is on (chapter 12). **Techniques & ornaments ▸**, **Tempo ▸**, **Select & fix ▸**, **Record ▸**, **Import & export ▸**, **Versions & templates ▸**, Staff and Staff view, **Work notes ▸** (Work notes, Add note, Note row), **Game ▸** and **Import as game ▸** |

A row with ▸ is a submenu. Press it to open it.

- On a PC it opens to the side, and hovering also opens it.
- On iPad or a narrow screen the same panel changes to the submenu; the ‹ row at the top goes back.
- With the keyboard, press ↓ on a menu button to enter, ↑↓ to choose, → (or Enter) to open and ← to close.
- Shortcuts work the same even when the item is in a submenu.
- The menus are grouped by kind into submenus; the shortcut table is in the ? menu.
- Lab features live only in the Labs menu and move to the menu of their kind once they become regular features.
- Light keys while playing, Light selected keys and Track colors are in Settings.

### Playback

The gauge button next to the playback buttons in the top bar (Back to start, Play, Stop, Loop) is the **Metronome, count-in and speed** menu. Your choices are remembered in this browser (all off and 100% by default). When the speed is not 100%, it shows next to the button, like 75%.

- **Metronome**: clicks on every beat while playing. The first beat of a bar is a higher click. Turning it on or off during playback takes effect at once.
- **One-bar count-in**: when you start playing from a stop, it counts one bar before starting. Even if you start in the middle of a beat, the clicks fall on the song's beats. It does not count when you move during playback.
- **Playback speed** (100 · 90 · 75 · 60 · 50%): the original, the MML and the background video slow down together. The original drops in pitch like tape (75% ≈ 5 semitones, 50% = one octave). The song's tempo does not change. While the tap tempo bar is open, that bar's speed is used.

You can also move the play cursor with the keyboard.

- **Home** goes to the start of the song, **End** to the end (the end of the note that ends last), and **Ctrl+←/→** to the start of the previous / next bar (F4/F6 in the MabiIcco compatible key set).
- Bars are counted following time signature changes.
- Pressing them during playback continues playing from there, and pressing previous bar repeatedly keeps going back.
- In tab view the tab cursor moves too. While you type in the MML editor, Home, End and Ctrl+←→ move the text cursor.

### Track panel

- **Structure list**: shows scores, then the tracks in each. Only the score with the selected track is open; click a score row to fold or unfold it.
- **Adding tracks and scores**: each open score has a `+ Track` button below its last track, and `+ Score` sits at the end of the list.
  - With the panel below the roll, use the `+` at the end of the track strip above the editor.
  - The track menu (⋯, right-click, long press) has **Add track below** on track rows and **Add track to this score** / **Add score…** on score rows, and the Song menu has **Add track** / **Add score…**.
  - If the score you add to already holds its limit, BiNote asks you to choose **Add new score** (same instrument) or **Add anyway** (the extra track moves to the next score).
  - Neither command has a default key; you can set one in Shortcuts.
- **Track rows**: M (mute) and S (solo), a character-count bar, an eye (hide in roll), a lock and a ⋯ menu (Move up, Move down, Duplicate track, Add track below, Move to another score, Move to a new score / Copy to a new score, Hide in roll). A track with MML checks shows a red dot and the count next to its name.
- **Muting many tracks**: use **Mute all tracks**, **Unmute all tracks** (clears mute and solo) or **Unmute only this track** in the ⋯ menu, or Shift+click M on a PC.
- **Character count**: the track character count is the **count when exported (the text that goes into the game)**. Comments, line breaks, spaces and repeated v·l are dropped on export, so it can be shorter than the editor text; when they differ, the editor header also shows the source count. It turns red only when the exported count is over the limit.
- Double-click a name to rename it (Enter to confirm, Esc to cancel).
- Drag a track to reorder it or move it to another score. With a mouse, press and drag a track row in the structure list or a track button on the track strip above the editor; with a finger or pen, drag the handle on the left of the row (Esc cancels while dragging). On touch, long-press a track to open its menu.
- **Track color**: right-click a track (long-press on touch) → **Track color…** and pick one of 12 colors or any other color to fix it to that track. The color follows the track when you reorder it or move it to another score, and it is saved in the file. **Fix current color** keeps the color shown now; **Unfix color** goes back to the track color setting. Fixed tracks show (fixed) in the menu.
- **Track color mode**: Settings → Display → Track colors defaults to **Fixed per track**, so a track keeps the color it first got when you reorder it or move it to another score.
  - A new track gets a color its score isn't using yet.
  - A song saved earlier gets the colors it used to show (by position in score) the first time you open it.
  - To color by position again, pick **By position in score** or **Hue per score** (these change colors when you reorder tracks).
- **MML editor**: edits the MML text of the selected track. Syntax errors and game limit problems are underlined; hover over an underline to see the details.
- Move the panel with the **Horizontal | Vertical** buttons on the right of the toolbar (left of Layer). **Horizontal** puts it beside the roll (for mouse and touch), **Vertical** puts it below the roll (3MLE style, for keyboard use). This is the same as Panel below/beside in View → Layout ▸. Drag the border to resize it.
- View → Layout ▸ → **N editors** (1–4, maximum set in Settings → Display) stacks several MML editors in the track panel so you can see several tracks' text at once.
  - The top one shows the selected track; a track you Alt+click in the list or track strip opens in the lower editor that was changed longest ago (with one editor, a second one is added).
  - The same track never opens in two editors, and each lower editor closes with its ×.

### Status bar

- Selected track, characters / limit
- **MML cursor 3:2**: bar:beat where the MML editor's text cursor is (when the editor has a cursor).
- **Not autosaved**: appears only when autosave is not working. You can press [Try again] or [Save as .mme] (see Autosave in section 11).
- **Checks N**: check results for the whole song. Click to expand, then use "Go there" to jump to a problem. It has a red background if there are errors, a yellow background if there are only warnings, and just an outline if there are only notes.
- Number of sound packs and instruments
- **Help**: a summary of piano roll and tab controls

### Using a keyboard or screen reader

Menus, dialogs and the structure list all work from the keyboard (menus with ↑↓, Enter and Esc; move between structure list rows with Tab and open a row menu with the Menu key or Shift+F10). The piano roll is a drawn canvas, so notes can't be edited with a screen reader there. Edit the text in the **MML editor** instead, and use View → Panels ▸ → **Note list** to pick notes with ↑↓ and change them with shortcuts.
