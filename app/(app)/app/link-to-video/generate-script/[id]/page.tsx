'use server';

import { generateScripts } from '@/actions/generate-script';
import GenerateScriptPageContent from '@/components/pages/link-to-video/generate-script/GenerateScriptPageContent';
import {prisma} from '@/lib/prisma';

export default async function GenenrateScriptPage({params}: {params: Promise<{id: string}>}) {
	const dataId = (await params).id;

	const urlData = await prisma.urlData.findFirst({where: {id: dataId}});
	const scripts = await generateScripts(urlData?.id)
	console.log(scripts);
	return (
		<>
			<GenerateScriptPageContent urlData={urlData} scripts={scripts} />
		</>
	);
}
