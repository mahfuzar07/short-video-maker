'use client';
import React, {useState} from 'react';
import {MdScreenshotMonitor, MdOutlineRectangle} from 'react-icons/md';
import {FaImage} from 'react-icons/fa';
import {IoGameControllerOutline} from 'react-icons/io5';
import {IoMdVideocam} from 'react-icons/io';
import {LuRectangleVertical, LuRectangleHorizontal} from 'react-icons/lu';
import { useDispatch } from 'react-redux';
import { setAspectRatio } from '@/redux/slices/createVideoSlice';

type ratioItems = {
	label: string;
	icon: JSX.Element;
	value: string;
};

export default function AspectRatioSection() {
	const dispatch = useDispatch()
	const [selectRatio, SetSelectRatio] = useState<number>(0);

	const ratioItems: ratioItems[] = [
		{label: '9:16', icon: <LuRectangleVertical />, value: ''},
		{label: '16:9', icon: <LuRectangleHorizontal />, value: ''},
		{label: '1:1', icon: <MdOutlineRectangle />, value: ''},
	];

	const selectAspectRatio = (index) => {
		SetSelectRatio(index === SetSelectRatio ? null : index);
		dispatch(setAspectRatio(ratioItems[index].label));
	}


	return (
		<div className="p-2">
			<div
				className="relative z-10 flex items-center gap-1.5 rounded-full cursor-pointer transition-all duration-300 text-sm font-bold  text-white
			 text-white/100 hover:text-white/100"
			>
				<div className="bg-highlight p-1.5 rounded">
					<MdScreenshotMonitor />
				</div>

				<h5 className="text-base font-semibold">Aspect Ratio</h5>
			</div>
			<div className="mt-3">
				<div className="flex items-center w-max bg_card p-1 rounded-full relative select-none">
					<div className="relative flex gap-2">
						{ratioItems?.map((item, index) => (
							<div
								key={index}
								onClick={() => selectAspectRatio(index)}
								className={`relative z-10 flex items-center px-2 py-1 gap-1.5 rounded-full cursor-pointer transition-all duration-300 text-sm font-bold  text-white ${
									selectRatio === index ? 'bg-content text-white/100 hover:text-white/100' : ''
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
