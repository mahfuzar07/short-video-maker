'use client';
import React, {useCallback, useState} from 'react';
import Link from 'next/link';
import VideoRatio from './content/VideoRatio';
import VideoPlatform from './content/VideoPlatform';
import VideoDuration from './content/VideoDuration';
import VideoLanguage from './content/VideoLanguage';
import VideoAudience from './content/VideoAudience';
import {platform} from 'os';
import {z} from 'zod';
import {saveVideoSettings} from '@/actions/video-settings';
import useNotify from '@/lib/hooks/useNotify';
import { useRouter } from 'next/navigation';

const VideoSettingPageContent: React.FC = ({urlData}) => {
	const router = useRouter()
	const {notify} = useNotify();

	const [settings, setSettings] = useState({
		platform: '',
		aspectRatio: '',
		duration: '',
		lang: '',
		audience: '',
	});

	// console.log({urlData});
	console.log({settings});
	const handleSettingChange = useCallback(
		(key: string, value: any) => {
			setSettings((prev) => ({...prev, [key]: value}));
		},
		[setSettings],
	);



	const submitData = async () => {
		try {
			const formSchema = z.object({
				platform: z.string(),
				aspectRatio: z.string(),
				duration: z.string(),
				lang: z.string(),
				audience: z.string().max(50).nullable(),
			});

			const validatedData = formSchema.parse(settings);

			console.log(validatedData);

			const saveStatus = await saveVideoSettings(urlData.id, validatedData);
			if (saveStatus) {
				notify('success', 'Success!', 'Your operation was successful.');
				router.push(`/app/link-to-video/edit-product/${urlData.id}`);
			} else {
				throw Error('Operation was unsuccessful, try again!');
			}
		} catch (error) {
			if (error instanceof z.ZodError) {
				// Handle validation errors
				console.error({errors: error.errors});
			}
			notify('error', 'Error!', 'Something went wrong. Please try again.');
		}
	};

	return (
		<div className="h-full p-2 lg:max-w-2xl max-w-full mx-auto">
			<h1 className="lg:text-3xl text-2xl font-bold">Video settings</h1>
			<div className="mt-5 w-full pb-14">
				<VideoPlatform triggerChange={(val: any) => handleSettingChange('platform', val)} />
				<VideoRatio triggerChange={(val: any) => handleSettingChange('aspectRatio', val)} />
				<VideoDuration triggerChange={(val: any) => handleSettingChange('duration', val)} />
				<VideoLanguage triggerChange={(val: any) => handleSettingChange('lang', val)} />
				<VideoAudience triggerChange={(val: any) => handleSettingChange('audience', val)} />
			</div>

			<div className="text-sm w-max flex items-center gap-5 fixed bottom-1 left-1/2 transform -translate-x-1/2  lg:-translate-x-1/4 z-[1000]">
				<Link
					href="/app/link-to-video"
					className="inline-flex items-center justify-center whitespace-nowrap gap-2.5 select-none text-label-md text-color-title transition-opacity ease-out focus-visible:outline-none focus-visible:shadow-focus disabled:cursor-not-allowed data-[loading=true]:cursor-progress disabled:text-color-disable bg-highlight hover:bg-content h-12 rounded-xl px-3 w-[152px]"
				>
					<div>Back</div>
				</Link>
				<button
					onClick={(e) => submitData()}
					className="inline-flex cursor-pointer items-center justify-center whitespace-nowrap gap-2.5 select-none text-label-md text-color-title transition-opacity ease-out focus-visible:outline-none focus-visible:shadow-focus disabled:cursor-not-allowed data-[loading=true]:cursor-progress disabled:text-color-disable bg-indigo-500 hover:bg-indigo-600 h-12 rounded-xl px-3 w-[152px]"
				>
					<div>Next</div>
				</button>
			</div>
		</div>
	);
};

export default VideoSettingPageContent;
