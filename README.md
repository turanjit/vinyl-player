# Vinyl Player

A music player for Windows that behaves like a turntable. Put on one album, listen to Side A, flip the record, listen to Side B.

![Vinyl Player screenshot](screenshot.jpg)

## Features

- One album at a time. Open an album folder, like putting a record on the platter.
- Side A and Side B. The first half of the tracks is Side A, the second half is Side B. At the end of a side the needle lifts and you flip the record.
- No track list and no seek bar. Use Previous and Next.
- Spinning record with your album cover on the label, and a tonearm that moves across the record as the side plays.
- Fully offline. It plays only the files on your PC.

## Controls

| Key | Action |
|---|---|
| E | Open an album folder |
| Space | Play / pause |
| Right / Left arrow | Next / previous track |
| F | Flip the record |

Tracks play in filename order, so numbered files (01, 02, 03...) work best.

## Download

See the Releases page. The app is not code-signed, so Windows may show a SmartScreen warning: click More info, then Run anyway.

## Audio quality

Audio goes through the normal Windows mixer (shared mode), so playback is not strictly bit-perfect. For 16-bit/44.1 kHz files, set your Windows output format to 16 bit, 44100 Hz (CD Quality).

## Build from source

Install [Node.js](https://nodejs.org) (LTS), then:

```
npm install
npm start
npm run dist
```

The installer and portable .exe appear in `dist/`.

## License

MIT
