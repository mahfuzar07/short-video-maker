'use client';
import Image from 'next/image';
import React from 'react';
import {FaCheckCircle, FaRegTrashAlt} from 'react-icons/fa';

interface AssetCardProps {
	asset: {id: string; image: string; [key: string]: any};
	selected: boolean;
	onSelect: () => void;
	onDelete: () => void;
}

export default function AssetCard({asset, selected, onSelect, onDelete}: AssetCardProps) {
	return (
		<div
			onClick={onSelect}
			className={`relative border p-1 rounded-lg cursor-pointer group ${
				selected ? 'border-indigo-500' : 'border-slate-800'
			}`}
		>
			{selected ? (
				<FaCheckCircle
					className="absolute top-1 left-1 text-indigo-500 bg-white rounded-full z-20"
					size={20}
				/>
			) : (
				<FaCheckCircle
					className="absolute top-1 left-1 text-slate-300 bg-white rounded-full z-20"
					size={20}
				/>
			)}
			<FaRegTrashAlt
				onClick={(e) => {
					e.stopPropagation();
					onDelete();
				}}
				className="hidden group-hover:block absolute top-1 right-1 text-red-600 rounded-md bg-white/60 p-0.5 z-20 cursor-pointer"
				size={22}
			/>
			<div className="relative w-full h-32 object-cover rounded-lg">
				<Image
					src={asset.image}
					fill
					alt={`Asset ${asset.id}`}
					className="w-full h-full object-cover rounded-md"
				/>
			</div>
		</div>
	);
}
