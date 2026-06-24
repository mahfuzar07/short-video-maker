'use server';

import EditProductPageContent from '@/components/pages/link-to-video/edit-product/EditProductPageContent';
import {prisma} from '@/lib/prisma';

export default async function EditProductPage({params}: {params: Promise<{id: string}>}) {
	const dataId = (await params).id;

	const urlData = await prisma.urlData.findFirst({where: {id: dataId}});
	return <>{urlData && <EditProductPageContent urlData={urlData} />}</>;
}
