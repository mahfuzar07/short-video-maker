import axios from 'axios';
import {NextResponse} from 'next/server';

export async function POST(request: Request) {
	// const body = await request.json();

	try {
		const voices = await axios.get('https://api.murf.ai/v1/speech/voices', {
			headers: {
				'Content-Type': 'application/json',
				'api-key': process.env.MURF_API_KEY || '',
			},
		});

		return NextResponse.json(voices.data);
	} catch (error) {
		return NextResponse.json({error: ''});
	}
}
