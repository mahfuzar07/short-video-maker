"use client"
// import { getVideoScript } from '@/utils/utils';
import React, {useEffect, useState} from 'react';
import {useForm, SubmitHandler} from 'react-hook-form';
import {parseStream} from '@/utils/parse';
import axios from 'axios';
// import RevideoPlayer from '../revideo/RevideoPlayer';
import metadata from '@/revideo/yt-short/metadata.json';
import dynamic from 'next/dynamic';

const RevideoPlayer = dynamic(() => import('@/components/revideo/RevideoPlayer'), {
	ssr: false,
});

type FormValues = {
	topic: string;
	category: string;
	language: string;
};

const ReelGenerator: React.FC = () => {
	const [progress, setProgress] = useState(0);

	const {
		register,
		handleSubmit,
		formState: {errors},
	} = useForm<FormValues>();

	const onSubmit: SubmitHandler<FormValues> = (data) => {
		console.log('Form Data:', data);
		alert(`Generating AI Reel on: ${data.topic}`);
		generateReel(data);
	};

	async function render({images, audioUrl, words}) {
		// setRenderLoading(true);
		console.log({images, audioUrl, words});
		
		const res = await fetch('/api/render', {
			method: 'POST',
			headers: {
				// eslint-disable-next-line @typescript-eslint/naming-convention
				'Content-Type': 'application/json',
			},
			body: JSON.stringify({
				// variables: {
				// 	data: stargazerTimes.length ? stargazerTimes : undefined,
				// 	repoName: repoName || undefined,
				// 	repoImage: repoImage || undefined,
				// },
				variables: {
					images: images,
					audioUrl: audioUrl,
					words: words,
				},
				settings: {
					shared: {
						size: {x: 720, y: 1280},
					},
				},
				streamProgress: true,
			}),
		}).catch((e) => console.log(e));

		if (!res) {
			alert('Failed to render video.');
			return;
		}

		const downloadUrl = await parseStream(res.body!.getReader(), (p) => setProgress(p));
		// setRenderLoading(false);
		// setDownloadUrl(downloadUrl);
	}

	async function generateReel(params: any) {
		const res = await axios
			.post('/api/ai', params)
			.then((res) => {
				console.log(res.data);

				const variables = res.data;
				

				console.log(variables);
				

				render({...variables});
			})
			.catch((e) => console.error(e));



		// const downloadUrl = await parseStream(res.body!.getReader(), (p) => setProgress(p));

		// console.log(downloadUrl);
	}

	async function genImg() {
		const res = await axios
			.get('/api/imgGen')
			.then((res) => {
				console.log(res.data);

				const variables = res.data;
			})
			.catch((e) => console.error(e));

	}
	
	// useEffect(() => {
	//   genImg();
	// }, [])
	

	useEffect(() => {
		console.log(progress);
	}, [progress]);

	return (
		<div className="h-full bg-gray-50 flex items-center justify-center">
			<div className="max-w-6xl w-full flex flex-col md:flex-row bg-white rounded-lg shadow-lg p-6">
				{/* Left Section */}
				<div className="md:w-1/2 flex flex-col space-y-6">
					<h1 className="text-3xl font-bold text-gray-800">
						Automatically Create & Publish Reels in your{' '}
						<span className="text-purple-600">Cloned Voice!</span>
					</h1>
					<form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
						{/* Dropdowns */}
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-1">Enter topic</label>
							<input
								type="text"
								{...register('topic', {
									required: 'Topic is required',
									minLength: {
										value: 3,
										message: 'Topic must be at least 3 characters',
									},
								})}
								placeholder="e.g., 'Travel Destinations', 'Healthy Snacks'"
								className="w-full px-4 py-2 border rounded-md focus:ring-purple-500 focus:border-purple-500"
							/>
							{errors.topic && <p className="text-red-500 text-sm mt-1">{errors.topic.message}</p>}
						</div>
						<div className="flex space-x-4">
							{/* Category Dropdown */}
							{/* <div className="w-1/2">
								<label className="block text-sm font-medium text-gray-700 mb-1">
									Create a reel on
								</label>
								<select
									{...register('category', {required: 'Category is required'})}
									className="w-full px-4 py-2 border rounded-md focus:ring-purple-500 focus:border-purple-500"
								>
									<option value="Top 5">Top 5</option>
									<option value="How-To">How-To</option>
									<option value="Statistics">Statistics</option>
								</select>
								{errors.category && (
									<p className="text-red-500 text-sm mt-1">{errors.category.message}</p>
								)}
							</div> */}
							{/* Language Dropdown */}
							<div className="w-1/2">
								<label className="block text-sm font-medium text-gray-700 mb-1">Language</label>
								<select
									{...register('language', {required: 'Language is required'})}
									className="w-full px-4 py-2 border rounded-md focus:ring-purple-500 focus:border-purple-500"
								>
									<option value="English">English</option>
									<option value="Hindi">Hindi</option>
								</select>
								{errors.language && (
									<p className="text-red-500 text-sm mt-1">{errors.language.message}</p>
								)}
							</div>
						</div>
						{/* Input Field */}

						{/* Button */}
						<button
							type="submit"
							className="w-full bg-purple-600 text-white font-bold py-3 rounded-md hover:bg-purple-700 transition"
						>
							⚙️ Generate AI Reel {progress > 0 ? `${progress}%` : '(free)'}
						</button>
					</form>
				</div>
				{/* Right Section */}
				<div className="w-1/2 flex justify-center items-center mt-8 md:mt-0">
					<div className="relative w-72 h-128 rounded-lg overflow-hidden">
						<RevideoPlayer />
						{/* <img
							src="https://img.freepik.com/premium-photo/girl-wearing-ar-glasses_553012-17711.jpg"
							alt="Reel preview"
							className="w-full h-full object-cover"
						/> */}
						{/* <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
						<div className="absolute bottom-4 left-4 text-black">
							<p className="text-sm uppercase tracking-wide font-bold">automated</p>
							<h2 className="text-xl font-extrabold">STATISTICS DATA REELS</h2>
						</div> */}
					</div>
				</div>
			</div>
		</div>
	);
};

export default ReelGenerator;
