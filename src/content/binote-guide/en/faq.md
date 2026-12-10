---
number: 15
title: Frequently asked questions
minutes: 3
version: 1.1.0-beta.8
source: EarlGreyPie/BiNote/docs/guide/en.md@beta
synced: 2026-12-10
---

<!-- 원본은 바이노트 저장소의 가이드북입니다. 여기서 직접 고치지 말고 scripts/sync-binote-guide.mjs 로 다시 가져오세요. -->

**Where do I add tracks and scores?**
Any of these works: the `+ Track` / `+ Score` buttons in the structure list, the `+` at the end of the track strip above the editor, **Add track below** in the track menu, or **Add track** / **Add score…** in the Song menu (chapter 3, Track panel).

**It looks complicated. Where do I start?**
Follow just the seven steps of [chapter 0, Quick guide](/binote/en/guide/quick-start/). Find other features when you need them in the [Find by what you want to do](/binote/en/guide/quick-start/#find-by-what-you-want-to-do) table.

**There is no sound.**
Check the status bar to see whether a sound pack is added. If "Instruments not found in any sound pack" appears, add a pack that has that instrument. If another pack's sound is used first, change the order with ▲▼ in the sound pack list in Settings. On iPhone and iPad, also check the silent switch.

**I get an error when I paste into the game.**
Check the error and warning counts in the Export MML window, then find and fix the spots with Checks in the status bar. Also make sure each paste holds one MML@ text.

**The preview sounds different from the game.**
The preview plays with the sounds of the sound packs you added and BiNote's own playback. Depending on the pack and how instruments are mapped, it can sound different from the game. Check range folding (gray notes) and long notes whose sample runs out in the check results.

**The character count keeps going over.**
In the Song menu → Fit the character limit window, try Distribute chords → Split into score books, in that order (section 9). Tidy MML text does not reduce the in-game character count.

**My work disappeared.**
Look in File → Restore recent work. Work open in another tab shows as "Open in another tab" and opens as a copy. If **Not autosaved** shows in the status bar, autosave is not working, so save as .mme right away. On iPad and iPhone, autosaves of home screen apps and Safari tabs are not visible to each other. If the site address differs (for example a test address and the official address), storage differs too, and autosaves do not carry over. Save songs you want to keep as .mme.

**Part of the screen changed to "Something went wrong while drawing this part of the screen".**
Your song is unchanged and is autosaved right away. Press **Rebuild view**. If it keeps happening, please report it with the text copied by **Copy diagnostics** (section 16).

**It says the project was saved by a newer BiNote and cannot be opened.**
Reload the page to open it with the latest BiNote. Even a file from a newer version opens, with a notice, if it says "this version may read it" (section 11).

**Characters became ? after saving as 3MLE.**
Those characters are not in 3MLE's default encoding (CP949). Save as UTF-8 or change the name.

**I get an error when opening in MabiIcco.**
If some notes do not fit the MabiIcco grid (96 per quarter note), BiNote tells you when saving. Adjust those notes' lengths to fit the grid.

**Tuplets drift in a song saved for MabiIcco.**
MabiIcco counts a quarter note as 96 ticks, so tuplets that don't fit them, such as 5-, 7- or 9-tuplets, come a little earlier with every note. Saving again in MabiIcco also rewrites the lengths to the drifted values (`l36` → `l38`, and so on), and that text drifts in the game too. Triplets (`l12`, `l24`) are fine. 3MLE also counts a quarter note as 960 ticks, so such tuplets drift very slightly there too, and BiNote tells you when saving as 3MLE. Copy the text for the game from BiNote, and open files saved in MabiIcco in BiNote and fix them with **Find off-beat lengths**.
