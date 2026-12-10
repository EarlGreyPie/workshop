---
# 원본은 바이노트 저장소 docs/guide/en.md (beta). 여기서 고치지 말고 scripts/sync-binote-guide.mjs 로 다시 가져오세요.
num: 1
title: "Getting started"
heading: "1. Getting started"
---
### Opening BiNote

Open the BiNote site in a web browser (Chrome, Edge or Safari). Nothing needs to be installed. On your first visit the browser downloads all app files, and after that BiNote opens without an internet connection. If you plan to use it offline, turn off the network once and check that it still opens. This guide is an online document, so it does not open offline.

If you use BiNote often, we recommend **adding it to your home screen (installing the app)**.

- Chrome or Edge on PC: the install icon at the right of the address bar
- Safari on iPad or iPhone: Share → Add to Home Screen
- Chrome on Android: ⋮ → Add to Home screen (Install app)

Once installed, the app can open files directly.

- App installed in Chrome or Edge on PC: open .mme, .mml, .mmi and .mid files from File Explorer and the like with **Open with BiNote** (the "Open with" app). Each file opens in a new window.
- App installed on Android: BiNote appears in other apps' **Share** menu. Share MML@ text or a score or audio file, and it opens right away in BiNote.

Whether the installed app and a browser tab share storage (sound packs, autosaves) depends on the device.

- PC and Android: they share it if they use the same browser, the same profile and the same address.
- iPhone and iPad: a home screen app has storage separate from Safari tabs. You need to add your sound packs again in the home screen app, and songs autosaved in a tab do not show up there.

To move your work to another device or browser, save it as a project (.mme) file and open that file.

### Start screen

When no song is open, the start screen shows three buttons.

| Button | What it does |
|---|---|
| New score | Starts with one piano score and one empty track (t120, 4/4) |
| Open score | Opens 3MLE (.mml), MabiIcco (.mmi), MIDI (.mid) or BiNote project (.mme) files |
| Paste MML@ | Opens score text in the in-game `MML@…;` format. Pressing Ctrl+V outside the editors also opens it |

If you were editing a song, a **Recent work** list appears below the buttons. You can bring a song back from here even after reloading or closing the tab.

The **Guide** link below the start screen buttons opens this guide. While editing, open it from the ? menu.

**With Labs on (on from the start in the beta)** the start screen has a new look.

- The three buttons at the top are **New score** · **Open** (opens the file picker right away) · **Recent work** (scrolls down to the list and flashes it once).
- Below them, the **What you can open** card lists files and MML@ text (with a **Paste MML@** link), and the **Labs** card lists MusicXML and audio (with a **Transcribe from audio** link).
- With no sound pack, the **Sound** card offers **Get basic sound** · **Add sound pack**.
- **Quick guide** in the links row jumps to chapter 0 of this guide.

### Dropping files

Drag a file anywhere onto the BiNote window and it opens right away. While you drag, a hint covers the whole window.

- Scores (.mme, .mml, .mmi, .mid, .musicxml) open the same way as Open score. Source audio and video load as the original, and sound packs (.dls, .sf2, .sf3) are added as sound packs.
- You can drop one score and one original together. The original fit values saved in the project (offset and so on) are used for the dropped original. If you drop two or more scores or originals, only the first one opens and you are told which files were not opened. Sound packs are all added.
- If the song has edits not saved as a project, BiNote first asks whether to close the current score.
- Dropping MML@ text outside the editors opens the **Paste MML@** window.

### Paste MML@

Paste in-game `MML@…;` text to open it. At the bottom of the window, **Open as new song** opens it as a new song and **Add to current song** adds its scores to the current song.

