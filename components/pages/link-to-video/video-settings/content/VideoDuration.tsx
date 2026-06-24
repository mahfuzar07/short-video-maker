'use client';
import React, {useEffect, useState} from 'react';
import {MdScreenshotMonitor, MdOutlineRectangle} from 'react-icons/md';
import {FaImage} from 'react-icons/fa';
import {IoGameControllerOutline} from 'react-icons/io5';
import {IoMdVideocam} from 'react-icons/io';
import {LuRectangleVertical, LuRectangleHorizontal} from 'react-icons/lu';

type durationItems = {
	label: string;
	value: string;
};

export default function VideoDuration({triggerChange}) {
	const [selectDuration, SetSelectDuration] = useState<number>(0);

	const durationItems: durationItems[] = [
		{label: '15 s', value: '15'},
		{label: '30 s', value: '30'},
		{label: '60 s', value: '60'},
	];

	useEffect(() => {
		triggerChange(durationItems[selectDuration].value);
	}, [selectDuration]);

	return (
		<div className="mt-8 px-2">
			<div
				className="relative z-10 flex items-center gap-1.5 rounded-full cursor-pointer transition-all duration-300 text-sm font-bold  text-white
			 text-white/100 hover:text-white/100"
			>
				<h5 className="text-base font-semibold">Aspect Ratio</h5>
			</div>
			<div className="mt-3">
				<div className="flex items-center w-max rounded-full relative select-none">
					<div className="relative flex gap-3">
						{durationItems?.map((item, index) => (
							<div
								key={index}
								onClick={() => SetSelectDuration(index)}
								className={`relative z-10 flex items-center px-5 py-1.5 gap-1.5 rounded-xl cursor-pointer transition-all bg-content duration-300 text-base font-medium  text-white  ${
									selectDuration === index
										? 'bg-indigo-400/20 border border-indigo-500 text-white/100 hover:text-white/100 '
										: 'border border-transparent'
								}`}
							>
								{item?.label}
							</div>
						))}
					</div>
				</div>
			</div>
		</div>
	);
}
