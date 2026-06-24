'use client';
import TextInput from '@/components/common/input/TextInput';
import {Libre_Barcode_128_Text} from 'next/font/google';
import Image from 'next/image';
import React from 'react';
import {FcGoogle} from 'react-icons/fc';
import {FaArrowRightLong} from 'react-icons/fa6';

const AvatarSection = () => {
	const flags = [
		{flag: '/flag/Flag_Us.png', country: 'US English'},
		{flag: '/flag/Flag_Uk.png', country: 'UK English'},
		{flag: '/flag/Flag_Germany.png', country: 'German'},
		{flag: '/flag/Flag_Spain.png', country: 'Spain'},
		{flag: '/flag/Flag_China.png', country: 'China'},
		{flag: '/flag/Flag_Italy.png', country: 'Italy'},
	];
	return (
		<div className="container mx-auto text-white py-20">
			<div className="text-center">
				<h1 className="text-2xl md:text-4xl font-bold mb-3">
					Completely <span className="text-purple-500"> AI - Powered </span>
					Video Generator
				</h1>
				<p className="text-gray-400 text-base mb-6">
					StoryShort can create any type of video in seconds
				</p>
			</div>
			<div className="flex flex-col md:flex-row items-center w-full sm:gap-5 p-10 rounded-md mt-12 bg_card">
				{/* Left Section */}
				<div className="w-full md:w-1/2 mx-auto px-5 py-5">
					<div className="max-w-lg">
						<h1 className="text-xl md:text-3xl font-bold mb-4">
							Create videos that accommodate your audience's diversity
						</h1>
						<ul className="p-1 list-disc space-y-2 ml-4">
							<li className="text-gray-400 text-sm">
								Showcase <strong className="text-white">more than 140</strong> AI avatars to your
								audience.
							</li>
							<li className="text-gray-400 text-sm ">
								Create more <strong className="text-white">diverse and inclusive</strong> videos.
							</li>
							<li className="text-gray-400 text-sm">
								Create your own <strong className="text-white">AI Avatar</strong> (your digital
								twin)
							</li>
						</ul>
					</div>

					<button className="mt-5 ring-1 ring-purple-600 px-6 py-2 rounded-lg font-semibold transition">
						<h1 className="m-0 font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-purple-400">
							See all avatar
						</h1>
					</button>
				</div>

				{/* Right Section */}
				<div className="hidden md:w-1/2 relative md:flex items-center justify-center">
					<div className="relative w-[180px] h-[300px] rounded-lg border border-slate-500 rotate-[3deg]">
						<Image src="/ai/image_4.jpg" fill alt="Abstract" className="object-cover" />
					</div>
					<div className="relative w-[180px] h-[330px] object-cover overflow-hidden rounded-lg border border-slate-500 rotate-[-6deg] clip_path_2 z-[100] ml-[-50px]">
						<Image src="/ai/image_3.jpg" fill alt="Abstract" className="object-cover" />
					</div>

					<div className="relative w-[180px] h-[320px] rounded-lg overflow-hidden border border-slate-500 clip_path_1 z-[100] ml-[-50px] rotate-[6deg]">
						<Image src="/ai/image_2.jpg" fill alt="Abstract" className="object-cover" />
					</div>

					<div className="relative w-[150px] h-[270px] object-cover rounded-lg overflow-hidden border border-slate-500 clip_path_1 z-[100] ml-[-50px] rotate-[6deg] mt-[40px]">
						<Image src="/ai/image_17.webp" fill alt="Abstract" className="object-cover" />
					</div>
				</div>
			</div>

			{/* others section  */}

			<div className="grid grid-cols-3 gap-5 mt-10 relative">
				<div className="hero_bg_grad_1"></div>
				<div className="col-span-1">
					<div className="p-5 rounded-md bg_card">
						<div className="h-[300px] w-full">
							<div className="relative w-full h-full rounded-lg overflow-hidden">
								<Image src="/ai/image_12.jpg" fill alt="Abstract" className="object-cover" />
							</div>
						</div>
						<div className="max-w-lg mt-3">
							<p className="text-sm md:text-base font-normal mb-2 text-[#6213AB]">
								Animation Videos
							</p>
							<h1 className="text-xl md:text-2xl font-medium mb-4">
								Create videos that accommodate your audience's diversity
							</h1>
							<ul className="p-1 list-disc space-y-1 ml-4">
								<li className="text-gray-400 text-sm">
									Showcase <strong className="text-white"> more than 140</strong> AI avatars to your
									audience.
								</li>
								<li className="text-gray-400 text-sm ">
									Create more <strong className="text-white">diverse and inclusive</strong> videos.
								</li>
								<li className="text-gray-400 text-sm">
									Create your own <strong className="text-white">AI Avatar</strong> (your digital
									twin)
								</li>
							</ul>
						</div>
						<button className="text-[#D23182] text-base font-medium mt-3 flex items-center gap-2 capitalize">
							Test all language <FaArrowRightLong className="rotate-[-45deg] font-normal" />
						</button>
					</div>
				</div>
				<div className="col-span-1">
					<div className="p-5 rounded-md bg_card">
						<div className="max-w-lg">
							<p className="text-sm md:text-base font-normal mb-2 text-[#6213AB]">AI Language</p>
							<h1 className="text-xl md:text-2xl font-medium mb-4">
								Quality Text to Voice Recordings <span className="text-purple-500"> With AI</span>
							</h1>
						</div>
						<button className="text-[#D23182] text-base font-medium flex items-center gap-2">
							Hear & Text Language <FaArrowRightLong className="rotate-[-45deg] font-normal" />
						</button>
						<div className="h-[300px] w-full mt-3">
							<div className="relative w-full h-full rounded-lg overflow-hidden">
								<Image src="/ai/image_9.jpg" fill alt="Abstract" className="object-cover" />
							</div>
						</div>

						<div className="grid grid-cols-3 gap-3 mt-4">
							{flags.map((item, index) => (
								<div
									key={index}
									className="flex items-center gap-1 px-2 py-1.5 shadow rounded-full bg-slate-600/20"
								>
									<div className="relative w-[25px] h-[25px] rounded-full overflow-hidden border border-slate-500">
										<Image src={item.flag} fill alt="Abstract" className="object-cover" />
									</div>
									<span className="text-xs">{item.country}</span>
								</div>
							))}
						</div>
					</div>
				</div>
				<div className="col-span-1">
					<div className="p-5 rounded-md bg_card">
						<div className="h-[300px] w-full">
							<div className="relative w-full h-full rounded-lg overflow-hidden">
								<Image src="/ai/image_1.jpg" fill alt="Abstract" className="object-cover" />
							</div>
						</div>
						<div className="max-w-lg mt-3">
							<p className="text-sm md:text-base font-normal mb-2 text-[#6213AB]">
								Easy Customization
							</p>
							<h1 className="text-xl md:text-2xl font-medium mb-4">
								Professionals' Multipurpose Video Sizing Solutions
							</h1>
							<ul className="p-1 list-disc space-y-1 ml-4">
								<li className="text-gray-400 text-sm">
									Showcase <strong className="text-white"> more than 140</strong> AI avatars to your
									audience.
								</li>
								<li className="text-gray-400 text-sm ">
									Create more <strong className="text-white">diverse and inclusive</strong> videos.
								</li>
								<li className="text-gray-400 text-sm">
									Create your own <strong className="text-white">AI Avatar</strong> (your digital
									twin)
								</li>
							</ul>
						</div>
						<button className="text-[#D23182] text-base font-medium mt-3 flex items-center gap-2 capitalize">
							See All Features <FaArrowRightLong className="rotate-[-45deg] font-normal" />
						</button>
					</div>
				</div>
			</div>
		</div>
	);
};

export default AvatarSection;
