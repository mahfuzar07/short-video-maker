import {prisma} from '@/lib/prisma';

export async function getRenderData(id: string) {
	const renderData = await prisma.renderData.findFirstOrThrow({where: {id: id}});

	console.log(renderData);
	return {
		props: {renderData},
	};
}
