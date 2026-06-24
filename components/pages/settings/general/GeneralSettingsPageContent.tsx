'use client';
import React, {useState} from 'react';
// import CustomTab from '../../common/tab/CustomTab';
import {FaClock, FaPlus, FaUser} from 'react-icons/fa';
// import VideosTabContent from './tab-content/VideosTabContent';
// import SeriesTabContent from './tab-content/SeriesTabContent';
import {FaClapperboard} from 'react-icons/fa6';
import {GiClapperboard} from 'react-icons/gi';
import {RiRobot2Line} from 'react-icons/ri';
import Link from 'next/link';
import axios from 'axios';
import useSWR from 'swr';
import UserProfileEdit from './UserProfileEdit';
// import VideoCardComponent from './VideoCardComponent';

interface TabItem {
	label: string;
	icon: React.ReactNode;
	content: React.ReactNode;
}

interface Word {
	word: string;
	start: number;
	end: number;
	confidence: number;
	punctuated_word: string;
}

interface VideoData {
	id: string;
	script: string;
	styleId: string;
	aspectRatio: string;
	musicUrl: string;
	voiceId: string;
	images: string[];
	audioUrl: string;
	words: Word[];
	userId: string;
	createdAt: string; // ISO 8601 date string
	updatedAt: string; // ISO 8601 date string
}

export default function GeneralSettingsPageContent() {
	// const [activeTab, setActiveTab] = useState<number>(0);

	// const tabItems: TabItem[] = [
	// 	{label: 'Videos', icon: <GiClapperboard />, content: <VideosTabContent />},
	// 	{label: 'Series', icon: <RiRobot2Line />, content: <SeriesTabContent />},
	// ];

	// const fetchUserVideos = async (): Promise<VideoData[]> => {
	// 	return axios.post('/api/data/user-videos').then((res) => res.data.data);
	// };

	// const {data: userVideos} = useSWR('/api/data/user-videos', fetchUserVideos);

	// console.log('userVideos', userVideos);

	return (
		<div className="mt-5 container mx-auto px-5">
			{/* <div className="mt-8 my-5"> {tabItems[activeTab]?.content}</div> */}
			<UserProfileEdit />
		</div>
	);
}
