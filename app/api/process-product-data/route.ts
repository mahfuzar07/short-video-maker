import {
	getVideoScript,
	generateAudio,
	getWordTimestamps,
	generateMurfAudio,
	getImagePrompt,
	generateBatchImages,
} from '@/utils/utils';
import {NextResponse} from 'next/server';
import {z} from 'zod';
import {prisma} from '@/lib/prisma';
import {auth} from '@/auth.config';

const RENDER_URL = 'http://localhost:4000/render';

// const images = [
// 	'https://revideo-example-assets.s3.amazonaws.com/12c4cb20-36b8-4ccf-a1bd-7a68b6b47173/image-0.png',
// 	'https://revideo-example-assets.s3.amazonaws.com/12c4cb20-36b8-4ccf-a1bd-7a68b6b47173/image-1.png',
// 	'https://revideo-example-assets.s3.amazonaws.com/12c4cb20-36b8-4ccf-a1bd-7a68b6b47173/image-2.png',
// 	'https://revideo-example-assets.s3.amazonaws.com/12c4cb20-36b8-4ccf-a1bd-7a68b6b47173/image-3.png',
// 	'https://revideo-example-assets.s3.amazonaws.com/12c4cb20-36b8-4ccf-a1bd-7a68b6b47173/image-4.png',
// ];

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

const formSchema = z.object({
	script: z.string().min(1),
	data_id: z.string().min(10),
});

const storeData = async (data: any) => {
	return await prisma.renderData.create({data: data});
};

export async function POST(request: Request) {
	const body = await request.json();
	const protocol = request.headers.get('x-forwarded-proto') || 'http';
	const host = request.headers.get('host');
	const {user} = await auth();
	const validatedData = formSchema.parse(body);

	const urlData = await prisma.urlData.findFirst({where: {id: validatedData.data_id}});
	// return NextResponse.json(user);

	// const textScript = await getVideoScript(body.topic);
	const textScript = validatedData.script;
	const images = urlData?.data?.images;
	const voiceId = 'en-UK-stanley';
	const musicUrl = '/sounds/Brand%20New%2030s.mp3';

	const audio = await generateMurfAudio(textScript, voiceId);
	const words = await getWordTimestamps(audio.fullPath);

	const storedData = await storeData({
		userId: user.id,
		type: 'PRODUCT',
		script: validatedData.script,
		styleId: '',
		aspectRatio: urlData?.video_settings?.aspectRatio,
		voiceId: voiceId,
		musicUrl: musicUrl,
		images: images,
		audioUrl: `${protocol}://${host}/assets/audio/${audio.filename}`,
		words: words,
	});

	return NextResponse.json(storedData);
}
