import { prisma } from '@/lib/prisma';
import {NextApiRequest, NextApiResponse} from 'next';
import { NextResponse } from 'next/server';


export async function GET(request: Request) {
	try {
		const subscriptions = await prisma.subscriptionCatalog.findMany({
			where: {isActive: true},
			select: {
				id: true,
				name: true,
				price: true,
				currency: true,
				durationInDays: true,
				features: true,
				isFree: true,
			},
		});
		return NextResponse.json({success: true, data: subscriptions});
	} catch (error) {
		return NextResponse.json({success: false, message: 'Internal server error'}, {status: 500});
	}
}
