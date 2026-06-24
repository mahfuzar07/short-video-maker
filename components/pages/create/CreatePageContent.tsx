'use client';
import React, {MouseEventHandler, useEffect, useState} from 'react';
import ScriptSection from './content/ScriptSection';
import StyleSection from './content/StyleSection';
import {IoSparkles} from 'react-icons/io5';
import {FaArrowRightLong} from 'react-icons/fa6';
import MusicSection from './content/MusicSection';
import AspectRatioSection from './content/AspectRatioSection';
import VoiceSection from './content/VoiceSection';
import {useDispatch, useSelector} from 'react-redux';
import {RootState} from '@/redux/store';
import {z} from 'zod';
import axios from 'axios';
import {setAudioUrl, setImages, setWords} from '@/redux/slices/createVideoSlice';
import {useRouter} from 'next/navigation';

export default function CreatePageContent() {
	const router = useRouter()
	const dispatch = useDispatch();
	const data = useSelector((state: RootState) => state.createVideo);

	const geenrateVideo = (e: MouseEventHandler) => {
		console.log(data);
		const formSchema = z.object({
			topic: z.string().min(1).max(50),
			time: z.number().min(30).max(120),
			lang: z.enum(['en', 'fr', 'hi']).optional(),
		});

		const validatedData = formSchema.parse({script: data.script});
	};

	const processData = async (e) => {
		// console.log(data);
		// return true
		try {
			const formSchema = z.object({
				script: z.string().min(1),
				styleId: z.string().min(1),
				aspectRatio: z.string().min(1),
				voiceId: z.string().min(1),
				musicUrl: z.string().min(1),
			});

			const validatedData = formSchema.parse({
				script: data.script,
				styleId: data.styleId,
				aspectRatio: data.aspectRatio,
				voiceId: data.voiceId,
				musicUrl: data.musicId?.src
			});

			const resData = await axios.post('/api/process', validatedData).then((res) => res.data);

			console.log(resData);

			router.push(`/app/preview/${resData.id}`);

			// dispatch(setWords(resData.words));
			// dispatch(setImages(resData.images));
			// dispatch(setAudioUrl(resData.audioUrl));
		} catch (error) {
			console.error(error);
		}
	};

	return (
		<div className="grid grid-cols-1 lg:grid-cols-5 h-full pt-5 pb-5 px-2">
			<div className="lg:col-span-3 col-span-1 lg:pr-10 pr-0">
				<ScriptSection />
				<StyleSection />
			</div>
			<div className="lg:col-span-2 bg-transparent col-span-1 p-2 pb-20 lg:pb-0 lg:border-l border-slate-800">
				<AspectRatioSection />
				<MusicSection />
				<VoiceSection />
			</div>
			<div className="text-sm w-max fixed bottom-2 left-1/2 transform -translate-x-1/2  lg:-translate-x-1/4 z-[1000]">
				<button
					onClick={processData}
					className="lg:w-[400px] border-none outline-none flex items-center justify-center gap-3 px-10 py-3 text-lg bg-purple-600 text-white font-semibold rounded-full transform transition-transform duration-200 hover:scale-105"
				>
					<IoSparkles />
					<span>Generate video</span>
					<FaArrowRightLong />
				</button>
			</div>
		</div>
	);
}
