'use client';
import React, {useRef, useEffect} from 'react';
import {FaPlay, FaPause} from 'react-icons/fa';

interface MusicCardProps {
	title: string;
	subtitle: string;
	src: string;
	isSelected: boolean;
	isPlaying: boolean;
	onSelect: () => void;
	onPlayPause: (audioElement: HTMLAudioElement | null) => void;
}

export const MusicCard: React.FC<MusicCardProps> = ({
	title,
	subtitle,
	src,
	isSelected,
	isPlaying,
	onSelect,
	onPlayPause,
}) => {
	const audioRef = useRef<HTMLAudioElement | null>(null);

	useEffect(() => {
		if (!isPlaying && audioRef.current) {
			audioRef.current.pause();
		}
	}, [isPlaying]);

	const handlePlayPause = (e: React.MouseEvent) => {
		e.stopPropagation();
		onPlayPause(audioRef.current);
	};

	const handleAudioEnded = () => {
		onPlayPause(audioRef.current);
	};

	return (
		<div
			className={`relative w-full bg_card rounded-md border border-slate-800 overflow-hidden p-2 flex items-center cursor-pointer shadow ${
				isSelected ? 'ring-2 ring-purple-600' : ''
			}`}
			onClick={onSelect}
		>
			<div className="flex flex-col flex-grow">
				<h1 className="text-sm font-semibold line-clamp-1">{title}</h1>
				<p className="text-xs text-slate-400">{subtitle}</p>
			</div>
			<audio ref={audioRef} src={src} preload="auto" onEnded={handleAudioEnded}></audio>
			<div
				className="bg-content p-3 cursor-pointer rounded-full flex items-center justify-center"
				onClick={handlePlayPause}
			>
				{isPlaying ? <FaPause size={14} /> : <FaPlay size={14} />}
			</div>
		</div>
	);
};
