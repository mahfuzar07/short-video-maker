'use client';
import React, {useState} from 'react';
import Navbar from '@/components/common/navbar/Navbar';
import {Divide} from 'lucide-react';
import Image from 'next/image';

import {FaCheck} from 'react-icons/fa6';
import {RxCross2} from 'react-icons/rx';
import useSWR from 'swr';
import axios from 'axios';

const HeroSection = () => {
	const [activePlan, setActivePlan] = useState<'monthly' | 'yearly'>('monthly');
	const toggleOptions: {label: string; value: 'monthly' | 'yearly'}[] = [
		{label: 'Monthly', value: 'monthly'},
		{label: 'Yearly', value: 'yearly'},
	];

	console.log('activePlan', activePlan);
	const fetchSubscriptions = async () => {
		return axios
			.get('/api/subscription')
			.then((res) => res.data?.data)
			.catch(() => console.log('Can not fetch subscriptions'));
	};

	const {data: subscriptions} = useSWR('/api/subscription', fetchSubscriptions);
	console.log({subscriptions});
	const packageItem = [
		{
			title: 'Free',
			description: 'Start creating with 30 free credits',
			price: 'Free',
			popularity: false,
			subscription: true,
		},
		{
			title: 'Pro',
			description: 'Maximize your creativity with advanced tools',
			price: '$39.99',
			popularity: true,
			subscription: false,
		},
		{
			title: 'Basic',
			description: 'Unlock premium features and more credits',
			price: '$19.99',
			popularity: false,
			subscription: false,
		},
	];
	return (
		<section className="relative text-white min-h-screen w-full">
			<div className="hero_bg_1"></div>
			<div className="hero_bg_grad_1"></div>
			<div className="hero_bg_2"></div>
			<Navbar />
			<div className="container mx-auto mt-20 flex items-center justify-center px-6 w-full z-[100]">
				<div className="w-full">
					<div className="text-center">
						<h1 className="text2xl md:text-4xl font-bold mb-3">
							Flexible <span className="text-purple-500"> Plans </span> for Every Creator
						</h1>
						<p className="text-gray-300 text-sm my-5 max-w-lg mx-auto">
							To improve your content, engage your audience, and propel your success, pick the ideal
							strategy. Reach your full creative potential.
						</p>
					</div>
					<div className="flex items-center w-max mx-auto bg-content p-1 rounded-full relative select-none">
						<div className="relative flex gap-2">
							{toggleOptions.map(({label, value}) => (
								<div
									key={value}
									onClick={() => setActivePlan(value)}
									className={`relative z-10 flex items-center px-5 py-2 gap-1.5 rounded-full cursor-pointer transition-all duration-300 text-sm font-bold ${
										activePlan === value
											? 'bg-white text-gray-800 ring-2 ring-purple-600'
											: 'bg-transparent text-gray-400'
									}`}
								>
									{label}
								</div>
							))}
						</div>
					</div>
					<div className="grid grid-cols-1 md:grid-cols-3 rounded-md mt-16 gap-16 w-full">
						{subscriptions &&
							subscriptions.map((item, index) => (
								<div
									key={index}
									className={`col-span-1 relative h-[550px] p-5 bg_card border rounded-lg shadow-sm ${
										item.popularity ? ' border-purple-600  shadow-purple-500' : 'border-slate-600'
									}`}
								>
									{/* {item.popularity && (
									<div className="absolute -top-4  left-1/2 transform -translate-x-1/2 w-max h-max py-2 px-5 rounded-full font-semibold flex items-center justify-center text-xs  bg-white text-purple-600">
										Most Popular
									</div>
								)} */}
									<h6 className="text-lg font-semibold">{item.name}</h6>
									{/* <p className="text-sm text-gray-300">{item.description}</p> */}
									<h1 className="text-3xl mt-5 font-bold">
										{item.price}
										<sub className="text-gray-500 text-lg font-medium mt-[-10px]">/Month</sub>{' '}
									</h1>

									<button
										className={`w-full rounded-lg mt-5 p-2 text-lg font-semibold ${
											item.popularity
												? 'bg-gradient-to-r from-purple-500 to-purple-700'
												: 'bg-slate-500/30'
										} `}
									>
										{item.isFree ? 'Free' : 'Subscribe'}
									</button>

									<ul className="mt-8 flex flex-col gap-3">
										{item.features.map((feature) => (
											<li className="flex items-center gap-2 text-sm text-gray-500">
												<FaCheck />
												<span> {feature}</span>
											</li>
										))}
									</ul>
								</div>
							))}
					</div>
				</div>
			</div>
		</section>
	);
};

export default HeroSection;
