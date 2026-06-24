// import {Audio, Img, makeScene2D, Txt, Rect, Layout} from '@revideo/2d';
import {makeProject} from '@revideo/core';
import scene from './scene';

export default makeProject({
	scenes: [scene],
	settings: {
		shared: {
			size: {x: 720, y: 1280},
		},
	},
});
