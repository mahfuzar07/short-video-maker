'use client';
import React, {useEffect, useState} from 'react';
import {MdScreenshotMonitor, MdOutlineRectangle} from 'react-icons/md';
import {FaImage} from 'react-icons/fa';
import {IoGameControllerOutline} from 'react-icons/io5';
import {IoMdVideocam} from 'react-icons/io';
import {LuRectangleVertical, LuRectangleHorizontal} from 'react-icons/lu';
import {Button, Modal, Select, Input, Form} from 'antd';
import {debounce} from 'lodash'
const {TextArea} = Input;

export default function VideoAudience({triggerChange}) {
	const [value, setValue] = useState<string | number | null>(null);

	const handleValueChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
		setValue(e.target.value);
	};

	const handleChange = debounce((txt) => {
		triggerChange(txt);
		setValue(txt);
	}, 300);
	

	return (
		<div className="flex flex-col py-1 cursor-pointer gap-2 rounded-md mt-5 px-2">
			<div className="flex items-center gap-2">
				<h6 className="font-semibold text-base text-slate-200 line-clamp-1 overflow-hidden">
					Target audience
				</h6>
				<span className="text-base text-slate-500 font-semibold">(Optional)</span>
			</div>

			<div className="py-2 font-medium text-sm">
				<TextArea
					autoSize={{minRows: 4, maxRows: 5}}
					placeholder="e.g outdoor lover"
					className={`w-full custom_input`}
					// value={value}
					onChange={(e) => handleChange(e.currentTarget.value)}
				/>
			</div>
		</div>
	);
}
