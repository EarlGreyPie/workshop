---
number: 13
title: Shortcuts
minutes: 3
version: 1.1.0-beta.8
source: EarlGreyPie/BiNote/docs/guide/en.md@beta
synced: 2026-12-10
---

<!-- 원본은 바이노트 저장소의 가이드북입니다. 여기서 직접 고치지 말고 scripts/sync-binote-guide.mjs 로 다시 가져오세요. -->

These are BiNote's default keys for the piano roll and elsewhere. You can change them in Settings → Shortcuts (Ctrl+/) or switch to the **MabiIcco compatible** key set. On Mac you can use Cmd instead of Ctrl.

While typing in the MML editor, only Ctrl/Alt combinations and F keys work as shortcuts. Of those, Ctrl+A, C, X, V and Length ×2 / ½ are used for text editing, and Ctrl+D (select the next same text) and Ctrl+←→ (jump by word) are the editor's own actions too. Shortcuts that change notes, tracks or events (Alt+S, G, B, M, L, P, Alt+↑↓ and so on) do not run. Saving, playback, undo, find and replace still work.

If you bound a key to another command yourself in the shortcut settings, that command keeps the key even when a new version makes it a new default key (for example Ctrl+D for Duplicate).

| Category | Key | What it does |
|---|---|---|
| File | Ctrl+O | Open file |
| | Ctrl+S | Save project |
| | Ctrl+Shift+S | Save as MabiIcco |
| | Ctrl+Alt+S | Save as 3MLE |
| Playback | Space | Play / pause |
| | F5 | Play |
| | Esc | Stop |
| | Home / End | Move the play cursor to the start / end of the song |
| | Ctrl+← / Ctrl+→ | Move the play cursor to the start of the previous / next bar (F4 / F6 in MabiIcco compatible) |
| Edit | Ctrl+Z / Ctrl+Y | Undo / Redo |
| | Ctrl+A | Select all notes in the current track (in the tab, all tracks shown) |
| | Shift+Home / Shift+End | Select all notes before / at and after the edit cursor (piano roll) |
| | Ctrl+C / X / V | Copy / cut / paste |
| | Ctrl+D | Duplicate the selected notes right after themselves |
| | Delete, Backspace | Delete selected notes |
| | Ctrl+] / Ctrl+[, + / - | Length ×2 / ½ (new-note length when nothing is selected) |
| | . | Add / remove dot (new-note length when nothing is selected) |
| | Alt+P | Transpose |
| | Alt+K | Toggle piano roll key lock |
| | Ctrl+F / Ctrl+H | Find / find and replace in the MML editor |
| | F3 / Shift+F3 | Find next / previous |
| Note | Shift+↑ / ↓ | Octave up / down |
| | Alt+↑ / ↓ | Volume up / down |
| | Alt+L | Tie or untie to the next note with & |
| | Alt+S | Split at the play cursor (in the tab, at the tab cursor) |
| | Alt+G | Glue touching notes of the same pitch |
| Events | Alt+B | Add or edit a tempo |
| | Alt+M | Add a marker |
| | Alt+N | Add a work note (Labs) |
| | T | Tap tempo (while the tap tempo bar is open) |
| | R | Start recording / stop and insert (while the MIDI keyboard recording bar is open) |
| Bars | Alt+I | Insert bar (at the cursor, or the song start if there is none) |
| | Alt+Shift+I | Delete bar |
| Track | PageUp / PageDown | Previous / next track |
| | Alt+Shift+↑ / ↓ | Move track up / down |
| Grid | 1 2 3 4 5 | 1/4 · 1/8 · 1/16 · 1/32 · 1/64 |
| | 6 7 8 | Triplets 1/12 · 1/24 · 1/48 |
| | Shift+] / Shift+[ | Grid ×2 (twice the cell, 1/16 → 1/8) / ½ (half the cell, 1/16 → 1/32). Triplet grids stay triplets |
| While MIDI keys are on | 1 2 3 4 5 6 | New note length: whole · half · quarter · 8th · 16th · 32nd (instead of the grid) |
| | 7 8 | 8th · 16th triplet |
| | 0 | Rest (moves the cursor by the new note length) |
| View | Alt+T | Piano roll / tab |
| | Alt+O | Horizontal / vertical roll |
| | Ctrl+/ | Shortcut settings |
| | Ctrl+/ (in the MML box) | Wrap or unwrap the selected text in a comment (Labs) |
| | Ctrl+K | Command search (Labs) |
