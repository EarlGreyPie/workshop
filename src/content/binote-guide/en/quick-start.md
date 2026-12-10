---
# 원본은 바이노트 저장소 docs/guide/en.md (beta). 여기서 고치지 말고 scripts/sync-binote-guide.mjs 로 다시 가져오세요.
num: 0
title: "Quick guide"
heading: "0. Quick guide"
---
If you are new, this chapter alone gets you one score ready for the game. Buttons are named by their **names**, not by where they sit on screen, so the steps stay right even if the layout changes.

1. **New score**: on the start screen, click **New score** (while editing, File → New score). You start with one piano score and one empty track. More → chapter 1
2. **Enter notes**: click an empty cell in the piano roll to add a note. To write text instead, type `t120o4l4v8cdefgab>c` into the MML editor. More → chapter 4
3. **Listen**: press **Play** (Space). If there is no sound, press **Get basic sound** in the notice that appears, or add a sound pack. You can edit and export without sound. More → chapter 1, Sound packs
4. **Change the instrument**: pick it in the instrument box on the score row of the structure list, or use **Score instrument…** in the track menu (⋯). For one track only, use **Track instrument…**. More → chapter 3, Track panel
5. **Add tracks and scores**: a track plays one note at a time, so chord and accompaniment lines go into added **tracks**.
   - Another instrument (another player) is an added **score**.
   - Use the `+` button at the end of the track strip or in the structure list, or Song → **Add track** / **Add score…**.
   - When a score is full (6 tracks, 3 for music box and gramophone), BiNote asks whether to add a new score.
   - More → chapters 2 and 3
6. **Save**: File → **Save project** (Ctrl+S) saves a `.mme` file. Your work is also kept automatically, but save songs you want to keep as files. More → chapter 11
7. **Export as MML**: in File → **Export MML…**, check the tracks to put in, click **Copy selected tracks**, and paste into an empty score in the game. One paste holds up to 6 tracks. More → chapter 9

When opening with **Paste MML@**, use the full game format, such as `MML@t120o4l4v8cdefgab>c;`.

### Find by what you want to do

| To do this | Look here | Chapter |
|---|---|---|
| Add a track | `+` at the end of the track strip, `+ Track` in the structure list, Song → Add track, track menu → Add track below | 3 |
| Add a score (another instrument) | `+` → Add score…, `+ Score` in the structure list, Song → Add score… | 3 |
| Change the instrument | Instrument box on the score row of the structure list, track menu → Score instrument… / Track instrument… | 3 |
| Edit or delete notes | Select and drag in the piano roll, Edit → Edit notes ▸ | 5 |
| Change the tempo | Event row, Song → Tempo ▸ | 6 |
| Change the time signature | Song → Bars & time signature ▸ → Change time signature | 6 |
| Shape volume (v) | Volume lane, Song → Change all at once ▸ → Adjust volume | 7 |
| Transpose | Song → Change all at once ▸ → Transpose (Alt+P) | 5 |
| Undo | Edit → Undo (Ctrl+Z) | 5 |
| Transcribe along with an original | File → Import ▸ → Load original | 8 |
| Put it into the game | File → Export MML… | 9 |
| Cut the character count | Song → Fit the character limit ▸ | 9 |
| Import MIDI | File → Open score (.mid) | 10 |
| Open or save 3MLE / MabiIcco files | File → Open score, File → Save in another format ▸ | 11 |
| Change shortcuts | ? → Shortcuts (Ctrl+/) | 13 |
| Use on iPad or phone | | 14 |

### Glossary

| Term | Meaning |
|---|---|
| **Score** | What you paste into the game at once (one `MML@…;`). Usually one instrument, holding up to 6 tracks (3 for music box and gramophone) |
| **Track** | One line in a score. It plays one note at a time, so chords are split across several tracks |
| **Score book** | A long song split into several scores played one after another |
| **Sound pack** | Instrument sound files used for preview. Without one, you can download the basic sound |
| **MML@** | The text format you paste into the game: `MML@track1,track2,…;` |

The game rules are in chapter 2.

### Follow along with example songs (Labs)

In the **Tutorial** card on the start screen (or **?** → **Tutorial…** while a song is open), **Practice with example songs** groups the songs by view (**Piano roll** and **Tab**).

- Click a song to open the example in that view, and the step bar under the top bar guides you one step at a time.
- To open an example without the walkthrough, use **?** → **Example songs**.
- Examples always open as a new untitled song, so the original stays as it is.

- The song opens in its "before practice" state, and the memo line above the bar numbers says what to do at each station. Each station tries one technique tool.
- The step bar adds ✓ and moves on when one more thing made with that tool appears in the song. You can skip steps or try other settings.
- The last step is to compare with **Finished** in Labs → Versions & templates ▸ → **Versions…** and listen. Finished is the song with every tool applied using the settings in the step text.
- **Model score band** (Labs): when you open an example song, the finished version shows a few bars at a time in a band under the piano roll or tab and follows the cursor.
  - If you closed it, reopen it with Labs → Versions & templates ▸ → **Model score band**.
  - When the screen is small and the band starts folded, a walkthrough step about bars outlines the unfold button (▴) (1.1.0-beta.9).
  - The staff view shows no band, since the score itself is already a staff.

| Example | Input | Stations |
|---|---|---|
| Ode to Joy (piano, about 30 s) | Roll, MML | Entering notes (bars 5-8), adding a track, ties |
| Turkish March (piano, about 30 s) | Roll | Cut short (left hand, bars 1-15), grace notes (bars 5-7), trill (bar 15), rolled chords (left hand bars 17-24, right hand bars 25-26), tremolo (bar 28) |
| Danny Boy (guitar, about 45 s) | Tab | Bend (bar 1), grace note (bar 5), ghost notes (bass beat 4), slide (bar 10), mute (bass, bars 11-12), rolled chord (bar 15), harmonics (bars 17-20) |

Danny Boy is slow, so it is written in double lengths (4/4 t120 = real t60). The sources and arrangement notes of the example songs are in [Example song sources](../samples/README.md) (Korean).
