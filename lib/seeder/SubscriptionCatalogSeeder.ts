import {prisma} from '@/lib/prisma';

// const prisma = new PrismaClient();

export default async function SubscriptionCatalogSeeder() {
	console.log('Checking and seeding SubscriptionCatalog...');

	const subscriptionPlans = [
		{
			name: 'Free Plan',
			price: 0.0,
			currency: 'USD',
			durationInDays: 30,
			features: ['Basic Feature A', 'Basic Feature B'],
			stripePriceId: null, // No Stripe price for free plans
			isActive: true,
			isFree: true,
		},
		{
			name: 'Basic Plan',
			price: 9.99,
			currency: 'USD',
			durationInDays: 30,
			features: ['Feature A', 'Feature B'],
			stripePriceId: 'price_123_basic',
			isActive: true,
		},
		{
			name: 'Pro Plan',
			price: 19.99,
			currency: 'USD',
			durationInDays: 30,
			features: ['Feature A', 'Feature B', 'Feature C'],
			stripePriceId: 'price_456_pro',
			isActive: true,
		},
	];

	for (const plan of subscriptionPlans) {
		const existingPlan = await prisma.subscriptionCatalog.findFirst({
			where: {name: plan.name},
		});

		if (!existingPlan) {
			await prisma.subscriptionCatalog.create({data: plan});
			console.log(`Created plan: ${plan.name}`);
		} else {
			console.log(`Plan already exists: ${plan.name}`);
		}
	}

	console.log('Seeding process completed.');
}
