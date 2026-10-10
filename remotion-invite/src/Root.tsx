import React from 'react';
import {Composition} from 'remotion';
import {InviteVideo, InviteVideoProps} from './InviteVideo';
import {DURATION, FPS} from './data';

export const RemotionRoot: React.FC = () => (
	<Composition
		id="InviteVideo"
		component={InviteVideo as React.FC<InviteVideoProps>}
		durationInFrames={DURATION}
		fps={FPS}
		width={1920}
		height={1080}
		defaultProps={{} as InviteVideoProps}
	/>
);
