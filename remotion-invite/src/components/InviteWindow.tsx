import React from 'react';
import {useCurrentFrame} from 'remotion';
import {
	AVATAR_OPACITY,
	BUTTON_OPACITY,
	BUTTON_SCALE,
	CARD_END,
	CARD_MID,
	CARD_OPACITY,
	INV_END,
	INV_GROW_CX,
	INV_GROW_CY,
	INV_GROW_S,
	INV_MAX_P,
	INV_MID,
	LATER_OPACITY,
	TITLE_OPACITY,
	tbl,
} from '../data';
import {Avatar} from './Avatar';
import {FONT} from '../font';
import {Doodle, WALL_END, WALL_MID} from '../wallpaper-layout';

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const FILL = '#ccc7b0';
const LINE = '#b6ae95';
const SW = 3;

// Simple original doodles used for the wallpaper (~70px each).
const EYE = '#a69f86';
const Ghost = ({x, y}: {x: number; y: number}) => (
	<g transform={`translate(${x} ${y}) rotate(-14)`}>
		<path
			d="M-26 10 C-30 -18 -18 -36 0 -36 C20 -36 28 -18 26 4 C25 16 30 24 40 26 C34 36 20 36 12 30 C2 38 -18 32 -26 10 Z"
			fill={FILL}
			stroke={LINE}
			strokeWidth={SW}
			strokeLinejoin="round"
		/>
		<path d="M-26 2 C-18 -2 -10 8 -12 22 C-20 20 -26 12 -26 2 Z" fill={LINE} opacity={0.4} />
		<circle cx={-7} cy={-16} r={2.4} fill={EYE} />
		<circle cx={9} cy={-16} r={2.4} fill={EYE} />
	</g>
);
const Bunny = ({x, y}: {x: number; y: number}) => (
	<g transform={`translate(${x} ${y})`}>
		<path
			d="M-20 -6 C-24 -26 -18 -32 -12 -30 C-6 -28 -5 -18 -5 -12 L5 -12 C5 -18 6 -28 12 -30 C18 -32 24 -26 20 -6 C30 2 30 28 0 29 C-30 28 -30 2 -20 -6 Z"
			fill={FILL}
			stroke={LINE}
			strokeWidth={SW}
			strokeLinejoin="round"
		/>
		<path d="M-14 -10 C-16 -20 -14 -25 -12 -25 C-10 -23 -9 -16 -10 -10 Z" fill={LINE} opacity={0.4} />
		<path d="M14 -10 C16 -20 14 -25 12 -25 C10 -23 9 -16 10 -10 Z" fill={LINE} opacity={0.4} />
		<circle cx={-8} cy={8} r={2.4} fill={EYE} />
		<circle cx={8} cy={8} r={2.4} fill={EYE} />
		<path d="M-4 15 L0 12 L4 15" fill="none" stroke={EYE} strokeWidth={1.8} />
	</g>
);
const Carrot = ({x, y}: {x: number; y: number}) => (
	<g transform={`translate(${x} ${y}) rotate(32)`}>
		<path
			d="M-13 -16 C-15 10 -10 28 -3 36 C3 38 7 30 10 20 C13 6 14 -8 12 -16 C6 -22 -6 -22 -13 -16 Z"
			fill={FILL}
			stroke={LINE}
			strokeWidth={SW}
			strokeLinejoin="round"
		/>
		<path
			d="M-6 -20 C-10 -30 -8 -38 -2 -38 C2 -34 1 -27 0 -22 C3 -30 9 -35 13 -31 C14 -25 8 -20 4 -18 Z"
			fill={FILL}
			stroke={LINE}
			strokeWidth={SW}
			strokeLinejoin="round"
		/>
		<path d="M-7 2 L5 0 M-6 10 L6 8" stroke={LINE} strokeWidth={2.4} strokeLinecap="round" />
	</g>
);
const Critter = ({x, y}: {x: number; y: number}) => (
	<g transform={`translate(${x} ${y})`}>
		<path
			d="M-24 -12 C-38 -14 -36 -36 -20 -36 C-12 -36 -8 -30 -8 -24 C-2 -26 4 -26 8 -24 C8 -30 12 -36 20 -36 C36 -36 38 -14 24 -12 C28 -4 32 4 41 10 C32 12 28 12 24 10 C22 18 20 24 16 30 C10 24 6 22 0 22 C-6 22 -10 24 -16 30 C-20 24 -22 18 -24 10 C-28 12 -32 12 -41 10 C-32 4 -28 -4 -24 -12 Z"
			fill={FILL}
			stroke={LINE}
			strokeWidth={SW}
			strokeLinejoin="round"
		/>
		<circle cx={-9} cy={4} r={2.4} fill={EYE} />
		<circle cx={9} cy={4} r={2.4} fill={EYE} />
	</g>
);

const DOODLES = {C: Critter, G: Ghost, B: Bunny, K: Carrot};

// Draws the wallpaper in screen coordinates; (ox, oy) is the screen position
// of this svg's top-left corner.
const Wallpaper: React.FC<{w: number; h: number; ox: number; oy: number; p: number}> = ({
	w,
	h,
	ox,
	oy,
	p,
}) => {
	const layer = (items: Doodle[], opacity: number, key: string) =>
		opacity <= 0 ? null : (
			<g key={key} opacity={opacity} transform={`translate(${-ox} ${-oy})`}>
				{items.map(([k, x, y], i) => {
					const C = DOODLES[k];
					return <C key={i} x={x} y={y} />;
				})}
			</g>
		);
	return (
		// slight blur matches the soft look of the reference's doodles
		<svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0, filter: 'blur(0.8px)'}}>
			<rect width={w} height={h} fill="#c1b99e" />
			{layer(WALL_MID, 1 - p, 'mid')}
			{layer(WALL_END, p, 'end')}
		</svg>
	);
};

