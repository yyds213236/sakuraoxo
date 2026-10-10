import React from 'react';
import {useCurrentFrame} from 'remotion';
import {
	ARM_ANGLE,
	ARM_OPACITY,
	PANEL_SCALE,
	RECORD_OPACITY,
	RECORD_SCALE,
	RECORD_SPEED,
	SLIDER_OPACITY,
	SLIDER_SCALE,
	tbl,
} from '../data';

// All coordinates in this file are local to the turntable window
// (window top-left = screen 672,266).

const PANEL = {x: 181, y: 111, w: 350, h: 356};
const PANEL_CX = PANEL.x + PANEL.w / 2;
const PANEL_CY = PANEL.y + PANEL.h / 2;
const REC = {cx: 353.5, cy: 290, r: 131};
const PIVOT = {x: 478.5, y: 162};

const recordAngle = (frame: number) => {
	// integrate angular velocity table (deg / frame)
	let a = 0;
	for (let f = 86; f < frame; f++) a += tbl(f + 0.5, RECORD_SPEED);
	return a;
};

const Label: React.FC = () => (
	<g>
		<defs>
			<clipPath id="labelClip">
				<circle cx={0} cy={0} r={86} />
			</clipPath>
		</defs>
		<g clipPath="url(#labelClip)">
			<rect x={-90} y={-90} width={180} height={180} fill="#7148a0" />
			{/* teal, white and yellow wedges on the left */}
			<path d="M0 0 L-60 -90 L-95 -40 Z" fill="#3e7d7b" />
			<path d="M0 0 L-95 -40 L-95 25 Z" fill="#f7f5f0" />
			<path d="M0 0 L-95 15 L-60 90 Z" fill="#e3b85a" />
			{/* orange "Z" blob */}
			<path
				d="M-55 -72 C-38 -94 12 -94 32 -82 C56 -68 74 -52 62 -36 C52 -22 26 -10 6 -2 C40 -4 80 2 88 22 C94 52 72 82 40 92 C0 102 -52 92 -72 62 C-84 42 -78 22 -60 10 C-82 -2 -86 -32 -72 -52 Z"
				fill="#cf5a2e"
			/>
			{/* dark sliver between the lobes */}
			<path d="M6 -2 C30 -20 58 -18 84 2 C58 -6 32 -6 6 -2 Z" fill="#110f0d" />
			<path d="M-56 28 L-36 30 L-50 34 Z" fill="#110f0d" />
		</g>
	</g>
);

const Record: React.FC<{frame: number}> = ({frame}) => {
	const s = tbl(frame, RECORD_SCALE) / tbl(frame, PANEL_SCALE);
	const o = tbl(frame, RECORD_OPACITY);
	const ang = recordAngle(frame);
	return (
		<g
			opacity={o}
			transform={`translate(${REC.cx} ${REC.cy}) scale(${s}) rotate(${ang})`}
		>
			<circle r={REC.r} fill="#030402" />
			{[100, 108, 116, 124].map((r) => (
				<circle key={r} r={r} fill="none" stroke="#1d1d1b" strokeWidth={1} />
			))}
			<circle r={94} fill="#2e2c2a" />
			<Label />
		</g>
	);
};

const ToneArm: React.FC<{frame: number}> = ({frame}) => {
	const o = tbl(frame, ARM_OPACITY);
	const a = tbl(frame, ARM_ANGLE);
	return (
		<g>
			{/* pivot base is always visible */}
			<circle cx={PIVOT.x} cy={PIVOT.y} r={24} fill="#22261f" />
			<g opacity={o} transform={`rotate(${a} ${PIVOT.x} ${PIVOT.y})`}>
				{/* counterweight */}
				<rect
					x={PIVOT.x - 4}
					y={PIVOT.y - 62}
					width={8}
					height={40}
					rx={3}
					fill="#5f6e6e"
				/>
				<rect
					x={PIVOT.x - 16}
					y={PIVOT.y - 56}
					width={32}
					height={20}
					rx={5}
					fill="#5f6e6e"
					transform={`rotate(-12 ${PIVOT.x} ${PIVOT.y - 46})`}
				/>
				{/* arm */}
				<path
					d={`M${PIVOT.x} ${PIVOT.y} L${PIVOT.x - 38} ${PIVOT.y + 184} L${PIVOT.x - 82} ${PIVOT.y + 234}`}
					fill="none"
					stroke="#7d817b"
					strokeWidth={8}
					strokeLinecap="round"
					strokeLinejoin="round"
				/>
				<path
					d={`M${PIVOT.x} ${PIVOT.y} L${PIVOT.x - 38} ${PIVOT.y + 184} L${PIVOT.x - 82} ${PIVOT.y + 234}`}
					fill="none"
					stroke="#d4d5cf"
					strokeWidth={4.5}
					strokeLinecap="round"
					strokeLinejoin="round"
				/>
				<circle cx={PIVOT.x} cy={PIVOT.y} r={15} fill="#3a3d39" />
				<circle cx={PIVOT.x} cy={PIVOT.y} r={10.5} fill="none" stroke="#e05a63" strokeWidth={3} />
			</g>
		</g>
	);
};