- If the text has several scores, choose **One player per score** or **Join as books**. One player per score makes each score a player, and they all play together. Join as books treats them as score book volumes of one player (book 1, book 2…) and joins them in order, leaving the same gap the game rests when it moves to the next book. Characters are counted per book.
- If the line right above a score has an instrument name or a book label such as "Vol. 2", "Book 3", "2권" or "(1/3)", BiNote reads it to fill in the player name, instrument and book order.
  - You can change each player's instrument; without such a line, the instrument you picked is used.
  - When joining as books, scores whose names are the same once the book label is removed become one player (a score placed right after another with no line above it joins the previous score's player).
- **Overwrite current track**: replaces the MML text of the currently selected track with one track from the text (pick it if there are several). You can undo it, and it cannot be used on a locked track.

### Sound packs

**You can edit without a sound pack.** To hear sound, add a sound pack (.dls, .sf2, .sf3). Mabinogi sound packs are Nexon assets and are not included in BiNote, so you need to get one separately.

- To add one: Settings (⚙) → Sound packs → Add sound pack, or click "No sound pack" in the status bar
- If you add several, **packs higher in the list are used first**. The pack you add first goes on top. Use the ▲▼ buttons next to a pack to change the order; the order is kept the next time you open the app.
- Instruments written only as a MabiIcco number (e.g. `#40.3`) are looked up only in the pack matching their `.2`/`.3` suffix (recognised by file name), regardless of order.
  - Because the same number can be a different instrument in another pack, they are reported as not found instead of borrowing another pack's number.
  - Named instruments such as the harp (`24.2`) use the matching pack first and fall back to the same instrument in another pack.
- **You can pick the pack each track plays with.** In the track editor header, the pack picker next to the instrument picker (shown when two or more packs are loaded) makes that track (or its score, if the track has no own instrument) play with the chosen pack.
  - The default is **Auto (top pack first)**. If the chosen pack isn't loaded, the top pack is used instead and the picker shows "(missing)" after the pack name.
  - The song keeps the chosen pack name, so adding that pack again plays it with that pack.
  - Picking a `.2`/`.3` pack also puts that pack number into the instrument number when saving for MabiIcco.
- Instruments whose number carries a `.2`/`.3` pack suffix show it after the name, like **Harp(24.2)**, in the track editor's instrument picker, the score chips in the track strip, and the not-found instrument notice. Base instruments show the name only.
- Added packs are stored in this browser and loaded automatically next time. Files are never sent to a server.
- If a pack lacks an instrument, BiNote shows "Instruments not found in any sound pack".

#### Basic sound

When you have no soundpack, you can use the free **basic sound** (about 0.9 MB). **It is not the game's sound.** The piano (Salamander Grand Piano) and guitar (Martin HD28) are free public samples; the other instruments are tones BiNote synthesizes to sound roughly alike.

- To get it: press **Get basic sound** in the notice that appears when you press Play without a soundpack, on the start screen, or at the bottom of Settings (⚙) → Sound packs. It isn't downloaded when you install the app, only once when you press the button.
- The basic sound is saved in this browser, so after that it works offline. In Settings you can turn off **Use basic sound** or **Delete** the saved copy.
- **Your soundpacks always come first.** The basic sound stays at the bottom of the list, and only instruments missing from your packs play with it. Those tracks show "basic sound" after the instrument name, and the notice area lists them.
- Instruments written only as a Mabiicco number (e.g. `#40.3`) don't use the basic sound and stay unresolved, because the number alone doesn't tell which instrument it is.
- A WAV saved with the basic sound also differs from the game. MML, MIDI and Mabiicco export and the score checks are the same with or without it.
- If you load a downloaded basic sound file (`binote-basic.sf3` or `binote-basic.dls`) as a sound pack, it is not added as a pack; the app's basic sound is turned on instead (it is recognised by the name inside the file, even if you rename it). So the basic sound always stays behind your other sound packs.
- **Using it in other programs** (1.1.0-beta.9): the basic sound is released separately from the program under **CC BY 4.0**.
  - With credit, other programs may load it or modify it.
  - A **DLS version** of the same sound (`binote-basic.dls`, about 13 MB) is at https://binote.pages.dev/sounds/binote-basic.dls for programs that read DLS.
  - In both files, notes outside an instrument's range fold by octaves into the range, as in the game.
  - It is not the game's sound, and it is a different file from DLS packs made from the game's sounds.
- Credits and licences are in the About BiNote window (press the basic sound credit line to open `sounds/LICENSE.txt`) and `licenses/third-party.txt`.
