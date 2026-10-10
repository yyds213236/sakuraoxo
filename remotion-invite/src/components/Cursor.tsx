import React from 'react';
import {useCurrentFrame} from 'remotion';
import {CURSOR_OPACITY, CURSOR_SCALE, CURSOR_X, CURSOR_Y, tbl} from '../data';

export const cursorAt = (frame: number) => {
	const i = Math.max(0, Math.min(CURSOR_X.length - 1, Math.floor(frame)));
	return {x: CURSOR_X[i], y: CURSOR_Y[i]};
};

// Chunky arrow cursor, tip at (0,0); geometry measured at normal size.
const PATH = 'M0 0 L32.4 3 L27.6 12 L48.6 27 L42.6 37.8 L18.6 25.8 L9.6 33.6 Z';

export const Cursor: React.FC = () => {
	const frame = useCurrentFrame();
	const o = tbl(frame, CURSOR_OPACITY);
	if (o <= 0) return null;
	const {x, y} = cursorAt(frame);
	const s = tbl(frame, CURSOR_SCALE);
	return (
		<svg
			width={80}
			height={80}
			viewBox="-12 -12 80 80"
			style={{
				position: 'absolute',
				left: x - 12,
				top: y - 12,
				opacity: o,
				transformOrigin: '12px 12px',
				transform: `scale(${s})`,
				overflow: 'visible',
			}}
		>
			<path d={PATH} fill="none" stroke="rgba(255,255,255,0.85)" strokeWidth={9} strokeLinejoin="round" />
			<path d={PATH} fill="#eeeeee" stroke="#3c3a3c" strokeWidth={4} strokeLinejoin="round" />
		</svg>
	);
};
