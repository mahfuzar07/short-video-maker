'use client';
import React, {useState, useRef} from 'react';
import {Drawer, Select} from 'antd';
import {useDispatch, useSelector} from 'react-redux';
import {closeDrawer} from '@/redux/slices/layoutSlice';
import {RootState} from '@/redux/store';
import {FaSearch} from 'react-icons/fa';
import {VoiceCard} from '../../card/VoiceCard';

export default function VoiceSelectDrawer() {
	const [inputValue, setInputValue] = useState<string>('');
	const [selectedLanguage, setSelectedLanguage] = useState<string>('1');
	const [selectedGender, setSelectedGender] = useState<string>('1');
	const [selectedAge, setSelectedAge] = useState<string>('1');
	const [selectedTrending, setSelectedTrending] = useState<string>('1');
	const dispatch = useDispatch();

	const handleLanguageChange = (value: string) => {
		setSelectedLanguage(value);
		console.log(`selected ${value}`);
	};
	const handleGenderChange = (value: string) => {
		setSelectedGender(value);
		console.log(`selected ${value}`);
	};
	const handleAgeChange = (value: string) => {
		setSelectedAge(value);
		console.log(`selected ${value}`);
	};
	const handleTrendingChange = (value: string) => {
		setSelectedTrending(value);
		console.log(`selected ${value}`);
	};

	const {isDrawerOpen, drawerType} = useSelector((state: RootState) => state.layout);

	const handleCancel = () => {
		dispatch(closeDrawer());
	};
	const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		const text = event.target.value;
		setInputValue(text);
	};
	const voiceTracks = [
		{title: 'The Pit', subtitle: 'OpenAI Voice', src: '/audio/audio_1.mp3'},
		{title: 'Check This Out', subtitle: 'OpenAI Voice', src: '/audio/audio_2.mp3'},
		{
			title: 'Who I Am - Instrumental Version',
			subtitle: 'OpenAI Voice',
			src: '/audio/audio_3.mp3',
		},
		{title: 'The Pit', subtitle: 'OpenAI Voice', src: '/audio/audio_1.mp3'},
		{title: 'Check This Out', subtitle: 'OpenAI Voice', src: '/audio/audio_2.mp3'},
		{
			title: 'Who I Am - Instrumental Version',
			subtitle: 'OpenAI Voice',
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
				<h1 className="text-lg font-bold leading-10">Select Voice</h1>
				<p className="text-sm font-semibold text-slate-400">
					Choose a voice for your video narration
				</p>
				<div className="relative flex items-center gap-3 mt-3">
					<input
						name="voice_text"
						type="text"
						value={inputValue}
						onChange={handleInputChange}
						placeholder="Search voice..."
						className={`search_input bg-transparent w-full px-3 py-2 border border-gray-800 rounded-xl
						`}
					/>
					<button className="w-[60px] bg-highlight h-full px-3 py-3 flex items-center justify-center rounded-xl">
						<FaSearch />
					</button>
				</div>
				<div className="grid grid-cols-4 gap-2 mt-3">
					<div className="col-span-1">
						<Select
							showSearch
							defaultValue={selectedLanguage}
							placeholder="Select Language"
							optionFilterProp="label"
							className="w-full"
							onChange={handleLanguageChange}
							filterSort={(optionA, optionB) =>
								(optionA?.label ?? '')
									.toLowerCase()
									.localeCompare((optionB?.label ?? '').toLowerCase())
							}
							options={[
								{
									value: '1',
									label: 'All Language',
								},
								{
									value: '2',
									label: 'English',
								},
								{
									value: '3',
									label: 'Spanish',
								},
								{
									value: '4',
									label: 'Chinese',
								},
							]}
						/>
					</div>
					<div className="col-span-1">
						<Select
							showSearch
							defaultValue={selectedGender}
							placeholder="Select Language"
							optionFilterProp="label"
							className="w-full"
							onChange={handleGenderChange}
							filterSort={(optionA, optionB) =>
								(optionA?.label ?? '')
									.toLowerCase()
									.localeCompare((optionB?.label ?? '').toLowerCase())
							}
							options={[
								{
									value: '1',
									label: 'All Gender',
								},
								{
									value: '2',
									label: 'Male',
								},
								{
									value: '3',
									label: 'Female',
								},
							]}
						/>
					</div>
					<div className="col-span-1">
						<Select
							showSearch
							defaultValue={selectedAge}
							placeholder="Select Language"
							optionFilterProp="label"
							className="w-full"
							onChange={handleAgeChange}
							filterSort={(optionA, optionB) =>
								(optionA?.label ?? '')
									.toLowerCase()
									.localeCompare((optionB?.label ?? '').toLowerCase())
							}
							options={[
								{
									value: '1',
									label: 'All Ages',
								},
								{
									value: '2',
									label: 'Young',
								},
								{
									value: '3',
									label: 'Middle Aged',
								},
								{
									value: '4',
									label: 'Old',
								},
							]}
						/>
					</div>
					<div className="col-span-1">
						<Select
							showSearch
							defaultValue={selectedTrending}
							placeholder="Select Language"
							optionFilterProp="label"
							className="w-full"
							onChange={handleTrendingChange}
							filterSort={(optionA, optionB) =>
								(optionA?.label ?? '')
									.toLowerCase()
									.localeCompare((optionB?.label ?? '').toLowerCase())
							}
							options={[
								{
									value: '1',
									label: 'Trending',
								},
								{
									value: '2',
									label: 'Latest',
								},
								{
									value: '3',
									label: 'Most Users',
								},
							]}
						/>
					</div>
				</div>
			</div>
		);
	};

	return (
		<Drawer
			title={<TopFilterSection />}
			open={isDrawerOpen && drawerType === 'voice-select'}
			onClose={handleCancel}
		>
			<div className="px-2">
				<div className="grid gap-2 sm:grid-cols-1 md:grid-cols-1 mt-5 h-full">
					{voiceTracks.map((track, index) => (
						<VoiceCard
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
