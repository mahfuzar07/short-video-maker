'use client';
import React, {useState} from 'react';

import {FaClock, FaImage, FaPlus, FaUser} from 'react-icons/fa';

import {FaClapperboard} from 'react-icons/fa6';
import {GiClapperboard} from 'react-icons/gi';
import {RiRobot2Line} from 'react-icons/ri';
import Link from 'next/link';
import CustomTab from '@/components/common/tab/CustomTab';
import ImagesTabContent from '../tab-content/ImagesTabContent';
import GamePlayTabContent from '../tab-content/GamePlayTabContent';
import StockTabContent from '../tab-content/StockTabContent';
import {IoMdColorPalette, IoMdVideocam} from 'react-icons/io';
import {IoGameControllerOutline} from 'react-icons/io5';

interface TabItem {
	label: string;
	icon: React.ReactNode;
	content: React.ReactNode;
}

export default function StyleSection() {
	const [activeTab, setActiveTab] = useState<number>(0);

	const tabItems: TabItem[] = [
		{label: 'Images', icon: <FaImage />, content: <ImagesTabContent />},
		{label: 'GamePlay', icon: <IoGameControllerOutline />, content: <GamePlayTabContent />},
		{label: 'Stock', icon: <IoMdVideocam />, content: <StockTabContent />},
	];

	return (
		<div className='mt-5'>
			<div
				className="relative z-10 flex items-center px-2 py-1 gap-1.5 rounded-full cursor-pointer transition-all duration-300 text-sm font-bold  text-white
			 text-white/100 hover:text-white/100"
			>
				<div className="bg-highlight p-1.5 rounded">
					<IoMdColorPalette />
				</div>

				<h5 className="text-2xl font-semibold">Style</h5>
			</div>
			<div className="mt-5">
				{/* <div className="flex items-center gap-3 justify-between">
					<CustomTab activeTab={activeTab} setActiveTab={setActiveTab} tabItems={tabItems} />
				</div>
				<div className="mt-5"> {tabItems[activeTab]?.content}</div> */}
				<ImagesTabContent/>
			</div>
		</div>
	);
}
