'use server';

import {prisma} from '@/lib/prisma';
import {getProductVideoScript} from '@/utils/utils';

export async function generateScripts(dataId: string) {
	// console.log('settings==>', {settings});
	if (dataId) {
		const query = await prisma.urlData.findFirst({where: {id: dataId}});

		const motivations = ['Product Highlights', 'Brand Story', 'Special Offers', 'Trending Topics'];
		// console.log(query);
        const generated_scripts = []
        
		for (const motive of motivations) {
			const script = await getProductVideoScript(
				query?.product_settings.name,
				query?.product_settings.desc,
				motive,
				query?.video_settings.duration,
			);

            generated_scripts.push({motive, script});
		}

		return generated_scripts;
	}

	return false;
}
