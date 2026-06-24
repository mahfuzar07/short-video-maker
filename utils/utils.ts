// import OpenAI from 'openai/index.mjs';
import axios from 'axios';
import path from 'path';
import {writeFileSync, readFileSync, mkdir, mkdirSync} from 'fs';
import {writeFile} from 'node:fs/promises';
import {createClient} from '@deepgram/sdk';
import {generateText, generateObject} from 'ai';
import {openai} from '@ai-sdk/openai';
import {v4 as uuidv4} from 'uuid';
import Replicate from 'replicate';
import {z} from 'zod';
import {createWriteStream, existsSync} from 'node:fs';

const replicate = new Replicate();

const deepgram = createClient(process.env.DEEPGRAM_API_KEY || '');
// const openai = new OpenAI({
// 	apiKey: process.env['OPENAI_API_KEY'],
//   });

export async function getWordTimestamps(audioFilePath: string) {
	const {result} = await deepgram.listen.prerecorded.transcribeFile(readFileSync(audioFilePath), {
		model: 'nova-2',
		smart_format: true,
	});

	if (result) {
		return result.results.channels[0].alternatives[0].words;
	} else {
		throw Error('transcription result is null');
	}
}

export async function generateAudio(text: string, voiceName: string, savePath: string = '') {
	const data = {
		model_id: 'eleven_multilingual_v2',
		text: text,
	};

	const voiceId = await getVoiceByName(voiceName);

	const response = await axios.post(
		`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`,
		data,
		{
			headers: {
				'Content-Type': 'application/json',
				'xi-api-key': process.env.ELEVEN_API_KEY || '',
			},
			responseType: 'arraybuffer',
		},
	);

	console.log(response.data);
	const filename = uuidv4() + '.mp3';
	const fullPath = path.join(process.cwd(), 'public/assets/audio/' + filename);
	// writeFileSync(savePath, response.data);
	writeFileSync(fullPath, response.data);

	return {filename, fullPath};
}

export async function generateMurfAudio(text: string, voice_id: string, savePath: string = '') {
	const data = {
		//   "audioDuration": 0,
		channelType: 'STEREO',
		//   "encodeAsBase64": true,
		format: 'MP3',
		modelVersion: 'GEN2',
		//   "pitch": 0,
		//   "pronunciationDictionary": {},
		//   "rate": 0,
		//   "sampleRate": 24000,
		style: 'Narration',
		text: text,
		//   "variation": 1,
		voiceId: voice_id,
	};

	const response = await axios.post(`https://api.murf.ai/v1/speech/generate-with-key`, data, {
		headers: {
			'Content-Type': 'application/json',
			'api-key': process.env.MURF_API_KEY || '',
		},
	});

	console.log(response.data);

	if (response.data?.audioFile) {
		const audioFile = await axios.get(response.data?.audioFile, {
			responseType: 'arraybuffer',
		});

		ensureDirectoryExists(path.join(process.cwd(), 'public/assets/audio/'));
		const filename = uuidv4() + '.mp3';
		const fullPath = path.join(process.cwd(), 'public/assets/audio/' + filename);
		// writeFileSync(savePath, response.data);
		writeFileSync(fullPath, audioFile.data);

		return {filename, fullPath, transcript: response.data?.wordDurations};
	}

	return false;
}

