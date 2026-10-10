import React from 'react';
import {Img, staticFile} from 'remotion';

// Original chibi streamer avatar (drawn for this project). Pass `src` to use
// your own image: a file name inside public/ (e.g. "avatar.png") or a URL.
export const Avatar: React.FC<{size: number; src?: string}> = ({size, src}) => {
	if (src) {
		return (
			<Img
				src={/^(https?:|data:)/.test(src) ? src : staticFile(src)}
				style={{width: size, height: size, borderRadius: '50%', objectFit: 'cover'}}
			/>
		);
	}
	return (
		<svg width={size} height={size} viewBox="0 0 120 120">
			<defs>
				<clipPath id="avClip">
					<circle cx={60} cy={60} r={60} />
				</clipPath>
			</defs>
			<g clipPath="url(#avClip)">
				<rect width={120} height={120} fill="#3c63d6" />
				<circle cx={60} cy={60} r={52} fill="#5a83ec" />
				{/* hair back */}
				<path d="M18 70 C14 30 40 12 62 12 C88 12 108 32 104 72 L104 118 L18 118 Z" fill="#2a2f6b" />
				{/* face */}
				<ellipse cx={60} cy={70} rx={33} ry={30} fill="#fff1e6" />
				{/* bangs */}
				<path d="M26 62 C30 34 48 24 62 24 C80 24 96 36 96 62 C90 50 82 44 74 42 C72 50 66 54 58 54 C60 48 58 44 54 42 C48 48 38 54 26 62 Z" fill="#2a2f6b" />
				{/* cat-ear headset */}
				<path d="M22 50 L20 26 L38 38 Z" fill="#f2c94c" stroke="#6b5520" strokeWidth={2} strokeLinejoin="round" />
				<path d="M98 50 L100 26 L82 38 Z" fill="#f2c94c" stroke="#6b5520" strokeWidth={2} strokeLinejoin="round" />
				<path d="M22 66 C22 30 98 30 98 66" fill="none" stroke="#f2c94c" strokeWidth={5} />
				<rect x={15} y={60} width={12} height={22} rx={6} fill="#f2c94c" stroke="#6b5520" strokeWidth={2} />
				<rect x={93} y={60} width={12} height={22} rx={6} fill="#f2c94c" stroke="#6b5520" strokeWidth={2} />
				{/* eyes */}
				<ellipse cx={46} cy={72} rx={6} ry={7.5} fill="#2f8a6a" />
				<ellipse cx={74} cy={72} rx={6} ry={7.5} fill="#2f8a6a" />
				<circle cx={44} cy={69} r={2.4} fill="#fff" />
				<circle cx={72} cy={69} r={2.4} fill="#fff" />
				{/* cheeks + smile */}
				<ellipse cx={38} cy={84} rx={5} ry={3} fill="#ffb3b3" />
				<ellipse cx={82} cy={84} rx={5} ry={3} fill="#ffb3b3" />
				<path d="M54 86 Q60 92 66 86" fill="none" stroke="#7a3b2e" strokeWidth={2.2} strokeLinecap="round" />
				{/* mic boom */}
				<path d="M27 78 C30 96 40 100 50 98" fill="none" stroke="#3b3b3b" strokeWidth={3} strokeLinecap="round" />
				<circle cx={52} cy={98} r={4.5} fill="#3b3b3b" />
			</g>
		</svg>
	);
};
