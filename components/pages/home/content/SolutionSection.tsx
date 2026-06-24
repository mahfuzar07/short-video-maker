'use client';
import TextInput from '@/components/common/input/TextInput';
import {Libre_Barcode_128_Text} from 'next/font/google';
import Image from 'next/image';
import React from 'react';
import {AiOutlineYoutube, AiOutlineOpenAI} from 'react-icons/ai';
import {IoMusicalNotesOutline} from 'react-icons/io5';
import {PiTiktokLogo} from 'react-icons/pi';
import {BiUserVoice} from 'react-icons/bi';

const SolutionSection = () => {
	const features = [
		{
			icon: '🎥',
			title: 'Create Youtube Shorts',
			description: "Make YouTube Shorts Using Content Produced By AI. There's Nothing To Record.",
		},
		{
			icon: '🎵',
			title: 'Background Music',
			description: 'Your Videos Require Background Music. Our Library Covers Countless Songs.',
		},
		{
			icon: '📱',
			title: 'Create Viral TikTok Videos',
			description:
				"Make Videos For TikTok That Become Popular. There's No Need To Lip Sync Or Dance.",
		},
		{
			icon: '🤖',
			title: '100% Powered By AI',
			description:
				'We Create Entertaining And Useful Material By Utilizing The Most Potent Models.',
		},
		{
			icon: '🔊',
			title: 'AI Generated Voiceovers',
			description: 'We Use The Latest AI Models To Generate Voiceovers For Your Videos.',
		},
	];

	return (
		<div className="container mx-auto text-white py-20">
			<div className="text-center max-w-3xl mx-auto">
				<h1 className="text-2xl md:text-4xl text-[#989898] font-bold mb-3">
					Never before has making popular faceless videos been so simple
				</h1>
			</div>

			<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3  mt-14">
				<div className="border-b border-r border-dotted border-purple-800 p-10">
					<div className="text-3xl mb-4">
						<AiOutlineYoutube />
					</div>
					<h3 className="text-xl font-semibold mb-2">Create Youtube Shorts</h3>
					<p className="text-gray-400">
						Make YouTube shorts using content produced by AI. There's nothing to record.
					</p>
				</div>
				<div className="border-b border-r border-dotted border-purple-800 p-10">
					<div className="text-3xl mb-4">
						<IoMusicalNotesOutline />
					</div>
					<h3 className="text-xl font-semibold mb-2">Background Music</h3>
					<p className="text-gray-400">
						Your videos require background music. Our library covers countless songs.
					</p>
				</div>
				<div className="border-b border-dotted border-purple-800 p-10">
					<div className="text-3xl mb-4">
						<PiTiktokLogo />
					</div>
					<h3 className="text-xl font-semibold mb-2">Create viral tiktok videos</h3>
					<p className="text-gray-400">
						Make videos for TikTok that become popular. There's no need to lip sync or dance.
					</p>
				</div>
				<div className="border-r border-dotted border-purple-800 p-10">
					<div className="text-4xl mb-4">
						<AiOutlineOpenAI />
					</div>
					<h3 className="text-xl font-semibold mb-2">100% Powered by AI</h3>
					<p className="text-gray-400">
						We create entertaining and useful material by utilizing the most potent models.
					</p>
				</div>
				<div className="border-r border-dotted border-purple-800 p-10">
					<div className="text-3xl mb-4">
						<BiUserVoice />
					</div>
					<h3 className="text-xl font-semibold mb-2">AI Generated Voiceovers</h3>
					<p className="text-gray-400">
						We Use The Latest AI Models To Generate Voiceovers For Your Videos.
					</p>
				</div>
			</div>
		</div>
	);
};

export default SolutionSection;
