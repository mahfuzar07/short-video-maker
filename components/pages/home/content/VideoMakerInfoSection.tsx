'use client';
import Image from 'next/image';
import React from 'react';

const VideoMakerInfoSection = () => {
	return (
		<div className="container mx-auto text-white py-20">
			<div className="text-center">
				<h1 className="text2xl md:text-4xl font-bold mb-3">
					How to Use <span className="text-purple-500"> Videomaker </span>
				</h1>
				<p className="text-gray-400 text-base mb-6">
					StoryShort can create any type of video in seconds
				</p>
			</div>
			<div className="grid grid-cols-3 rounded-md mt-20">
				<div className="text-center col-span-1 relative">
					<div className="bg-content px-5 py-3 text-xl border border-purple-600 w-[120px] mx-auto text-center shadow-md  shadow-purple-600 rounded z-10">
						Step 1
					</div>
					<div className="mt-24 max-w-xs mx-auto">
						<h5>Check Out Our Website and Register</h5>
						<p className="mt-5 text-[#EAEAEA] text-xs px-10">
							Create a free account at VideoMaker.me. You can use our free online video maker
							straight from your browser.
						</p>
					</div>

					<div className="w-[300px] h-[70px] absolute right-[-150px] top-4">
						<Image
							fill
							src="/background/step_1.png"
							alt="Queen Character"
							className="rounded-lg object-contain"
						/>
					</div>
				</div>
				<div className="text-center col-span-1 relative">
					<div className="bg-content px-5 py-3 text-xl border border-purple-600 w-[120px] mx-auto text-center shadow-md  shadow-purple-600 rounded z-10">
						Step 2
					</div>
					<div className="mt-24 max-w-xs mx-auto">
						<h5>Select the type of video and add content</h5>
						<p className="mt-5 text-[#EAEAEA] text-xs px-10">
							Make your choice between using the image or words to create a video. Put your script
							here for text. You can submit your own photographs.
						</p>
					</div>
					<div className="w-[300px] h-[70px] absolute right-[-150px] -top-4">
						<Image
							fill
							src="/background/step_2.png"
							alt="Queen Character"
							className="rounded-lg object-contain"
						/>
					</div>
				</div>
				<div className="text-center col-span-1">
					<div className="bg-content px-5 py-3 text-xl border border-purple-600 w-[120px] mx-auto text-center shadow-md  shadow-purple-600 rounded z-10">
						Step 3
					</div>
					<div className="mt-24 max-w-xs mx-auto">
						<h5>Create and Personalize Your Video</h5>
						<p className="mt-5 text-[#EAEAEA] text-xs px-10">
							Use our vast selection of templates and materials to add your own unique touch to your
							film. Include other components, such as music and transitions. 'Generate' should be
							clicked once satisfied.
						</p>
					</div>
				</div>
			</div>
		</div>
	);
};

export default VideoMakerInfoSection;
