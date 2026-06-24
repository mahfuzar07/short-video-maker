import {auth} from '@/auth.config';
import {prisma} from '@/lib/prisma';
import {NextResponse} from 'next/server';
import axios from 'axios';

interface ScrapingOptions {
	useChrome: boolean;
	premiumProxy: boolean;
	proxyCountry: string | null;
	waitForNetworkRequests: boolean;
}

interface ScrapingRequest {
	url: string;
	options: ScrapingOptions;
}

async function scrapeWebsite(targetUrl: string): Promise<any> {
	const username = 'hazad';
	const apiKey = 'rkJkXzXOFYeVhIozOIhqLR6sc';
	const apiEndPoint = 'http://api.scraping-bot.io/scrape/retail';
	const auth = `Basic ${Buffer.from(`${username}:${apiKey}`).toString('base64')}`;

	const scrapingRequest: ScrapingRequest = {
		url: targetUrl,
		options: {
			useChrome: false,
			premiumProxy: false,
			proxyCountry: null,
			waitForNetworkRequests: false,
		},
	};

	const headers = {
		Accept: 'application/json',
		Authorization: auth,
	};

	try {
		const response = await axios.post(apiEndPoint, scrapingRequest, {headers});
		return response.data;
	} catch (error) {
		console.error('Error:', error);
		throw error;
	}
}

const storeUrlData = async (url: string, urlData: any) => {
	const exists = await prisma.urlData.findFirst({
		where: {
			url: url,
		},
	});

	if (!exists) {
		const info = await prisma.urlData.create({data: {url: url, data: urlData}});

		return info;
	}

	return exists;
};

export async function POST(request: Request) {
	try {
		const body = await request.json();
		const {user} = await auth();
		if (!user?.id) {
			throw Error('User does not exists');
		}

		const exists = await prisma.urlData.findFirst({
			where: {
				url: body.targetUrl,
			},
		});

		if (exists) return NextResponse.json({data: exists});

		const query = await scrapeWebsite(body.targetUrl);
		console.log(query.data);

		const dataStore = storeUrlData(body.targetUrl, query.data);

		return NextResponse.json({data: dataStore});
	} catch (error) {
		console.log(error);
		return NextResponse.json({message: error}, {status: 500});
	}
}