const Sparkle: React.FC<{
	x: number;
	y: number;
	r: number;
	fill: string;
	stroke: string;
	s: number;
	diamond?: boolean;
}> = ({x, y, r, fill, stroke, s, diamond}) => {
	const k = r * 0.28;
	const d = diamond
		? `M0 ${-r} L${r * 0.8} 0 L0 ${r} L${-r * 0.8} 0 Z`
		: `M0 ${-r} Q${k} ${-k} ${r} 0 Q${k} ${k} 0 ${r} Q${-k} ${k} ${-r} 0 Q${-k} ${-k} 0 ${-r} Z`;
	return (
		<path
			d={d}
			fill={fill}
			stroke={stroke}
			strokeWidth={2}
			strokeLinejoin="round"
			transform={`translate(${x} ${y}) scale(${s})`}
		/>
	);
};

const Slider: React.FC<{frame: number; cursorY: number}> = ({frame, cursorY}) => {
	const sc = tbl(frame, SLIDER_SCALE);
	const op = tbl(frame, SLIDER_OPACITY);
	if (sc <= 0 || op <= 0) return null;
	// slider (screen x 818..873, y 572..735) -> local
	const x = 146;
	const y = 306;
	const w = 55;
	const h = 163;
	const cx = x + w / 2;
	const cy = y + h / 2;
	// red fill follows the cursor while dragging (frames 86..127), then holds.
	const bottom = y + h - 7;
	const dragY = Math.min(bottom, cursorY - 266 + 13);
	const fillTop = frame < 86 ? bottom : Math.max(y + 7, Math.min(bottom, frame <= 127 ? dragY : 639 - 266));
	const sp = (start: number) =>
		tbl(frame, [
			[start, 0],
			[start + 4, 1.2],
			[start + 7, 1],
		]);
	return (
		<g opacity={op} transform={`translate(${cx} ${cy}) scale(${sc}) translate(${-cx} ${-cy})`}>
			<rect x={x} y={y} width={w} height={h} rx={9} fill="#d8d8d8" />
			<rect x={x + 7} y={y + 7} width={w - 14} height={h - 14} rx={5} fill="#ffffff" />
			{fillTop < bottom ? (
				<rect
					x={x + 7}
					y={fillTop}
					width={w - 14}
					height={bottom - fillTop}
					rx={4}
					fill="#ff4559"
				/>
			) : null}
			<Sparkle x={163} y={374} r={12} fill="#f7dd45" stroke="#a89a3a" s={sp(110)} />
			<Sparkle x={178} y={409} r={25} fill="#cdeaf7" stroke="#8fa9b8" s={sp(106)} />
			<Sparkle x={178} y={409} r={8} fill="#f8f6c8" stroke="none" s={sp(108)} />
			<Sparkle x={163} y={434} r={9} fill="#c3bce6" stroke="#8e88b4" s={sp(112)} diamond />
		</g>
	);
};

export const TurntableContent: React.FC<{cursorY: number}> = ({cursorY}) => {
	const frame = useCurrentFrame();
	const ps = tbl(frame, PANEL_SCALE);
	return (
		<svg width={570} height={516} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
			<defs>
				<linearGradient id="panelFill" x1="0" y1="0" x2="0" y2="1">
					<stop offset="0" stopColor="#dcdfd1" />
					<stop offset="0.6" stopColor="#c9cdc0" />
					<stop offset="1" stopColor="#b0b5ad" />
				</linearGradient>
			</defs>
			<Slider frame={frame} cursorY={cursorY} />
			<g transform={`translate(${PANEL_CX} ${PANEL_CY}) scale(${ps}) translate(${-PANEL_CX} ${-PANEL_CY})`}>
				<rect x={PANEL.x} y={PANEL.y} width={PANEL.w} height={PANEL.h} rx={24} fill="#8f918c" />
				<rect x={PANEL.x} y={PANEL.y} width={PANEL.w} height={PANEL.h - 4} rx={24} fill="#a9aaa6" />
				<rect
					x={PANEL.x + 6}
					y={PANEL.y + 6}
					width={PANEL.w - 12}
					height={PANEL.h - 13}
					rx={19}
					fill="url(#panelFill)"
				/>
				<Record frame={frame} />
				{/* left knob */}
				<circle cx={217} cy={395} r={5} fill="#68706f" />
				<path d="M213 410 L221 410 L219 448 L215 448 Z" fill="#68706f" />
				{/* right switch */}
				<rect x={478} y={405} width={18} height={32} rx={9} fill="#f1f1ee" stroke="#5c6362" strokeWidth={3} />
				<line x1={481} y1={421} x2={493} y2={421} stroke="#5c6362" strokeWidth={2} />
				<ToneArm frame={frame} />
			</g>
		</svg>
	);
};
