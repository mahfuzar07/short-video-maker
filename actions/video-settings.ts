'use server';

import {prisma} from '@/lib/prisma';

export async function saveVideoSettings(dataId: string, settings: any) {
	console.log('settings==>', {settings});
	if (settings) {
		const query = await prisma.urlData.update({
			where: {
				id: dataId,
			},
			data: {
				video_settings: settings,
			},
		});

		console.log(query);

		return true;
	}

	return false;
}
