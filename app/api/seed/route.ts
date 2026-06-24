import {prisma} from '@/lib/prisma';
import {SubscriptionCatalogSeeder} from '@/lib/seeder';
import { NextResponse } from 'next/server';

export async function GET(request: Request) {
	SubscriptionCatalogSeeder()
		.catch((e) => {
			console.error('Error during seeding:', e);
			process.exit(1);
		})
		.finally(async () => {
			await prisma.$disconnect();
		});
    
        return NextResponse.json({msg: "Seeding Successfull"})
}
