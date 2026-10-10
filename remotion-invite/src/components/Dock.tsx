import React from 'react';
import {useCurrentFrame} from 'remotion';
import {DOCK, DOCK_BOTTOM, DOCK_SCALE, ICON4_SCALE, tbl} from '../data';

export const Dock: React.FC = () => {
	const frame = useCurrentFrame();
	if (frame < 18) return null;
	const s = tbl(frame, DOCK_SCALE);
	const bottom = tbl(frame, DOCK_BOTTOM);
	const dy = bottom - (DOCK.y + DOCK.h);
	const i4 = tbl(frame, ICON4_SCALE);
	return (
		<div
			style={{
				position: 'absolute',
				left: DOCK.x,
				top: DOCK.y,
				width: DOCK.w,
				height: DOCK.h,
				transformOrigin: '50% 100%',
				transform: `translateY(${dy}px) scale(${s})`,
			}}
		>
			<div
				style={{
					position: 'absolute',
					inset: 0,
					borderRadius: 14,
					background: '#8e8480',
				}}
			/>
			{Array.from({length: 8}).map((_, i) => {
				const sc = i === 3 ? i4 : 1;
				return (
					<div
						key={i}
						style={{
							position: 'absolute',
							left: 17 + i * 88.65,
							top: 16,
							width: 70,
							height: 70,
							borderRadius: 13,
							background: '#f5f5f2',
							transformOrigin: '50% 100%',
							transform: `translateY(${(1 - sc) * 26}px) scale(${sc})`,
							zIndex: i === 3 ? 2 : 1,
						}}
					/>
				);
			})}
		</div>
	);
};
