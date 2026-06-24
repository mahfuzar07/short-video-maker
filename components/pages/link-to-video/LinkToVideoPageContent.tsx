'use client';
import axios from 'axios';
import Link from 'next/link';
import React, {useState, ChangeEvent} from 'react';
import {useRouter} from 'next/navigation';
import useNotify from '@/lib/hooks/useNotify';

const LinkToVideoPageContent: React.FC = () => {
	const router = useRouter();
	const {notify} = useNotify();
	const [value, setValue] = useState<string>('');

	function validateLink(url: string) {
		try {
			function normalizeHostname(hostname: string) {
				return hostname.startsWith('www.') ? hostname.slice(4) : hostname;
			}

			const allowedHosts = ['amazon.com', 'amazon.in', 'amazon.uk'];

			const parsedUrl = new URL(url); // Parse the URL
			const normalizedHost = normalizeHostname(parsedUrl.hostname); // Normalize the hostname
			const normalizedAllowedHosts = allowedHosts.map(normalizeHostname); // Normalize allowed hosts
			return normalizedAllowedHosts.includes(normalizedHost);
		} catch (error) {
			console.error('Invalid URL:', error);
			return false; // Return false if the URL is invalid
		}
	}

	const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
		const value = e.target.value;
		setValue(value);
	};

	const handleTryLink = () => {
		const sample_links = [
			'https://www.amazon.com/WV-LeisureMaster-A15-Smartphone-Recognition/dp/B0DD3XBTRW/?th=1',
		];
		setValue(sample_links[0]);
	};

	const handleAnalyze = () => {
		console.log('clicked analyzed url');

		if (validateLink(value)) {
			console.log('valid link', value);
			fetchUrl(value);
		}
	};

	const fetchUrl = async (targetUrl: string) => {
		const urlData = await axios
			.post('/api/data/retrive-url', {targetUrl: targetUrl})
			.then((res) => {
				// console.log(res.data);
				// return res.data.data;
				console.log(res.data);
				const productData = res.data?.data;
				if (productData.id) {
					notify('success', 'Success!', 'Product Fetched Sucessfully');
					router.push(`/app/link-to-video/video-setting/${productData.id}`);
				} else {
					notify('error', 'Error!', 'Product not Found');
				}
			});
	};

	return (
		<div className="h-full w-full flex flex-col items-center justify-center md:px-4 px-2.5">
			<h1 className="lg:text-4xl text-3xl font-bold text-center">
				Share your <strong className="text-indigo-500">product link</strong> to generate a video
			</h1>
			<div className="mt-8 w-full max-w-2xl">
				<div className="relative w-full">
					<input
						type="text"
						value={value}
						onChange={handleInputChange}
						placeholder="e.g. amazon product link, shopify product link, app store link, etc."
						className="search_input w-full px-3 py-4 rounded-lg border bg-content border-slate-800 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 truncate pr-[125px]"
					/>
					<button
						className="absolute top-1/2 right-3 -translate-y-1/2 px-2 py-1.5 rounded-lg shadow-md text-indigo-500 hover:bg-indigo-500/20 text-sm"
						type="button"
						onClick={handleTryLink}
					>
						Try Some links
					</button>
				</div>
			</div>
			<div className="flex flex-col-reverse items-center justify-center gap-4 *:w-full lg:flex-row *:lg:w-[152px] mt-10">
				<button
					data-loading="false"
					className="inline-flex items-center justify-center whitespace-nowrap gap-2.5 select-none text-label-md text-color-title transition-opacity ease-out focus-visible:outline-none focus-visible:shadow-focus disabled:cursor-not-allowed data-[loading=true]:cursor-progress disabled:text-color-disable bg-content hover:bg-highlight h-12 rounded-xl px-3 w-[152px]"
				>
					<div>Upload manually</div>
				</button>
				<button
					data-loading="false"
					onClick={handleAnalyze}
					className="inline-flex cursor-pointer items-center justify-center whitespace-nowrap gap-2.5 select-none text-label-md text-color-title transition-opacity ease-out focus-visible:outline-none focus-visible:shadow-focus disabled:cursor-not-allowed data-[loading=true]:cursor-progress disabled:text-color-disable bg-indigo-500 hover:bg-indigo-600 h-12 rounded-xl px-3 w-[152px]"
				>
					<div>Analyze URL</div>
				</button>
				{/* <Link
					href="/app/link-to-video/video-setting"
					className="inline-flex cursor-pointer items-center justify-center whitespace-nowrap gap-2.5 select-none text-label-md text-color-title transition-opacity ease-out focus-visible:outline-none focus-visible:shadow-focus disabled:cursor-not-allowed data-[loading=true]:cursor-progress disabled:text-color-disable bg-indigo-500 hover:bg-indigo-600 h-12 rounded-xl px-3 w-[152px]"
				>
					<div>Analyze URL</div>
				</Link> */}
			</div>
		</div>
	);
};

export default LinkToVideoPageContent;
