'use server';

import {prisma} from '@/lib/prisma';

export async function saveProductSettings(dataId: string, settings: any) {
	console.log('settings==>', {settings});
	if (settings) {
		const query = await prisma.urlData.update({
			where: {
				id: dataId,
			},
			data: {
				product_settings: settings,
			},	
		});

		// console.log(query);

		return true;
	}

	return false;
}