export async function generateWithUnrealAudio(
	text: string,
	voice_id: string,
	savePath: string = '',
) {
	const data = {
		Text: text,
		VoiceId: 'Scarlett',
		Bitrate: '192k',
		Speed: '0.1',
		Pitch: '1',
		TimestampType: 'word',
	};

	const response = await axios.post(`https://api.v7.unrealspeech.com/speech`, data, {
		headers: {
			Authorization: `Bearer ${process.env.UNREAL_API_KEY}`,
			'Content-Type': 'application/json',
		},
	});

	console.log(response.data);

	if (response.data && response.data.OutputUri) {
		const audioUrl = response.data.OutputUri;
		console.log('Audio URL:', audioUrl);

		// Download the audio file
		const audioFile = await axios.get(audioUrl, {responseType: 'arraybuffer'});

		const filename = uuidv4() + '.mp3';
		const fullPath = path.join(process.cwd(), 'public/assets/audio/' + filename);
		writeFileSync(fullPath, audioFile.data);
		console.log('Audio file saved to:', fullPath);

		const transcriptResponse = await axios.get(response.data?.TimestampsUri);
		const transcriptData = transcriptResponse.data;

		return {filename, fullPath, transcript: transcriptData};
	} else {
		throw new Error('Unexpected response format');
	}

	return false;
}

async function getVoiceByName(name: string) {
	const response = await fetch('https://api.elevenlabs.io/v1/voices', {
		method: 'GET',
		headers: {
			'xi-api-key': process.env.ELEVEN_API_KEY || '',
		},
	});

	if (!response.ok) {
		throw new Error(`HTTP error! status: ${response.status}`);
	}

	const data: any = await response.json();
	const voice = data.voices.find((voice: {name: string; voice_id: string}) => voice.name === name);
	return voice ? voice.voice_id : null;
}

export async function getVideoScript(
	videoTopic: string,
	time: number = 30,
	language: string = 'en',
): Promise<string> {
	let timeIns = '50 to 60';

	switch (time) {
		case 60:
			timeIns = '110 to 120';
			break;
		case 90:
			timeIns = '170 to 180';
			break;
		case 120:
			timeIns = '230 to 240';
			break;

		default:
			timeIns = '60 to 80';
			break;
	}

	// const prompt = `Create a script for a youtube short. The script should be around 60 to 80 words long and be an interesting text about the provided topic, and it should start with a catchy headline, something like "Did you know that?" or "This will blow your mind". Remember that this is for a voiceover that should be read, so things like hashtags should not be included. Now write the script for the following topic: "${videoTopic}". Now return the script and nothing else, also no meta-information - ONLY THE VOICEOVER.`;
	const prompt = `Write a YouTube Short voiceover script for 5 images.
		The script should be approximately ${timeIns} words long.
		It must be engaging, with short sentences of no more than 5-6 words each. Start with a catchy line to grab attention.
		The script should flow naturally for synthesized speech, so avoid including hashtags or meta-information.
		Focus solely on the content for the topic: '${videoTopic}'. Provide only the voiceover text—no extra details.`;

	//   const chatCompletion = await openai.chat.completions.create({
	//     messages: [{ role: 'user', content: prompt }],
	//     model: 'gpt-4-turbo-preview',
	//   });
	const {text} = await generateText({
		model: openai('gpt-4o-2024-11-20'),
		messages: [
			{
				role: 'system',
				content:
					'You are a very good video script writter, you will write script on given instruction.',
			},
			{role: 'user', content: prompt},
		],
	});

	//   const result = chatCompletion.choices[0].message.content;
	const result = cleanAndTrimParagraph(text);
	// const result = text;

	if (result) {
		return result;
	} else {
		throw Error('returned text is null');
	}
}

