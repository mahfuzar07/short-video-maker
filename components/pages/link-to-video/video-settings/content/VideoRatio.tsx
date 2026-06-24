'use client';
import React, {useEffect, useState} from 'react';
import {MdScreenshotMonitor, MdOutlineRectangle} from 'react-icons/md';
import {FaImage} from 'react-icons/fa';
import {IoGameControllerOutline} from 'react-icons/io5';
import {IoMdVideocam} from 'react-icons/io';
import {LuRectangleVertical, LuRectangleHorizontal} from 'react-icons/lu';

type ratioItems = {
	label: string;
	icon: JSX.Element;
	value: string;
};

export default function VideoRatio({triggerChange}) {
	const [selectRatio, SetSelectRatio] = useState<number>(0);

	const ratioItems: ratioItems[] = [
		{label: '9:16', icon: <LuRectangleVertical />, value: '9:16'},
		{label: '16:9', icon: <LuRectangleHorizontal />, value: '16:9'},
		{label: '1:1', icon: <MdOutlineRectangle />, value: '1:1'},
	];

	useEffect(() => {
		triggerChange(ratioItems[selectRatio].value);
	}, [selectRatio]);
	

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
						{ratioItems?.map((item, index) => (
							<div
								key={index}
								onClick={() => SetSelectRatio(index)}
								className={`relative z-10 flex items-center px-5 py-1.5 gap-1.5 rounded-xl cursor-pointer transition-all bg-content duration-300 text-base font-medium  text-white  ${
									selectRatio === index
										? 'bg-indigo-400/20 border border-indigo-500 text-white/100 hover:text-white/100 '
										: 'border border-transparent'
								}`}
							>
								{item?.icon}
								{item?.label}
							</div>
						))}
					</div>
				</div>
			</div>
		</div>
	);
}
