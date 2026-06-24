'use client';
import React from 'react';

type FooterTopSectionProps = {
	gradient: boolean;
};

const FooterTopSection: React.FC<FooterTopSectionProps> = ({gradient}) => {
	return (
		<div className="w-full relative py-20">
			{gradient && (
				<>
					<div className="bg_grad_left"></div>
					<div className="bg_grad_right"></div>
				</>
			)}

			<div className="container mx-auto text-white z-[100]">
				<div className="max-w-5xl text-center mx-auto px-5 py-12 rounded-md background_image">
					<div className="w-full">
						<h1 className="text-2xl md:text-4xl font-bold mb-4">Goodbye to uninteresting videos</h1>
						<p className="text-gray-400 text-lg mb-6 max-w-lg mx-auto mt-5">
							Start making interesting videos for YouTube and TikTok automatically by signing up
							with videomaker.ai right now
						</p>
					</div>

					<button className="mt-5 ring-1 ring-purple-600 px-6 py-2 rounded-lg font-semibold transition">
						<h1 className="m-0 font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-purple-400">
							Get started
						</h1>
					</button>
				</div>
			</div>
		</div>
	);
};

export default FooterTopSection;
