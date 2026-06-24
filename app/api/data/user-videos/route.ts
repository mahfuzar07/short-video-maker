import {auth} from '@/auth.config';
import {prisma} from '@/lib/prisma';
import {NextResponse} from 'next/server';

export async function POST(request: Request) {
	try {
		// const body = await request.json();
		const {user} = await auth();
		if (!user?.id) {
			throw Error('User does not exists');
		}
		const query = await prisma.renderData.findMany({where: {userId: user.id}});

		// console.log(query);

		return NextResponse.json({data: query});
	} catch (error) {
        console.log(error);
		return NextResponse.json({message: error}, {status: 500});
	}
}
