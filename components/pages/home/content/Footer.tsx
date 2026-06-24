import Link from 'next/link';
import React from 'react';

export default function Footer() {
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

	return (
		<footer className="w-full bg-[#1B081B] text-white">
			<div className="container mx-auto p-4 py-6 lg:py-8">
				{/* Top Section */}
				<div className="flex flex-col lg:flex-row items-start gap-5 w-full">
					{/* Logo Section */}
					<div className="lg:w-1/2 w-full">
						<a href="/" className="flex items-center">
							<img
								src="https://flowbite.com/docs/images/logo.svg"
								className="h-8 me-3"
								alt="FlowBite Logo"
							/>
							<span className="self-center text-xl font-semibold whitespace-nowrap dark:text-white">
								VIDEOMAKER
							</span>
						</a>
						<p className="max-w-xs mt-5">
							empowering creators to capitalize on AI magic to swiftly turn conceptions into popular
							videos.
						</p>
					</div>

					{/* Links Section */}
					<div className="lg:w-1/2 w-full grid grid-cols-3 gap-4">
						{footerLinks.map((section, index) => (
							<div key={index} className="col-span-1 flex flex-col gap-1">
								{section.menuItems.map((item, itemIndex) => (
									<Link
										key={itemIndex}
										href={item.url}
										className="text-gray-400 hover:text-white hover:underline"
									>
										{item.title}
									</Link>
								))}
							</div>
						))}
					</div>
				</div>

				{/* Bottom Section */}
				<div className="sm:flex sm:items-center sm:justify-between mt-10 border-t border-gray-700 pt-4">
					<div className="flex items-center">
						<Link
							className="border-r border-gray-500 pr-3 mr-3 hover:text-gray-300"
							href="/privacy-policy"
						>
							Privacy Policy
						</Link>
						<Link className="hover:text-gray-300" href="/terms-conditions">
							Terms & Conditions
						</Link>
					</div>

					<span className="text-sm text-gray-500 sm:text-center flex items-center gap-2">
						© 2023 Copyright
						<a href="/" className="hover:underline text-white">
							VIDEOMAKER
						</a>
					</span>
				</div>
			</div>
		</footer>
	);
}
