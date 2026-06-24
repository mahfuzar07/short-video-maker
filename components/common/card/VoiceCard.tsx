'use client';
import React, {useRef, useEffect} from 'react';
import {FaPlay, FaPause, FaCheckDouble} from 'react-icons/fa';

interface VoiceCardProps {
	title: string;
	subtitle: string;
	// supportedLocales: [];
	src: string;
	isSelected: boolean;
	isPlaying: boolean;
	onSelect: () => void;
	onPlayPause: (audioElement: HTMLAudioElement | null) => void;
}

export const VoiceCard: React.FC<VoiceCardProps> = ({
	title,
	subtitle,
	// supportedLocales = [],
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

	return (
		<div
			className={`relative w-full bg-seconday rounded-md overflow-hidden p-2 flex items-center justify-between cursor-pointer shadow hover:bg_card group shadow_3 ${
				isSelected ? 'ring-1 ring-purple-600 bg_card' : ''
			}`}
		>
			<div className="flex flex-col gap-2">
				<div className="flex items-center gap-3">
					<div
						className="bg-gradient-to-t from-teal-400  to-teal-900 p-2.5 rounded-full flex items-center justify-center transition-all duration-300 group-hover:shadow-md group-hover:bg-primary !important"
						onClick={handlePlayPause}
					>
						{isPlaying ? (
							<FaPause size={12} className="text-white" />
						) : (
							<FaPlay
								size={12}
								className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
							/>
						)}
					</div>
					<div className="flex flex-col flex-grow">
						<h1 className="text-xs font-semibold line-clamp-1">{title}</h1>
						<p className="text-[11px] text-slate-400">{subtitle}</p>
					</div>
				</div>
				<div className="flex items-center gap-1">
					{/* {supportedLocales.length > 0 &&
						supportedLocales.map((st: any) => (
							<div className="bg-content text-[10px] px-2 py-0.5 rounded-full flex items-center justify-center font-semibold">
								{Object.entries(st).details}
							</div>
						))} */}
				</div>
			</div>

			<div
				className="bg-content text-xs px-4 py-1.5 cursor-pointer rounded-full flex items-center justify-center flex-shrink-0"
				onClick={onSelect}
			>
				{isSelected ? (
					<p className="m-0 flex items-center gap-2">
						<FaCheckDouble className="text-green-500" />
						<span>Selected</span>
					</p>
				) : (
					<p className="m-0">Select</p>
				)}
			</div>

			<audio ref={audioRef} src={src} preload="auto"></audio>
		</div>
	);
};
