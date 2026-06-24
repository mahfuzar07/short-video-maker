'use client';
import TextAreaInput from '@/components/common/input/TextAreaInput';
import TextInput from '@/components/common/input/TextInput';
import {Button, Modal, Spin, Form, message, Upload, Select} from 'antd';
import Link from 'next/link';
import {PlusOutlined, InboxOutlined} from '@ant-design/icons';
import React, {useState, ChangeEvent} from 'react';
import CustomTab from '@/components/common/tab/CustomTab';
import SelectScript from './tab-content/SelectScript';
import WriteScript from './tab-content/WriteScript';
import {FaImage} from 'react-icons/fa';
import {IoGameControllerOutline} from 'react-icons/io5';
import {useRouter} from 'next/navigation';
import { z } from 'zod';
import axios from 'axios';

interface TabItem {
	label: string;
	icon: React.ReactNode | null;
	content: React.ReactNode;
}

const GenerateScriptPageContent: React.FC = ({urlData, scripts}) => {
	const router = useRouter();
	const [activeTab, setActiveTab] = useState<number>(0);
	const [script, setScript] = useState('');

	const tabItems: TabItem[] = [
		{
			label: 'Choose script from AI',
			icon: null,
			content: <SelectScript scripts={scripts} setScript={setScript} />,
		},
		{label: 'Use your own script', icon: null, content: <WriteScript />},
	];

	console.log(urlData);
	const processData = async () => {
		console.log(urlData.id);
		// return true
		try {
			const formSchema = z.object({
				script: z.string().min(1),
				data_id: z.string().min(1),
			});

			const validatedData = formSchema.parse({
				script: script,
				data_id: urlData.id,
			});

			const resData = await axios
				.post('/api/process-product-data', validatedData)
				.then((res) => res.data);

			console.log(resData);

			router.push(`/app/preview/${resData.id}`);

			// dispatch(setWords(resData.words));
			// dispatch(setImages(resData.images));
			// dispatch(setAudioUrl(resData.audioUrl));
		} catch (error) {
			console.error(error);
		}
	};
	return (
		<div className="p-2 lg:max-w-3xl max-w-full mx-auto pb-14">
			<h1 className="lg:text-3xl text-2xl font-bold text-center">Choose or create your script</h1>
			<div className="mt-5">
				<div className="flex items-center gap-3 justify-center">
					<CustomTab activeTab={activeTab} setActiveTab={setActiveTab} tabItems={tabItems} />
				</div>
				<div className="mt-5"> {tabItems[activeTab]?.content}</div>
			</div>

			<div className="text-sm w-max flex items-center gap-5 fixed bottom-1 left-1/2 transform -translate-x-1/2  lg:-translate-x-1/4 z-[1000]">
				<Link
					href="/app/link-to-video/edit-product"
					className="inline-flex items-center justify-center whitespace-nowrap gap-2.5 select-none text-label-md text-color-title transition-opacity ease-out focus-visible:outline-none focus-visible:shadow-focus disabled:cursor-not-allowed data-[loading=true]:cursor-progress disabled:text-color-disable bg-highlight hover:bg-content h-12 rounded-xl px-3 w-[152px]"
				>
					<div>Back</div>
				</Link>
				<button
					onClick={(e) => processData()}
					// href="/app/link-to-video/product-preview"
					className="inline-flex cursor-pointer items-center justify-center whitespace-nowrap gap-2.5 select-none text-label-md text-color-title transition-opacity ease-out focus-visible:outline-none focus-visible:shadow-focus disabled:cursor-not-allowed data-[loading=true]:cursor-progress disabled:text-color-disable bg-indigo-500 hover:bg-indigo-600 h-12 rounded-xl px-3 w-[152px]"
				>
					<div>Next</div>
				</button>
			</div>
		</div>
	);
};

export default GenerateScriptPageContent;
