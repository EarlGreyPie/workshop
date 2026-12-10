---
# 원본은 바이노트 저장소 docs/guide/en.md (beta). 여기서 고치지 말고 scripts/sync-binote-guide.mjs 로 다시 가져오세요.
num: 11
title: "Saving and file formats"
heading: "11. Saving and file formats"
---
| Format | Menu | When |
|---|---|---|
| **Project .mme** | Save project (Ctrl+S) | **Recommended for keeping your work and moving it to another device.** Keeps fractional positions, track structure and editor state (older .mmlce files also open) |
| 3MLE .mml | Save as 3MLE (Ctrl+Alt+S) | To open in 3MLE. The default is CP949, and characters it lacks become ?, so save as UTF-8 if needed |
| MabiIcco .mmi | Save as MabiIcco (Ctrl+Shift+S) | To open in MabiIcco. In the save window you choose the tracks to export and preview how they are packed into MabiIcco tracks (melody, chord 1, chord 2 and song slots): tracks of each score with the same instrument and pan are packed three at a time, in order (Pack automatically). With **Pack by hand** you add and name MabiIcco tracks and choose which one each track goes into and the slot order. Opening an .mmi shows a matching window where you choose the BiNote score for each MabiIcco track (recommended: gather them in order into one score up to 6 chords). In both windows, "Don't ask next time" saves or imports with the recommended settings without the window; undo it in Settings → Save. You are told about notes that do not fit its grid (96 per quarter note). Opening an .mmi and saving it again keeps the song part, the song instrument, pan and track visibility, and tracks whose source you did not change keep your own notation and start position |
| MIDI .mid | Save as MIDI | For DAWs and similar. Instruments become GM programs, and bass drum and cymbal go on the drum channel. Extra soundpack instruments written only as a number (#42.3 etc.) get the GM program of the instrument found in the loaded pack, and pitches stay as written. Notes of different pitches tied with `&` are saved as separate notes in MIDI |
| WAV | Save as WAV | Renders the whole song with the current sound packs into an audio file (mute and solo as heard). Needs a sound pack |
| MML@ text | Export MML | For pasting into the game |

The title, author and memo you enter in Song → **Song info…** are saved in project, 3MLE and MabiIcco files (see Song info in section 5).

Just opening and saving a project (.mme) does not remove content this version does not know (information added by a newer BiNote); it is written back as it was. A file saved by a newer BiNote also opens, with a notice, if it says "this version may read it". Files that do not say so are not opened; reload the page to open them with the latest BiNote. Files saved by this version also open in 1.0.0-beta.32.

### Where files are saved

Set this in Settings → **Saving**.

- Chrome and Edge on a PC: the default is **Choose folder and name each time**. As when opening a file, a save dialog opens so you pick the folder and file name, and the next save starts in the folder you used last. For a WAV, press the **Save** button that appears once it is rendered.
- With this setting, once you save a project (.mme) (or open a project with **Open score**), the next save (Ctrl+S) writes straight to the same file without a dialog.
  - For an opened file, the first save asks once for permission to write.
  - To save to a new file, pick File → **Save as…** (you can give it a shortcut in the key settings).
  - If the file was moved or deleted and cannot be written, the save dialog opens again.
  - On iPad and Safari, browser limits mean every save goes through the share sheet or downloads.
- Chrome and Edge on a PC: pick **Save straight to a set folder** and choose a folder, and every saved file goes there without asking.
  - A file with the same name is overwritten, except that an unnamed new song is saved under a new name such as `new project 2` and keeps that name for later saves.
  - After the browser restarts, the first save may ask you to allow the folder again.
  - Pick **Downloads folder** to save through browser downloads.
- iPad and iPhone: with **Save through the share sheet** (on by default), saving opens the share sheet. Use "Save to Files" to pick a folder, or send the file straight to an app such as Google Drive.
- Other browsers (Firefox and so on) save to the Downloads folder.

What a project (.mme) includes and does not include:

- Included: the scores, editor state, and the **file names and alignment values** (offset, key positions and so on) of the original and background video
- Not included: sound packs, the original audio or video **files themselves**, app settings such as theme and language

To continue on another device, prepare the sound packs and the original and video files separately.

- If you pick an original or video with the same name again, the saved alignment values are loaded.
- Opening another song (score or project) closes the previous song's original and background video.
- If the project you open records an original or video with the same name as the one now open, it stays open and that project's alignment values are applied right away.
- A song made by transcribing the loaded original with **Transcribe from audio** also keeps the original and video.
- Removing an original or video you picked by mistake keeps the alignment values recorded in the song for the original file.

### Autosave

The song you are editing is kept in this browser automatically (latest 10). After a reload or closing the tab, open it from the start screen or from File → **Restore recent work**.

- If autosave fails several times in a row, **Not autosaved** appears in the status bar.
  - Use **Try again** to save again, or **Save as .mme** to keep it in a file.
  - The badge goes away once an autosave succeeds.
  - If it fails because storage is full, the badge appears right away and shows how much space this site uses and how much is left.
  - Removing sound packs you don't use frees space.
  - You can also see used and remaining space in Settings → Sound packs.
- If the same work is open in another tab, it shows as **Open in another tab** in the recent work list. Restoring it opens a copy, so the two tabs do not overwrite each other. The copy asks for a file name the first time you save.
- If an error happens while drawing part of the screen (piano roll, tab, staff or a window), the whole app does not freeze.
  - That spot shows a notice with **Rebuild view** and **Copy diagnostics** buttons (windows and the staff also have **Close**), and the song you are editing is autosaved right away.
  - If an unexpected error happens, BiNote autosaves right away and tells you whether it worked and why.
  - If it keeps happening, please report it with the diagnostics (section 16).
- Work autosaved by earlier versions still shows up and can be restored.

> [!WARNING]
> Autosave is **for temporary recovery only**. It can disappear if you clear browser data or space runs low. Always **save songs you want to keep as .mme**. On iPad, we recommend keeping them in the Files app.

### New versions

When a new version is out, a "A new version is ready" bar appears.

- Click **Reload** and BiNote waits for the autosave of your current song to finish, then switches to the new version.
- If the autosave fails, it does not switch and tells you with **Not autosaved** in the status bar; in that case save as a project (.mme) and click again.
- For important work, saving as .mme before clicking is safer.
- You can also close the notice and keep working.

The app checks for a new version each time it opens, and if it stays open for a long time it checks again at most once an hour when you come back to the window. To check right away, open **?** → **About BiNote** in the top bar and press **Check for updates**.
