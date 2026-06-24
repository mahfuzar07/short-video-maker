import {generateFluxImage, generateSanaImage} from '@/utils/utils';
import {NextResponse} from 'next/server';

export async function GET(request: Request) {
	const imgRes = await generateSanaImage(
		'Symmetry of the Taj Mahal: A front-facing symmetrical view of the Taj Mahal, with its central dome and minarets framed by a clear blue sky, perfectly reflected in the long, rectangular water fountain.',
	);

	console.log(imgRes);


	return NextResponse.json({msg: 'working'});
}
