'use client';
import TextInput from '@/components/common/input/TextInput';
import Image from 'next/image';
import React from 'react';
import {FcGoogle} from 'react-icons/fc';

const TrendingReelsMakerSection = () => {
	return (
		<div className="py-20 relative container mx-auto flex items-center text-white">
			<div className="hero_bg_grad_2"></div>
			<div className="hero_bg_2"></div>
			<div className="flex flex-col md:flex-row items-center bg-transparent w-full sm:gap-5 shadow_3 bg_card p-10 rounded-md z-[100]">
				{/* Left Section */}
				<div className="w-full md:w-1/2 mx-auto px-5 py-5">
					<div className="max-w-md">
						<h1 className="text-2xl md:text-4xl font-bold mb-4">
							Trending <span className="text-purple-500">AI reels </span>
							maker
						</h1>
						<p className="text-gray-400 text-sm mb-6">
							Use our AI reel generator to increase your Instagram presence by creating reels that
							adhere to current trends. Keep your content interesting and fresh by creating reels
							that correspond with current trends.
						</p>
					</div>

					<button className="ring-1 ring-purple-600 px-6 py-3 rounded-lg font-semibold transition">
						<h1 className="m-0 font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-purple-400">
							Get started today
						</h1>
					</button>
				</div>

				{/* Right Section */}
				<div className="hidden md:w-1/2 relative md:flex items-center justify-center">
					<div className="flex items-center justify-center absolute inset-0">
						<div className="bg-gradient-to-br from-pink-500 to-purple-500 rounded-xl h-[580px] transform rotate-[80deg] w-[350px] opacity-50"></div>
					</div>
					<div className="relative w-[280px] h-[350px] mt-[90px] object-cover rounded-lg ring ring-purple-500">
						<Image
							src="/ai/image_9.jpg"
							fill
							alt="Abstract"
							className="w-full h-full object-cover rounded-md"
						/>
					</div>
					<div className="relative w-[280px] h-[350px] object-cover rounded-lg ml-[-60px] mt-[-120px] ring ring-purple-500">
						<Image
							src="/ai/image_1.jpg"
							fill
							alt="Abstract"
							className="w-full h-full object-cover rounded-md"
						/>
					</div>
				</div>
			</div>
		</div>
	);
};

export default TrendingReelsMakerSection;
