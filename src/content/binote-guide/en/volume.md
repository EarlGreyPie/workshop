---
number: 7
title: Shaping volume (v)
minutes: 1
version: 1.1.0-beta.8
source: EarlGreyPie/BiNote/docs/guide/en.md@beta
synced: 2026-12-10
---

<!-- 원본은 바이노트 저장소의 가이드북입니다. 여기서 직접 고치지 말고 scripts/sync-binote-guide.mjs 로 다시 가져오세요. -->

## Input v

**Input v** in the toolbar is the volume for new notes. "Inherit" follows the v of the previous note. When notes are selected, it becomes **Selected v** and changes them all at once.

## Volume lane

The **Volume (v)** strip at the bottom of the piano roll is the volume lane. If it is hidden, open it with the **Volume ▲** button in the corner by the keyboard strip. Each bar is one group of notes tied with `&`, and the numbers on the right are the v scale.

- **Brush**: sets the v of each bar you drag over to that height.
- **Line** (or Shift+drag): changes v along a straight line from where you press to where you release.
- If notes are selected, only those notes change.
- **On several tracks at once**: Ctrl+click tracks in the track list to add them. On touch, long-press a track and choose **Also draw volume on this track**, or tap **Volume ▾** on the lane (**n tracks** once several are in) and check the tracks. The melody track gets the drawn value as is, and the other tracks get the offsets set for the top, middle and bottom positions. Without a melody mark, the first track of the score is the melody.
- Make the lane thin, large or hidden. Drag the handle above the lane to any height (dragging from the thin strip works too), and double-click it to switch between thin and large. You can also pick the height in Settings → Display → **Volume lane**. A taller lane makes drawing with a pen easier.