const Lights: React.FC<{x: number; y: number}> = ({x, y}) => (
	<>
		{[
			['#dc4d4a', 0],
			['#fcd22f', 28.5],
			['#b5dc22', 57],
		].map(([c, dx]) => (
			<div
				key={c as string}
				style={{
					position: 'absolute',
					left: x + (dx as number) - 8,
					top: y - 8,
					width: 16,
					height: 16,
					borderRadius: 8,
					background: c as string,
				}}
			/>
		))}
	</>
);

export const InviteWindow: React.FC<{avatarSrc?: string}> = ({avatarSrc}) => {
	const frame = useCurrentFrame();
	if (frame < 320) return null;

	const p = tbl(frame, INV_MAX_P);
	const l = lerp(INV_MID.l, INV_END.l, p);
	const t = lerp(INV_MID.t, INV_END.t, p);
	const r = lerp(INV_MID.r, INV_END.r, p);
	const b = lerp(INV_MID.b, INV_END.b, p);
	const w = r - l;
	const h = b - t;

	// grow-from-dock transform (applied to the mid-state rect)
	const gs = tbl(frame, INV_GROW_S);
	const gcx = tbl(frame, INV_GROW_CX);
	const gcy = tbl(frame, INV_GROW_CY);
	const midCx = (INV_MID.l + INV_MID.r) / 2;
	const midCy = (INV_MID.t + INV_MID.b) / 2;
	const growing = frame < 344;

	const cardX = lerp(CARD_MID.x, CARD_END.x, p) - l;
	const cardY = lerp(CARD_MID.y, CARD_END.y, p) - t;
	const bs = tbl(frame, BUTTON_SCALE);

	return (
		<div
			style={{
				position: 'absolute',
				left: l,
				top: t,
				width: w,
				height: h,
				transformOrigin: `${midCx - l}px ${midCy - t}px`,
				transform: growing
					? `translate(${gcx - midCx}px, ${gcy - midCy}px) scale(${gs})`
					: undefined,
			}}
		>
			{/* frame */}
			<div
				style={{
					position: 'absolute',
					inset: 0,
					borderRadius: 18,
					background: '#7f796f',
					boxShadow: '0 0 0 1px rgba(30,24,26,0.6)',
				}}
			/>
			<div
				style={{
					position: 'absolute',
					left: 6,
					top: 6,
					right: 6,
					bottom: 6,
					borderRadius: 12,
					overflow: 'hidden',
					background: '#413a35',
				}}
			>
				<div style={{position: 'absolute', left: 1, top: 1, right: 1, bottom: 1, overflow: 'hidden', borderRadius: 11}}>
					<Wallpaper w={w} h={h} ox={l + 7} oy={t + 7} p={p} />
					<div
						style={{
							position: 'absolute',
							left: 0,
							top: 0,
							right: 0,
							height: 54,
							background: 'linear-gradient(#faf5ef, #f5efe6)',
							borderBottom: '1px solid #dcd6c7',
						}}
					/>
					<Lights x={27.5} y={29} />
				</div>
			</div>

			{/* card */}
			<div
				style={{
					position: 'absolute',
					left: cardX - 267,
					top: cardY - 259,
					width: 534,
					height: 518,
					opacity: tbl(frame, CARD_OPACITY),
				}}
			>
				<div
					style={{
						position: 'absolute',
						inset: 0,
						borderRadius: 6,
						background: 'linear-gradient(#fff7e5, #fbf7f1)',
						boxShadow: '0 6px 0 rgba(150,140,110,0.55), 0 0 0 1px rgba(205,195,170,0.6)',
					}}
				/>
				<div
					style={{
						position: 'absolute',
						left: 267 - 66,
						top: 133 - 66,
						width: 132,
						height: 132,
						borderRadius: 66,
						background: '#eceae6',
						opacity: tbl(frame, AVATAR_OPACITY),
					}}
				>
					<div style={{position: 'absolute', left: 6, top: 6}}>
						<Avatar size={120} src={avatarSrc} />
					</div>
				</div>
				<div
					style={{
						position: 'absolute',
						left: 0,
						width: 534,
						top: 233,
						textAlign: 'center',
						fontFamily: FONT,
						fontWeight: 700,
						fontSize: 44,
						lineHeight: '50px',
						color: '#4a3a33',
						letterSpacing: 0.5,
						opacity: tbl(frame, TITLE_OPACITY),
					}}
				>
					邀请你加入直播间
				</div>
				<div
					style={{
						position: 'absolute',
						left: 101,
						top: 331,
						width: 331,
						height: 90,
						opacity: tbl(frame, BUTTON_OPACITY),
						transform: `scale(${bs})`,
					}}
				>
					<div
						style={{
							position: 'absolute',
							inset: 0,
							borderRadius: 16,
							background: '#3c3417',
						}}
					/>
					<div
						style={{
							position: 'absolute',
							left: 6,
							top: 6,
							right: 6,
							bottom: 14,
							borderRadius: 11,
							background: '#f2cd08',
							display: 'flex',
							alignItems: 'center',
							justifyContent: 'center',
							fontFamily: FONT,
							fontWeight: 700,
							fontSize: 34,
							color: '#3a2e0c',
						}}
					>
						接受
					</div>
				</div>
				<div
					style={{
						position: 'absolute',
						left: 0,
						width: 534,
						top: 443,
						textAlign: 'center',
						fontFamily: FONT,
						fontWeight: 500,
						fontSize: 29,
						lineHeight: '36px',
						color: '#d0cdc8',
						opacity: tbl(frame, LATER_OPACITY),
					}}
				>
					下次一定
				</div>
			</div>
		</div>
	);
};
