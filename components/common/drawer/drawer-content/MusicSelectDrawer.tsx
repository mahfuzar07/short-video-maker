'use client';
import React, {useState, useRef} from 'react';
import {Button, Drawer} from 'antd';
import {useDispatch, useSelector} from 'react-redux';
import {closeDrawer} from '@/redux/slices/layoutSlice';

import {RootState} from '@/redux/store';
import {FaSearch} from 'react-icons/fa';
import {MusicCard} from '../../card/MusicCard';

export default function MusicSelectDrawer() {
	const [inputValue, setInputValue] = useState<string>('');

	const dispatch = useDispatch();

	const {isDrawerOpen, drawerType} = useSelector((state: RootState) => state.layout);

	const handleCancel = () => {
		dispatch(closeDrawer());
	};

	const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		const text = event.target.value;
		setInputValue(text);
	};

	const musicTracks = [
		{title: 'The Pit', subtitle: 'Futuristic, Popular', src: '/audio/audio_1.mp3'},
		{title: 'Check This Out', subtitle: 'Calm, TikTok, Popular', src: '/audio/audio_2.mp3'},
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
	const [selectedCardIndex, setSelectedCardIndex] = useState<number | null>(null);
	const [playingCardIndex, setPlayingCardIndex] = useState<number | null>(null);
	const audioRef = useRef<HTMLAudioElement | null>(null);

	const handleCardSelect = (index: number) => {
		setSelectedCardIndex(index === selectedCardIndex ? null : index);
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

	const TopFilterSection = () => {
		return (
			<div className="px-2 pb-3">
				<h1 className="text-lg font-bold leading-10">Select Music</h1>
				<p className="text-sm font-semibold text-slate-400">
					Choose a Music for your video narration
				</p>
				<div className="relative flex items-center gap-3 mt-3">
					<input
						name="music_text"
						type="text"
						value={inputValue}
						onChange={handleInputChange}
						placeholder="Search Music..."
						className={`bg-transparent w-full px-3 py-2 border border-gray-800 rounded-xl
						`}
					/>
					<button className="w-[60px] bg-highlight h-full px-3 py-3 flex items-center justify-center rounded-xl">
						<FaSearch />
					</button>
				</div>
			</div>
		);
	};

	return (
		<Drawer
			title={<TopFilterSection />}
			open={isDrawerOpen && drawerType === 'music-select'}
			onClose={handleCancel}
		>
			<div className="px-2">
				<div className="grid gap-2 sm:grid-cols-1 md:grid-cols-1 mt-5 h-full">
					{musicTracks.map((track, index) => (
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
			</div>
		</Drawer>
	);
}
