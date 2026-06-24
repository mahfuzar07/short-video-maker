'use client';

import {Player} from '@revideo/player-react';
import {createRef, useDeferredValue, useEffect, useState} from 'react';
import metadata from '@/revideo/yt-short/metadata.json';
import project from '@/revideo/yt-short/project';
import project_reel from '@/revideo/yt-short/project';
import product_vid from '@/revideo/product-promo/project';
import project2 from '@/revideo/project';

const RevideoPlayer = ({data, captionSetting}) => {
	const playerRef = createRef();
	const [renderComponent, setRenderComponent] = useState(false);
	const playerData = useDeferredValue(data);
	const projectV = {
		images: metadata.images,
		audioUrl: metadata.audioUrl,
		words: metadata.words,
	};
	useEffect(() => {
		setRenderComponent(true);
	}, []);
	// console.log(data);

	return (
		<div>
			{playerData && (
				<Player
					// ref={playerRef}
					// src="http://localhost:4000/player"
					// project={project_test}
					project={playerData?.type == 'PRODUCT' ? product_vid : project_reel}
					variables={{
						images: playerData.images,
						audioUrl: playerData.audioUrl,
						musicUrl: playerData.musicUrl,
						words: playerData.words,
						captionSetting: captionSetting,
					}}
					currentTime={1}
					controls={true}
					width={450}
					height={500}
					// currentTime={0}
					// timeDisplayFormat="MM:SS"
				/>
			)}
		</div>
	);
};

export default RevideoPlayer;
