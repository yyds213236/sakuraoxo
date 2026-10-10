import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {WIN, WIN_DX, WIN_DY, WIN_SCALE, tbl} from './data';
import {TurntableContent} from './components/Turntable';
import {Dock} from './components/Dock';
import {InviteWindow} from './components/InviteWindow';
import {Cursor, cursorAt} from './components/Cursor';

export type InviteVideoProps = {
	/** Optional URL / staticFile() path of your own avatar image. */
	avatarSrc?: string;
};

const PILL_TOPS = [85, 131, 176, 221, 332, 378, 423, 469];

const TurntableWindow: React.FC = () => {
	const frame = useCurrentFrame();
	const s = tbl(frame, WIN_SCALE);
	if (s <= 0) return null;
	const dx = tbl(frame, WIN_DX);
	const dy = tbl(frame, WIN_DY);
	const {y: cy} = cursorAt(frame);
	return (
		<div
			style={{
				position: 'absolute',
				left: WIN.x,
				top: WIN.y,
				width: WIN.w,
				height: WIN.h,
				transform: `translate(${dx}px, ${dy}px) scale(${s})`,
			}}
		>
			{/* outline + body with beige edge shading */}
			<div
				style={{
					position: 'absolute',
					inset: 0,
					borderRadius: 9,
					background: '#2d3a33',
				}}
			/>
			<div
				style={{
					position: 'absolute',
					left: 1,
					top: 1,
					right: 1,
					bottom: 1,
					borderRadius: 8,
					overflow: 'hidden',
					background: 'linear-gradient(#e6e4e0, #b8b49f)',
				}}
			>
				{/* titlebar */}
				<div
					style={{
						position: 'absolute',
						left: 0,
						top: 0,
						right: 0,
						height: 55,
						background: 'linear-gradient(90deg, #2ac68b, #2bc895)',
					}}
				/>
				<div style={{position: 'absolute', left: 0, right: 0, top: 54, height: 2, background: '#7fdcb8'}} />
				{[
					['#db5047', 24],
					['#ffcf2e', 53],
					['#b6de1f', 81],
				].map(([c, x]) => (
					<div
						key={c as string}
						style={{
							position: 'absolute',
							left: (x as number) - 8,
							top: 20,
							width: 16,
							height: 16,
							borderRadius: 8,
							background: c as string,
						}}
					/>
				))}
				{/* body */}
				<div
					style={{
						position: 'absolute',
						left: 4,
						right: 5,
						top: 56,
						bottom: 5,
						background: '#f5f5f5',
						borderRadius: '0 0 4px 4px',
					}}
				/>
				<div style={{position: 'absolute', left: 4, width: 136, top: 56, bottom: 5, background: '#efefef'}} />
				{PILL_TOPS.map((t, i) => (
					<div
						key={t}
						style={{
							position: 'absolute',
							left: 19,
							top: t - 1,
							width: 92,
							height: 28,
							borderRadius: 11,
							background: i === 4 ? '#2ac79a' : '#d8d8d8',
						}}
					/>
				))}
			</div>
			<TurntableContent cursorY={cy} />
		</div>
	);
};

export const InviteVideo: React.FC<InviteVideoProps> = ({avatarSrc}) => {
	return (
		<AbsoluteFill style={{backgroundColor: '#393136', overflow: 'hidden'}}>
			<TurntableWindow />
			<Dock />
			<InviteWindow avatarSrc={avatarSrc} />
			<Cursor />
		</AbsoluteFill>
	);
};
