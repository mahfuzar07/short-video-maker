import fs from 'fs';
import {NextResponse} from 'next/server';
import path from 'path';

const listMp3Files = () => {
	const mp3Directory = path.join(process.cwd(), 'public', 'sounds'); // Assuming MP3s are stored in `public/mp3`

	if (!fs.existsSync(mp3Directory)) {
		throw new Error('MP3 directory not found');
	}

	// Filter for .mp3 files
	const files = fs.readdirSync(mp3Directory).filter((file) => file.endsWith('.mp3'));
	return files;
};

export async function GET(request: Request) {
	// const body = await request.json();

	try {
		let files = listMp3Files();
		files = files.map((x) => {
			return {
				title: x.replace('.mp3', ''),
				subtitle: x.replace('.mp3', ''),
				src: `/sounds/${encodeURIComponent(x)}`,
			};
		});
		// console.log(files);

		return NextResponse.json({files});
	} catch (error) {
		return NextResponse.json({error: ''});
	}
}
