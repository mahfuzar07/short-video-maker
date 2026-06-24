// import {Audio, Img, makeScene2D, Txt, Rect, Layout} from '@revideo/2d';
import {makeProject} from '@revideo/core';
import metadata from './metadata.json';
// import './global.css';
import scene from './scene';

export default makeProject({
	scenes: [scene],
	variables: {
		images: metadata.images,
		audioUrl: metadata.audioUrl,
		words: metadata.words
	},
	settings: {
		shared: {
			size: {x: 720, y: 1280},
		},
	},
});
