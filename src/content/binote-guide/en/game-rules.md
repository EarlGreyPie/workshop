---
number: 2
title: Game rules to know first
minutes: 2
version: 1.1.0-beta.8
source: EarlGreyPie/BiNote/docs/guide/en.md@beta
synced: 2026-12-10
---

<!-- 원본은 바이노트 저장소의 가이드북입니다. 여기서 직접 고치지 말고 scripts/sync-binote-guide.mjs 로 다시 가져오세요. -->

BiNote checks and exports scores to fit the limits of Mabinogi Mobile. The terms below mean the same thing on screen and in this guide.

| Term | Meaning |
|---|---|
| **Score** | What you paste into the game at once. One `MML@track1,track2,…;` |
| **Track** | One line in a score (melody, chord 1–5). A track plays one note at a time |
| **Player** | Someone who plays one instrument within a score. One score can have several players |
| **Score book** | Splitting a long song into several scores that play one after another |

Game limits:

- **Up to 6 tracks** per score. The first player has 1–3 tracks, and each later player has 1 track (3+1+1+1, 2+1+1+1+1 and 1×6 work; 2+2+2 and 3+3 do not)
- **Music box and gramophone** take 3 tracks per score. For 6-note chords, split into two 3-track scores and play them at the same time (each paste holds all 6 tracks in a different order: the game plays only the first 3, but takes length and tempo from all 6, so the boxes stay in sync). Tracks with their own instrument can't stay in a music box score and move to a new score
- **2400 characters** per track
- **Tempo is read separately for each score.** That is why BiNote writes the tempo into every score when you put a song in the game
- Tempo t32–t255, note length 1–64 (up to one dot; the dot works even on the 64th, so `64.` = 3/128 is allowed), volume v0–v15 (v0 is silent)
- Each instrument has a fixed range of pitches it can sound. Notes outside it raise no error; they are moved by octaves into the range. This guide calls this **range folding**
- In a score book, there is a gap of about 1 second when moving to the next score

These limits are BiNote's current check values, measured on the Korean server (as of October 2026). Switching the display language to Japanese or Chinese does not change them, and they do not describe the limits of other servers. Some items, such as what happens when tracks of the same player overlap on the same note, have not been fully measured yet.
