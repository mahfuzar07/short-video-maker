'use client';
import React, {useState} from 'react';
import CustomTab from '../../common/tab/CustomTab';
import {FaClock, FaPlus, FaUser} from 'react-icons/fa';
import VideosTabContent from './tab-content/VideosTabContent';
import SeriesTabContent from './tab-content/SeriesTabContent';
import {FaClapperboard} from 'react-icons/fa6';
import {GiClapperboard} from 'react-icons/gi';
import {RiRobot2Line} from 'react-icons/ri';
import Link from 'next/link';
import axios from 'axios';
import useSWR from 'swr';
import VideoCardComponent from './VideoCardComponent';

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

export default function DashboardPageContent() {
	const [activeTab, setActiveTab] = useState<number>(0);

	const tabItems: TabItem[] = [
		{label: 'Videos', icon: <GiClapperboard />, content: <VideosTabContent />},
		{label: 'Series', icon: <RiRobot2Line />, content: <SeriesTabContent />},
	];

	const fetchUserVideos = async (): Promise<VideoData[]> => {
		return axios.post('/api/data/user-videos').then((res) => res.data.data);
	};

	const {data: userVideos} = useSWR('/api/data/user-videos', fetchUserVideos);

	console.log('userVideos', userVideos);

	return (
		<div className="mt-5 container mx-auto px-5 ">
			<div className="flex items-center gap-3 justify-between mb-5">
				<CustomTab activeTab={activeTab} setActiveTab={setActiveTab} tabItems={tabItems} />
				<Link href="/app/create">
					<button className="inline-flex items-center justify-center whitespace-nowrap ring-offset-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 h-9 rounded-md  px-3 text-xs bg-purple-600  hover:bg-purple-500 text-white font-semibold shadow-[0_0_15px_rgba(43,34,250,0.5)] hover:shadow-[0_0_20px_rgba(43,34,250,0.7)] transition-all duration-300">
						<svg
							xmlns="http://www.w3.org/2000/svg"
							width="24"
							height="24"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="2"
							stroke-linecap="round"
							stroke-linejoin="round"
							className="lucide lucide-clapperboard h-4 w-4 mr-1"
						>
							<path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z"></path>
							<path d="m6.2 5.3 3.1 3.9"></path>
							<path d="m12.4 3.4 3.1 4"></path>
							<path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"></path>
						</svg>
						Create New Video
					</button>
				</Link>
			</div>
			<div className="mt-8 my-5 pb-14">
				<div className="mt-5">
					<div className="relative w-full rounded-2xl  bg_card p-8 overflow-hidden">
						<div className="grid grid-cols-1 lg:grid-cols-2 items-start md:items-center justify-between gap-6">
							<div className="space-y-4 max-w-xl col-span-1">
								<h2 className="text-4xl md:text-4xl font-bold dark:text-white">
									Welcome to StoryShort 👋
								</h2>
								<p className="text-xl text-zinc-400">
									Create faceless videos on Auto-Pilot for any purpose using AI, in seconds.
								</p>
								<div className="flex gap-3 pt-2">
									<button className="inline-flex items-center justify-center whitespace-nowrap ring-offset-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 h-11 rounded-md mb-8 px-2 text-sm bg-purple-600  hover:bg-purple-500 text-white font-semibold shadow-[0_0_15px_rgba(43,34,250,0.5)] hover:shadow-[0_0_20px_rgba(43,34,250,0.7)] transition-all duration-300">
										<svg
											xmlns="http://www.w3.org/2000/svg"
											width="24"
											height="24"
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											stroke-width="2"
											stroke-linecap="round"
											stroke-linejoin="round"
											className="lucide lucide-clapperboard h-4 w-4 mr-1"
										>
											<path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z"></path>
											<path d="m6.2 5.3 3.1 3.9"></path>
											<path d="m12.4 3.4 3.1 4"></path>
											<path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"></path>
										</svg>
										Create New Video
									</button>
								</div>
							</div>
							<div className="relative w-full aspect-video rounded-xl overflow-hidden col-span-1">
								<video
									src="https://strshrt.xyz/dinosaurs.mp4"
									autoplay=""
									playsinline=""
									class="absolute inset-0 w-full h-full object-cover"
								></video>
							</div>
						</div>
					</div>
				</div>

				<div className="mt-8 rounded-lg dark:border-neutral-800 border bg_card text-card-foreground shadow-sm p-4">
					<div className="flex justify-between">
						<div>
							<h1 className="text-md font-semibold flex items-center">
								<svg
									xmlns="http://www.w3.org/2000/svg"
									width="16"
									height="16"
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									stroke-width="2"
									stroke-linecap="round"
									stroke-linejoin="round"
									className="lucide lucide-film text-neutral-700 dark:text-zinc-400 mr-2 flex-shrink-0"
								>
									<rect width="18" height="18" x="3" y="3" rx="2"></rect>
									<path d="M7 3v18"></path>
									<path d="M3 7.5h4"></path>
									<path d="M3 12h18"></path>
									<path d="M3 16.5h4"></path>
									<path d="M17 3v18"></path>
									<path d="M17 7.5h4"></path>
									<path d="M17 16.5h4"></path>
								</svg>
								Recent videos
							</h1>
							<p className="text-neutral-400 text-xs">Recently created videos</p>
						</div>
						<div>
							<a className="text-sm flex items-center" href="/app/videos">
								View all{' '}
								<svg
									xmlns="http://www.w3.org/2000/svg"
									width="15"
									height="15"
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									stroke-width="2"
									stroke-linecap="round"
									stroke-linejoin="round"
									className="lucide lucide-arrow-right ml-2"
								>
									<path d="M5 12h14"></path>
									<path d="m12 5 7 7-7 7"></path>
								</svg>
							</a>
						</div>
					</div>

					<div className="mt-8">
						{userVideos && userVideos?.length > 0 ? (
							<div className="grid lg:grid-cols-4 grid-cols-1 gap-3">
								{userVideos.map((video) => (
									<VideoCardComponent
										key={video.id}
										id={video.id}
										image={video.images[0]}
										description={video.script}
									/>
								))}
							</div>
						) : (
							<div className="w-full flex items-center justify-center h-[250px] rounded-lg mx-auto">
								<div className="flex flex-col items-center text-center">
									<div className="flex items-center justify-center w-16 h-16 bg-gray-200 dark:bg-gray-800 rounded-full">
										<svg
											xmlns="http://www.w3.org/2000/svg"
											width="28"
											height="28"
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											strokeWidth="2"
											strokeLinecap="round"
											strokeLinejoin="round"
											className="lucide lucide-film text-gray-500 dark:text-gray-400"
										>
											<rect width="18" height="18" x="3" y="3" rx="2"></rect>
											<path d="M7 3v18"></path>
											<path d="M3 7.5h4"></path>
											<path d="M3 12h18"></path>
											<path d="M3 16.5h4"></path>
											<path d="M17 3v18"></path>
											<path d="M17 7.5h4"></path>
											<path d="M17 16.5h4"></path>
										</svg>
									</div>
									<h2 className="text-lg font-semibold mt-4">No video found</h2>
									<p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
										You didn't create any video yet.
									</p>
								</div>
							</div>
						)}
					</div>
				</div>
			</div>
		</div>
	);
}
