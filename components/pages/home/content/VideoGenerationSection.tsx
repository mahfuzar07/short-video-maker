'use client';
import TextInput from '@/components/common/input/TextInput';
import Image from 'next/image';
import React from 'react';
import {FcGoogle} from 'react-icons/fc';
import {TfiReload} from 'react-icons/tfi';
import {CiText} from 'react-icons/ci';

const VideoGenerationSection = () => {
	const SectionImages = [
		{icon: '/icon/icon_1.png'},
		{icon: '/icon/icon_1.png'},
		{icon: '/icon/icon_2.png'},
		{icon: '/icon/icon_3.png'},
		{icon: '/icon/icon_4.png'},
	];
	return (
		<div className="container mx-auto flex items-center text-white py-20">
			<div className="flex flex-col md:flex-row items-center w-full gap-5 md:gap-0 shadow-xl p-10 border border-dashed border-slate-700 rounded-md justify-center">
				{/* Left Section */}
				<div className="max-w-md">
					<div className="max-w-md">
						<h1 className="text-2xl md:text-4xl font-bold mb-4">
							Video <span className="text-purple-500"> Generation</span>
						</h1>
						<p className="text-gray-400 text-sm mb-6">
							The most potent AI photo and video art creation tool in the world. What are you going
							to make?
						</p>
					</div>

					<div className="flex items-center gap-8 mt-5">
						{SectionImages.map((item, index) => (
							<div
								key={index}
								className="flex items-center w-[70px] aspect-square p-4 shadow rounded-xl bg-slate-600/20  justify-center"
							>
								<div className="relative w-full h-full overflow-hidden">
									<Image src={item.icon} fill alt="Abstract" className="object-contain" />
								</div>
							</div>
						))}
					</div>

					<div className="mt-8 h-[350px] rounded-xl overflow-hidden bg_card border border-gray-800">
						<div className="flex items-center gap-2 py-3 px-5 bg-content">
							<CiText size={22} />
							<span>Script</span>
						</div>
						<div className="px-2  py-4">
							<p className="text-xs md:text-sm p-5 text-gray-400 leading-normal">
								Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique expedita
								veritatis minus blanditiis nisi modi officiis mollitia laborum? Cum eligendi,
								mollitia expedita dicta labore vel. Lorem ipsum dolor sit amet consectetur
								adipisicing elit. Similique expedita veritatis minus blanditiis nisi modi officiis
								mollitia laborum?
							</p>

							<div className="flex items-center gap-2 mx-auto w-max mt-5 bg-gradient-to-r from-purple-500 to-purple-800 px-5 py-2 rounded-full font-normal text-sm">
								<TfiReload />
								<span> Ai writing Script...</span>
							</div>
						</div>
					</div>
				</div>

				<div className="relative w-[200px] h-[270px]">
					<Image
						src="/icon/image_1.png"
						fill
						alt="Abstract"
						className="w-full h-full object-cover"
					/>
				</div>

				{/* Right Section */}
				<div className="max-w-md w-full flex items-center justify-center">
					<div className="relative w-full h-[500px] object-cover rounded-lg ring-1 ring-purple-500 shadow-2xl shadow-purple-500/50">
						<Image
							src="/ai/image_10.jpg"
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

export default VideoGenerationSection;
