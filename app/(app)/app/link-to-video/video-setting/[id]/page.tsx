import VideoSettingPageContent from '@/components/pages/link-to-video/video-settings/VideoSettingPageContent';
import {prisma} from '@/lib/prisma';

export default async function VideoSettingPage({params}: {params: Promise<{id: string}>}) {
	const dataId = (await params).id;

	const urlData = await prisma.urlData.findFirst({where: {id: dataId}});
	// console.log(urlData);
	return <>{urlData && <VideoSettingPageContent urlData={urlData} />}</>;
}
