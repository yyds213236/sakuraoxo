import {continueRender, delayRender, staticFile} from 'remotion';

// Noto Sans SC (SIL OFL), subset to the glyphs used in the video so rendering
// works offline. Re-subset or swap the files in public/fonts to change copy.
export const FONT = 'InviteSans';

const weights = ['500', '700'] as const;

if (typeof document !== 'undefined') {
	const handle = delayRender('Loading fonts');
	Promise.all(
		weights.map((w) => {
			const face = new FontFace(FONT, `url(${staticFile(`fonts/NotoSansSC-${w}.woff2`)}) format('woff2')`, {
				weight: w,
			});
			document.fonts.add(face);
			return face.load();
		}),
	)
		.then(() => continueRender(handle))
		.catch((err) => {
			console.error(err);
			continueRender(handle);
		});
}
