import Navbar from '@/components/common/navbar/Navbar';
import Image from 'next/image';
import React from 'react';

const HeroSection = () => {
	return (
		<section className="relative text-white w-full h-full">
			<div className="hero_bg_1"></div>
			<div className="hero_bg_grad_1"></div>
			<div className="hero_bg_2"></div>
			<Navbar />
			<div className="container mx-auto w-full h-full py-20 2xl:py-60 z-[100]">
				<div className="flex items-center justify-center w-full h-full px-6">
					<div className="h-full w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-center justify-center  ">
						{/* Left Content */}
						<div className="col-span-1 pr-10 pl-5">
							<div className="inline-block mb-4 px-5 py-2 rounded-full text-xs 2xl:text-base border border-purple-600 bg-purple-600/20">
								Powered By GPT-4
							</div>
							<div className="">
								<h1 className="text-3xl md:text-5xl 2xl:text-6xl font-bold mb-4">
									Make <span className="text-purple-500">Faceless Videos</span>
									<br /> On Auto-Pilot That Go Viral
								</h1>
								<p className="text-gray-400 mb-6 2xl:text-2xl">
									Produce AI videos in a matter of minutes. Our AI creation tool makes you a viral
									AI video.
								</p>
							</div>

							<button className="bg-purple-600 hover:bg-purple-700 ring-1 ring-purple-600 px-6 py-3 rounded-lg font-semibold transition">
								Get Started →
							</button>
						</div>

						{/* Right Image Cards */}
						<div className="col-span-1 flex">
							{/* Card 1 */}
							<div className="w-[200px] h-[350px] md:w-[230px] lg:w-[200px] 2xl:w-[250px] 2xl:h-[400px] shadow-lg transform rotate-3 hover:-rotate-6 transition-transform z-20">
								<Image
									fill
									src="/ai/image_5.jpg"
									alt="Queen Character"
									className="rounded-lg object-cover"
								/>
							</div>
							{/* Card 2 */}
							<div className="w-[200px] h-[350px] md:w-[230px] lg:w-[200px] 2xl:w-[250px] 2xl:h-[400px] shadow-lg transform -ml-10 -mt-5 rotate-6 hover:rotate-3 transition-transform z-10">
								<Image
									src="/ai/image_11.jpg"
									fill
									alt="Medieval Couple"
									className="rounded-lg object-cover"
								/>
							</div>
							{/* Card 3 */}
							<div className="w-[200px] h-[350px] md:w-[230px] lg:w-[200px] 2xl:w-[250px] 2xl:h-[400px] shadow-lg transform -ml-11 mt-5 rotate-12 hover:rotate-3 transition-transform">
								<Image
									fill
									src="/ai/image_13.png"
									alt="Futuristic Warrior"
									className="rounded-lg object-cover"
								/>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default HeroSection;
