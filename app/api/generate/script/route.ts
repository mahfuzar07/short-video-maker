import {getVideoScript} from '@/utils/utils';
import type {NextApiRequest, NextApiResponse} from 'next';
import {NextResponse} from 'next/server';
import {z} from 'zod';

type ResponseData = {
	message: string;
};

const formSchema = z.object({
	topic: z.string().min(1).max(50),
	time: z.number().min(30).max(120),
	lang: z.enum(['en', 'fr', 'hi']).optional(),
});

export async function POST(request: Request) {
	try {
		const body = await request.json();

		console.log(body);
		const validatedData = formSchema.parse(body);

		const script = await getVideoScript(validatedData.topic, validatedData.time);

		return NextResponse.json({script: script});
	} catch (error) {
		if (error instanceof z.ZodError) {
			// Handle validation errors
			return NextResponse.json({errors: error.errors});
		}
		return NextResponse.json({message: 'Error'}, {status: 500});
	}
}
