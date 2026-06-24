import {NextApiRequest, NextApiResponse} from 'next';
import {PrismaClient} from '@prisma/client';
import {NextRequest, NextResponse} from 'next/server';

const prisma = new PrismaClient();

export async function GET(request: Request, {params}: {params: Promise<{id: string}>}) {
	const id = (await params).id;

	try {
		const subscription = await prisma.subscriptionCatalog.findUnique({
			where: {id: String(id)},
			select: {
				id: true,
				name: true,
				price: true,
				currency: true,
				durationInDays: true,
				features: true,
			},
		});

		if (!subscription) {
			return NextResponse.json({success: false, message: 'Subscription not found'}, {status: 404});
		}

		return NextResponse.json({success: true, data: subscription});
	} catch (error) {
		return NextResponse.json({success: false, message: 'Internal server error'}, {status: 500});
	}
}