export async function getProductVideoScript(
	productTitle: string,
	productDescription: string,
	motivation: string,
	time: number = 30,
	language: string = 'en',
): Promise<string> {
	let timeIns = '50 to 60';

	switch (time) {
		case 60:
			timeIns = '110 to 120';
			break;
		case 90:
			timeIns = '170 to 180';
			break;
		case 120:
			timeIns = '230 to 240';
			break;

		default:
			timeIns = '60 to 80';
			break;
	}

	// const prompt = `Create a script for a youtube short. The script should be around 60 to 80 words long and be an interesting text about the provided topic, and it should start with a catchy headline, something like "Did you know that?" or "This will blow your mind". Remember that this is for a voiceover that should be read, so things like hashtags should not be included. Now write the script for the following topic: "${videoTopic}". Now return the script and nothing else, also no meta-information - ONLY THE VOICEOVER.`;
	const prompt = `Write an engaging YouTube Short voiceover script for a product ad video.
	Use the following details to craft the script:
	- Product Title: '${productTitle}'
	- Product Description: '${productDescription}'
	The script should be approximately ${timeIns} words long and feature short, impactful sentences (5-6 words max).
	Start with a catchy opening to grab attention and keep the tone lively and persuasive.
	Ensure the script flows naturally for synthesized speech and avoids hashtags or meta-information.
	Focus exclusively on the voiceover content, highlighting the product's key benefits and unique features in an exciting and easy-to-understand way.
	Do not include any additional notes or extra details—only the voiceover text.
		Distribute the script evenly across the following motivations:
		${motivation}
	`;

	//   const chatCompletion = await openai.chat.completions.create({
	//     messages: [{ role: 'user', content: prompt }],
	//     model: 'gpt-4-turbo-preview',
	//   });
	const {text} = await generateText({
		model: openai('gpt-4o-2024-11-20'),
		messages: [
			{
				role: 'system',
				content:
					'You are a very good video script writter, you will write script on given instruction.',
			},
			{role: 'user', content: prompt},
		],
	});

	//   const result = chatCompletion.choices[0].message.content;
	const result = cleanAndTrimParagraph(text);
	// const result = text;

	if (result) {
		return result;
	} else {
		throw Error('returned text is null');
	}
}

