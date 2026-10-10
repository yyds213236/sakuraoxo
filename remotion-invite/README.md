# remotion-invite

A Remotion recreation of the "turntable app → live-room invite" UI animation
(1920×1080, 30 fps, 506 frames / 16.87 s, silent).

## Timeline

| Frames | What happens |
| --- | --- |
| 0–23 | Turntable window pops in from the centre |
| 12–60 | Turntable panel springs in; record grows and fades in; dock slides up with a spring |
| 41–60 | Tone arm fades in and swings onto the record |
| 43–127 | Cursor enters, the volume slider pops out, and the cursor drags the red level up while sparkles appear |
| 86+ | Record starts spinning and speeds up |
| 160–184 | Slider fades out |
| 189–258 | Cursor drags the window to the top-left |
| 260–318 | Cursor moves to the dock; the 4th icon magnifies and is clicked |
| 320–344 | Invite window grows out of the dock icon |
| 342–376 | Card, avatar, title, 接受 button and 下次一定 fade in one after another |
| 401–426 | Title-bar click maximises the invite window; the dock shrinks away |
| 426–505 | Cursor hovers over the title and then clicks 接受 |

Every curve in `src/data.ts` was measured frame by frame from the reference
video (bounding boxes, masked template matching for the cursor, and rotation
search for the record). The tables are interpolated linearly.

## Usage

```bash
npm install
npm run studio            # preview
npm run render            # -> out/invite.mp4
```

If Remotion can't download its own headless Chrome, point it at a local one:

```bash
REMOTION_BROWSER=/path/to/chrome-headless-shell npm run render
```

### Using your own avatar

The avatar is an original placeholder character. To use your own, put the
image in `public/` and pass it as a prop:

```bash
npx remotion render src/index.ts InviteVideo out/invite.mp4 \
  --props='{"avatarSrc":"avatar.png"}'
```

`avatarSrc` can be a file name inside `public/` or a full URL. You can also
set it in `defaultProps` in `src/Root.tsx`.

### Changing the copy

`public/fonts/` holds Noto Sans SC (SIL OFL) subset to the glyphs in the
video, so rendering works offline. To change the text, download a fuller
Noto Sans SC woff2 into the same paths.

## Fidelity

Frame-by-frame SSIM against the reference: **0.958 mean**.

- Turntable section (frames 0–320): about **0.98–0.99**.
- Invite section (frames 340–505): about **0.89–0.92**. The wallpaper doodles
  and the avatar are original drawings placed at the measured positions, so
  their outlines don't match the reference pixel for pixel.
