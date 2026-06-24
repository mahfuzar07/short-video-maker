'use client';
import {MusicCard} from '@/components/common/card/MusicCard';
import React, {useEffect, useRef, useState} from 'react';
import {FaMusic} from 'react-icons/fa';
import {FaArrowRightLong} from 'react-icons/fa6';
import {useDispatch, useSelector} from 'react-redux';
import {openDrawer} from '@/redux/slices/layoutSlice';
import useSWR from 'swr';
import { setMusicId } from '@/redux/slices/createVideoSlice';

const fetcher = (url) => fetch(url).then((res) => res.json());

export default function MusicSection() {
	const dispatch = useDispatch();
	const [selectedCardIndex, setSelectedCardIndex] = useState<number | null>(null);
	const [playingCardIndex, setPlayingCardIndex] = useState<number | null>(null);
	const audioRef = useRef<HTMLAudioElement | null>(null);

	const {data: musicList, error, isLoading} = useSWR('/api/music/list', fetcher);

	// console.log(musicList);

	const handleCardSelect = (index: number) => {
		setSelectedCardIndex(index === selectedCardIndex ? null : index);

		dispatch(setMusicId(musicList.files[index]));
		console.log(musicList.files[index]);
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

	const musicTracks = [
		{
			title: 'Heros Journey (Instrumental)',
			subtitle: 'Futuristic, Popular',
			src: '/audio/audio_1.mp3',
		},
		{title: 'Homeward', subtitle: 'Calm, Popular', src: '/audio/audio_2.mp3'},
		{
			title: 'Who I Am - Instrumental Version',
			subtitle: 'Romantic, Calm',
			src: '/audio/audio_3.mp3',
		},
		{title: 'The Pit', subtitle: 'Futuristic, Popular', src: '/audio/audio_1.mp3'},
		{title: 'Check This Out', subtitle: 'Calm, TikTok, Popular', src: '/audio/audio_2.mp3'},
		{
			title: 'Who I Am - Instrumental Version',
			subtitle: 'Romantic, Calm',
			src: '/audio/audio_3.mp3',
		},
	];

	const visibleTracks = musicTracks.slice(0, 4);

	return (
		<div className="mt-10 px-2">
			<div className="relative z-10 flex items-center gap-1.5 rounded-full cursor-pointer transition-all duration-300 text-sm font-bold text-white">
				<div className="bg-highlight p-1.5 rounded">
					<FaMusic />
				</div>
				<h5 className="text-base font-semibold">Music Settings</h5>
			</div>
			<div className="grid gap-2 sm:grid-cols-1 md:grid-cols-2 mt-5">
				{musicList?.files.map((track, index) => (
					<MusicCard
						key={index}
						title={track.title}
						subtitle={track.subtitle}
						src={track.src}
						isSelected={index === selectedCardIndex}
						isPlaying={index === playingCardIndex}
						onSelect={() => handleCardSelect(index)}
						onPlayPause={(audioElement) => handlePlayPause(audioElement, index)}
					/>
				))}
			</div>
			<button
				onClick={() => dispatch(openDrawer('music-select'))}
				className="mt-3 w-full border outline-none flex items-center justify-center gap-3 px-5 py-2.5 text-sm bg_card border-slate-800 hover:bg-purple-600/20 text-white font-semibold rounded-xl transform transition-transform duration-200"
			>
				<span>View More</span>
				<FaArrowRightLong />
			</button>
		</div>
	);
}