function cleanAndTrimParagraph(paragraph: string): string {
	// Regular expression to allow only letters, numbers, spaces, ., !, ?
	const allowedCharactersRegex = /[a-zA-Z0-9 .!?']/g;

	// Match allowed characters, join them, and trim whitespace
	// return (paragraph.match(allowedCharactersRegex)?.join('') || '').trim();
	paragraph = paragraph.replace(/"/g, '').trim();
	return paragraph.replace(/(\r\n|\n|\r)/gm, '');
}

export async function getImagePromptFromScript(script: string) {
	const prompt = `My goal is to create a Youtube Short based on the following script. To create a background image for the video, I am using a text-to-video AI model. Please write suitable prompt for such a model based on this script: ${script}.\n\nNow return the prompt and nothing else.`;

	// const chatCompletion = await openai.chat.completions.create({
	// 	messages: [{role: 'user', content: prompt}],
	// 	model: 'gpt-4-turbo-preview',
	// 	temperature: 1.0, // high temperature for "creativeness"
	// });

	// const result = chatCompletion.choices[0].message.content;
	const {text} = await generateText({
		model: openai('gpt-3.5-turbo'),
		messages: [{role: 'user', content: prompt}],
	});

	const result = text;

	if (result) {
		return result;
	} else {
		throw Error('returned text is null');
	}
}

export async function dalleGenerate(prompt: string, savePath: string) {
	const response = await openai.images.generate({
		model: 'dall-e-3',
		prompt: prompt,
		size: '1024x1792',
		quality: 'standard',
		n: 1,
	});

	if (!response.data || !response.data[0]) {
		throw new Error('No image generated');
	}

	const url = response.data[0].url;
	const responseImage = await axios.get(url || '', {
		responseType: 'arraybuffer',
	});
	const buffer = Buffer.from(responseImage.data, 'binary');

	try {
		await fs.promises.writeFile(savePath, buffer);
	} catch (error) {
		console.error('Error saving the file:', error);
		throw error; // Rethrow the error so it can be handled by the caller
	}
}

export async function generateFluxImage(prompt: string) {
	const input = {
		prompt: 'An astronaut riding a rainbow unicorn, cinematic, dramatic',
		go_fast: true,
		megapixels: '1',
		num_outputs: 1,
		aspect_ratio: '9:16',
		output_format: 'jpg',
		output_quality: 70,
		num_inference_steps: 4,
	};

	const output = await replicate.run('black-forest-labs/flux-schnell', {
		input: input,
	});

	for (const img of output) {
		console.log(img);

		const filename = uuidv4() + '.jpg';
		const fullPath = path.join(process.cwd(), 'public/assets/image/' + filename);
		// writeFileSync(savePath, response.data);
		// writeFileSync(fullPath, img);
		await writeFile(fullPath, img);
	}
}

export async function generateSanaImage(prompt: string) {
	const input = {
		width: 720,
		height: 1080,
		prompt: prompt,
		guidance_scale: 5,
		negative_prompt: '',
		pag_guidance_scale: 2,
		num_inference_steps: 18,
	};
	const output = await replicate.run(
		'nvidia/sana:88312dcb9eaa543d7f8721e092053e8bb901a45a5d3c63c84e0a5aa7c247df33',
		{
			input: input,
		},
	);
	console.log(output);

	const filename = uuidv4() + '.jpg';
	const fullPath = path.join(process.cwd(), 'public/assets/image/' + filename);
	// writeFileSync(savePath, response.data);
	// writeFileSync(fullPath, img);
	await writeFile(fullPath, output);

	return filename;
}

export async function getImagePrompt(videoScript: string): Promise<any> {
	const x = 5;

	const prompt = `I’m creating YouTube Shorts based on the following script.
						For each short, I need a series of unique, sequence-based images that complement the script.
						Please generate ${x} image prompts for a text-to-image AI model, ensuring each prompt is aligned with the sequence of the script: ${videoScript}.
						The images should logically flow with the narrative and reflect the tone of the video.
						Return the prompts as an array of strings in the correct order, with no extra text.`;

	const {object} = await generateObject({
		model: openai('gpt-4o-2024-11-20'),
		schema: z.object({
			prompts: z.array(z.string()),
		}),
		prompt,
	});

	//   const result = chatCompletion.choices[0].message.content;
	const result = object;

	// console.log(result.prompts);

	if (result) {
		return result.prompts;
	} else {
		throw Error('returned text is null');
	}
}

export async function generateBatchImages(prompts: [], style: string = 'Digital artwork') {
	// Validate that prompts is an array of strings
	if (!Array.isArray(prompts) || prompts.some((prompt) => typeof prompt !== 'string')) {
		throw new Error('Invalid input: prompts must be an array of strings.');
	}

	const filenames = []; // Array to store filenames of saved images

	for (const prompt of prompts) {
		try {
			console.log(`Generating image for prompt: "${prompt}"`);

			// Define input configuration
			const input = {
				prompt: prompt + ` ${style}`,
				go_fast: true,
				megapixels: '1',
				num_outputs: 1,
				aspect_ratio: '9:16',
				output_format: 'jpg',
				output_quality: 70,
				num_inference_steps: 4,
			};

			// Call Replicate API to generate images
			const output = await replicate.run('black-forest-labs/flux-schnell', {input});

			// Save each generated image
			for (const img of output) {
				const filename = uuidv4() + '.jpg';
				const fullPath = path.join(process.cwd(), 'public/assets/image/' + filename);

				// Ensure directory exists
				mkdirSync(path.dirname(fullPath), {recursive: true});

				// Write the image file
				await writeFile(fullPath, img);
				console.log(`Image saved: ${fullPath}`);

				// Add filename to the result array
				filenames.push(filename);
			}
		} catch (error) {
			console.error(`Error processing prompt "${prompt}":`, error);
		}
	}

	console.log('Batch processing completed.');
	return filenames; // Return the array of filenames
}

function ensureDirectoryExists(dirPath: string): void {
	const resolvedPath = path.resolve(dirPath);

	if (!existsSync(resolvedPath)) {
		mkdirSync(resolvedPath, {recursive: true});
		console.log(`Directory created: ${resolvedPath}`);
	} else {
		console.log(`Directory already exists: ${resolvedPath}`);
	}
}
