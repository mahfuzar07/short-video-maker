'use client';
import React, {useEffect, useState} from 'react';
import {MdScreenshotMonitor, MdOutlineRectangle} from 'react-icons/md';
import {FaImage} from 'react-icons/fa';
import {IoGameControllerOutline} from 'react-icons/io5';
import {IoMdVideocam} from 'react-icons/io';
import {LuRectangleVertical, LuRectangleHorizontal} from 'react-icons/lu';
import {Button, Modal, Select, Form} from 'antd';

type languageItems = {
	label: string;
	value: string;
};

export default function VideoLanguage({triggerChange}) {
	const [selectedLanguage, setSelectedLanguage] = useState<string>('en');

	const languageItems: languageItems[] = [
		{label: 'English', value: 'en'},
		{label: 'French', value: 'fr'},
		{label: 'Hindi', value: 'hi'},
	];

	useEffect(() => {
		triggerChange(selectedLanguage);
	}, [selectedLanguage]);

	return (
		<div className="mt-8 px-2">
			<div
				className="relative z-10 flex items-center gap-1.5 rounded-full cursor-pointer transition-all duration-300 text-sm font-bold  text-white
			 text-white/100 hover:text-white/100"
			>
				<h5 className="text-base font-semibold">Select Language</h5>
			</div>

			<div className="mt-2 max-w-xs">
				<Select
					showSearch
					defaultValue={selectedLanguage}
					
					placeholder="Select Language"
					optionFilterProp="label"
					className="w-full"
					// onChange={handleLanguageChange}
					filterSort={(optionA, optionB) =>
						(optionA?.label ?? '').toLowerCase().localeCompare((optionB?.label ?? '').toLowerCase())
					}
					options={languageItems}
					onChange={e => setSelectedLanguage(e)}
				/>
			</div>
		</div>
	);
}
