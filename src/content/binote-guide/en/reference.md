---
number: 8
title: Transcribing from the original or a video
minutes: 4
version: 1.1.0-beta.8
source: EarlGreyPie/BiNote/docs/guide/en.md@beta
synced: 2026-12-10
---

<!-- 원본은 바이노트 저장소의 가이드북입니다. 여기서 직접 고치지 말고 scripts/sync-binote-guide.mjs 로 다시 가져오세요. -->

## Original

Toolbar ⋯ → **Original…** (or File → Import ▸ → **Load original…**): pick an audio or video file to play along with the score. The file stays on this device and is never sent to a server.

- **Offset (ms)**: + if the original is later. Lines up the start.
- **Original volume**: the volume of the original
- **Waveform**: shows the original's waveform under the bar-number row of the roll, aligned to song time.
  - Click the waveform to jump there.
  - **Drag a bar line** on the waveform onto a beat of the original to change the tempo so that bar lands there.
  - Drag an empty part of the waveform to slide the original back and forth, changing the offset.
  - Turn on **Lock original** in the original's bar and dragging the waveform no longer moves the original (a press only jumps there); the offset box and ± buttons are locked too. Dragging bar lines to fit the tempo still works. Remembered in this browser.
  - The Tab view shows the same waveform strip under the tempo/meter row. Click it to jump there, or drag an empty part to slide the original (it is hidden while the fret pad is open, to leave room for the fretboard).

## Background video

Toolbar ⋯ → **Background video…** (or File → Import ▸ → **Load background video…**; in the piano roll). Put a falling-note video (such as a piano performance video) behind the piano roll and enter notes while watching it.

- **Align to keys**: set the video's leftmost and rightmost keys and the keyboard line so they line up with the roll's keys. Turn on **Drag to align** to adjust by dragging on the roll.
- **Key shape**: how the keyboard in the video is drawn. **Piano (equal white keys)** (the default for a newly opened video) fits videos whose white keys all have the same width like a real piano (most falling-note videos), so setting the two end keys also puts the middle keys in their own lanes. **Equal semitones** spreads the video evenly, one width per semitone. Videos in projects saved earlier open with equal semitones, as they were aligned.
- **Fit roll**: moves and zooms the roll to the video's key range. While Align to keys is on, this happens automatically when you open a video and when you switch the roll direction, in both horizontal and vertical rolls.
- Adjust Opacity, Offset (s), Time stretch and Video sound.
- **Fill screen** (on by default): sets Time stretch automatically so that the video from the keyboard line to its top edge covers the whole visible time axis of the roll. Turn it off to set Time stretch yourself.
- **Match speed**: measures how fast notes fall in the paused video and sets the roll's horizontal zoom to match, so video notes and roll notes reach the keyboard line together during playback. If it can't measure automatically, use **Measure by hand** and tap the front edge of one note twice. While measuring, the song can't be edited (saving still works); press Esc or **Cancel** to stop. A newly opened video is measured automatically once when it opens (if that fails you only see a hint, and a video aligned in the project is left as it is). If you change the tempo after matching (tap tempo, editing t), the roll zoom follows the new tempo at the start of the view. If the tempo changes partway through the song, match again there. It measures best after you set the top edge of the keyboard. Titles near the top of the video and effects such as sparks or fog just above the keyboard line are left out, and a speed is only used when several measurements agree (if they scatter, no speed is set and you are asked to measure by hand).
- **Play video**: plays only the video, without the song; the roll follows it.

## Useful together

- **Playback speed and metronome** (menu next to the play button, see Playback in section 3): slow down fast passages while you transcribe, and match beats to the original with the metronome.
- **Vertical roll**: matches the direction of falling-note videos. Choose Settings → Display → Roll during playback → **Scroll continuously** to get falling notes even without a video.
- **Light keys while playing** (on by default): shows the notes being played on the keys. Turn it off in Settings → Playback.
- **Light selected keys** (default While selected): shows the notes you press or select on the keys in their track color. **While pressing** lights them only while you hold a note or key; **While selected** keeps them lit while the notes stay selected. Change or turn it off in Settings → Playback.
- Settings → Playback → **Display sync**: + if the playhead runs ahead of the sound, − if it lags. iPad and Bluetooth earphones may need another 100–300ms. With Labs on, **Tap to sync…** next to it works out the value: just press along with 12 clicks, check it with a blinking dot, and apply. If a headset connects or disconnects while a value is set, a hint asks you to sync again.
