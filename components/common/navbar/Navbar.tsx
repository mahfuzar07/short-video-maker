import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import {MdOutlineModeNight, MdOutlineLightMode} from 'react-icons/md';

export default function Navbar() {
	const footerLinks = [
		{
			menuItems: [
				{title: 'Pricing', url: '/'},
				{title: 'Blog', url: '/'},
				{title: 'Contact', url: '/'},
				{title: 'Affiliate Program', url: '/'},
			],
		},
		{
			menuItems: [
				{title: 'About Us', url: '/'},
				{title: 'Career', url: '/'},
				{title: 'Support', url: '/'},
				{title: 'Partners', url: '/'},
			],
		},
		{
			menuItems: [
				{title: 'Help Center', url: '/'},
				{title: 'Platform Status', url: '/'},
				{title: 'Blog', url: '/'},
			],
		},
	];
	const ThemeMood = 'night';

	return (
		<div className="w-full mt-8 z-[100]">
			<div className="container mx-auto ">
				<div className="flex items-center justify-between border border-slate-600 rounded px-6 mx-5 py-2">
					<div className="w-[120px] relative h-[50px]">
						<Image
							fill
							src="/logo/brand_logo.png"
							alt="Queen Character"
							className="rounded-lg object-contain"
						/>
					</div>
					<div>
						<ul className="flex items-center gap-3 text-white/90">
							<li className="text-sm">
								<Link href="/pricing" className="px-1">
									Pricing
								</Link>
							</li>
							<li className="text-sm">
								<Link href="" className="px-1">
									Blog
								</Link>
							</li>
							<li className="text-sm">
								<Link href="" className="px-1">
									Affiliate Program
								</Link>
							</li>
							<li className="text-sm px-2 cursor-pointer">
								{ThemeMood === 'night' ? (
									<MdOutlineModeNight size={16} />
								) : (
									<MdOutlineLightMode size={16} />
								)}
							</li>
							<li className="text-sm">
								<Link href="/signin" className="border border-purple-700 px-5 py-2 rounded">
									Sign In
								</Link>
							</li>
							<li className="text-sm">
								<Link
									href=""
									className="border-transparent px-5 py-2 rounded bg-gradient-to-r from-purple-500 to-purple-700"
								>
									Get Started
								</Link>
							</li>
						</ul>
					</div>
				</div>
			</div>
		</div>
	);
}
