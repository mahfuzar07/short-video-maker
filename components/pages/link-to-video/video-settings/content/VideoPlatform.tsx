'use client';
import React, {useEffect, useState} from 'react';
import {
	FaFacebookF,
	FaInstagram,
	FaTiktok,
	FaYoutube,
	FaSnapchatGhost,
	FaLinkedinIn,
} from 'react-icons/fa';
import {FaXTwitter} from 'react-icons/fa6';

type ratioItems = {
	label: string | null;
	icon: JSX.Element | null;
	value: string;
};

export default function VideoPlatform({triggerChange}) {
	const [selectRatio, SetSelectRatio] = useState<number>(0);

	const ratioItems: ratioItems[] = [
		{label: 'General', icon: null, value: 'general'},
		{label: null, icon: <FaFacebookF />, value: 'facebook'},
		{label: null, icon: <FaInstagram />, value: 'instagram'},
		{label: null, icon: <FaTiktok />, value: 'tiktok'},
		{label: null, icon: <FaYoutube />, value: 'youtube'},
		{label: null, icon: <FaXTwitter />, value: 'twitter'},
		{label: null, icon: <FaSnapchatGhost />, value: 'snapchat'},
		{label: null, icon: <FaLinkedinIn />, value: 'linkedinin'},
	];

	useEffect(() => {
		triggerChange(ratioItems[selectRatio].value);
	}, [selectRatio]);

	return (
		<div className="px-2">
			<div
				className="relative z-10 flex items-center gap-1.5 rounded-full cursor-pointer transition-all duration-300 text-sm font-bold  text-white
			 text-white/100 hover:text-white/100"
			>
				<h5 className="text-base font-semibold">Platform</h5>
			</div>
			<div className="mt-3">
				<div className="flex items-center w-max rounded-full relative select-none">
					<div className="relative flex gap-3">
						{ratioItems?.map((item, index) => (
							<div
								key={index}
								onClick={() => SetSelectRatio(index)}
								className={`relative z-10 flex items-center  gap-1.5 rounded-xl cursor-pointer transition-all bg-content duration-300 text-base font-medium  text-white ${
									item.icon ? 'px-3 py-1 text-xl' : 'px-5 py-1.5'
								}  ${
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
