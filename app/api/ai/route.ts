import {getVideoScript, generateAudio, getWordTimestamps, generateMurfAudio, getImagePrompt, generateBatchImages} from '@/utils/utils';
import {NextResponse} from 'next/server';

const RENDER_URL = 'http://localhost:4000/render';

const images = [
	'https://revideo-example-assets.s3.amazonaws.com/12c4cb20-36b8-4ccf-a1bd-7a68b6b47173/image-0.png',
	'https://revideo-example-assets.s3.amazonaws.com/12c4cb20-36b8-4ccf-a1bd-7a68b6b47173/image-1.png',
	'https://revideo-example-assets.s3.amazonaws.com/12c4cb20-36b8-4ccf-a1bd-7a68b6b47173/image-2.png',
	'https://revideo-example-assets.s3.amazonaws.com/12c4cb20-36b8-4ccf-a1bd-7a68b6b47173/image-3.png',
	'https://revideo-example-assets.s3.amazonaws.com/12c4cb20-36b8-4ccf-a1bd-7a68b6b47173/image-4.png',
];

async function renderVideo(body: string) {
	return await fetch(RENDER_URL, {
		method: 'POST',
		headers: {
			// eslint-disable-next-line @typescript-eslint/naming-convention
			'Content-Type': 'application/json',
		},
		body,
	});
}

export async function POST(request: Request) {
	const body = await request.json();
	const protocol = request.headers.get('x-forwarded-proto') || 'http';
	const host = request.headers.get('host');

	// const textScript = await getVideoScript(body.topic);
	const textScript = body.script;
	console.log(textScript);
	const imagePrompts = await getImagePrompt(textScript);
	const genImages = await generateBatchImages(imagePrompts);
	console.log(genImages);

	// const audio = await generateAudio(textScript, 'Lily');
	// console.log(audio);
	// const words = await getWordTimestamps(audio.fullPath);
	// console.log(words);

	// return NextResponse.json({message: "Working"})

	const audio = await generateMurfAudio(textScript, body.voiceId);

	const words = await getWordTimestamps(audio.fullPath);
	// return NextResponse.json(audio);
	// const words = audio.transcript.map((value) => {
	// 	return {
	// 		word: value.word,
	// 		punctuated_word: value.word,
	// 		start: value.startMs / 1000,
	// 		end: value.endMs / 1000,
	// 	};
	// });

	return NextResponse.json({
		images: genImages.map((img) => `${protocol}://${host}/assets/image/${img}`),
		audioUrl: `${protocol}://${host}/assets/audio/${audio.filename}`,
		words: words,
	});

	const vidPayloads = {
		variable: {
			images: images,
			audioUrl: `http://localhost:3000/assets/audio/${audio.filename}`,
			words: words,
		},
		streamProgress: true,
	};

	console.log(JSON.stringify(vidPayloads));

	const response = await renderVideo(JSON.stringify(vidPayloads));
	if (!response.ok) {
		return new Response('Failed to render', {status: 500});
	}

	return new Response(response.body, {status: 200});
}
