'use client';
import {VoiceCard} from '@/components/common/card/VoiceCard';
import {setVoiceId} from '@/redux/slices/createVideoSlice';
import {openDrawer} from '@/redux/slices/layoutSlice';
import axios from 'axios';
import React, {useRef, useState} from 'react';
import {FaMusic} from 'react-icons/fa';
import {FaArrowRightLong} from 'react-icons/fa6';
import {MdOutlineRecordVoiceOver} from 'react-icons/md';
import {useDispatch, useSelector} from 'react-redux';
import useSWR from 'swr';
export default function VoiceSection() {
	const dispatch = useDispatch();
	const [selectedCardIndex, setSelectedCardIndex] = useState<number | null>(null);
	const [playingCardIndex, setPlayingCardIndex] = useState<number | null>(null);
	const audioRef = useRef<HTMLAudioElement | null>(null);

	const handleCardSelect = (index: number) => {
		setSelectedCardIndex(index === selectedCardIndex ? null : index);
		dispatch(setVoiceId(voiceTracks[index].voiceId));
	};

	const handlePlayPause = (audioElement: HTMLAudioElement | null, index: number) => {
		if (audioRef.current && audioRef.current !== audioElement) {
			audioRef.current.pause();
			setPlayingCardIndex(null);
		}

		if (audioElement) {
			if (audioRef.current === audioElement && !audioElement.paused) {
				audioElement.pause();
				setPlayingCardIndex(null);
			} else {
				audioElement.play();
				setPlayingCardIndex(index);
			}
			audioRef.current = audioElement;
		}
	};

	const voiceTracks = [
		{
			title: 'Hazel (F)',
			subtitle: 'Young Adult',
			voiceId: 'en-UK-hazel',
			src: '/audio/audio_1.mp3',
		},
		{
			title: 'Stanley (M)',
			subtitle: 'Young Adult',
			voiceId: 'en-UK-stanley',
			src: '/audio/audio_1.mp3',
		},
		{
			title: 'Cooper (M)',
			subtitle: 'Young Adult',
			voiceId: 'en-US-cooper',
			src: '/audio/audio_2.mp3',
		},
		{
			title: 'Imani (F)',
			subtitle: 'Middle-Aged',
			voiceId: 'en-US-imani',
			src: '/audio/audio_3.mp3',
		},
		// {title: 'The Pit', subtitle: 'OpenAI Voice', src: '/audio/audio_1.mp3'},
		// {title: 'Check This Out', subtitle: 'OpenAI Voice', src: '/audio/audio_2.mp3'},
		// {
		// 	title: 'Who I Am - Instrumental Version',
		// 	subtitle: 'OpenAI Voice',
		// 	src: '/audio/audio_3.mp3',
		// },
	];

	const visibleTracks = voiceTracks.slice(0, 4);

	const fetchVoices = async () => {
		return axios.post('/api/voices').then((res) => {
			const voices = res.data;

			return voices.filter((x) => x.locale == 'en-UK' || 'en-US');
		});
	};

	// const {data: voices} = useSWR('/api/voices', fetchVoices);

	// console.log(voices);

	return (
		<div className="mt-10 px-2">
			<div className="relative z-10 flex items-center gap-1.5 rounded-full cursor-pointer transition-all duration-300 text-sm font-bold text-white">
				<div className="bg-highlight p-1.5 rounded">
					<MdOutlineRecordVoiceOver />
				</div>
				<h5 className="text-base font-semibold">Voice Selection</h5>
			</div>
			<div className="grid gap-2 sm:grid-cols-1 md:grid-cols-1 mt-5">
				{voiceTracks?.map((track, index) => (
					<VoiceCard
						key={index}
						title={track.title}
						subtitle={track.subtitle}
						// supportedLocales={track.supportedLocales}
						src={track.src}
						isSelected={index === selectedCardIndex}
						isPlaying={index === playingCardIndex}
						onSelect={() => handleCardSelect(index)}
						onPlayPause={(audioElement) => handlePlayPause(audioElement, index)}
					/>
				))}
			</div>

			<button
				onClick={() => dispatch(openDrawer('voice-select'))}
				className="mt-3 w-full border outline-none flex items-center justify-center gap-3 px-5 py-2.5 text-sm bg_card border-slate-800 hover:bg-purple-600/20 text-white font-semibold rounded-xl transform transition-transform duration-200"
			>
				<span>View More</span>
				<FaArrowRightLong />
			</button>
		</div>
	);
}
