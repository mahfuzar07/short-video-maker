import Image from 'next/legacy/image';
import React from 'react';

interface StyleImageCardProps {
	imageUrl: string;
	label: string;
	isSelected: boolean;
	onSelect: () => void;
}

const StyleImageCard: React.FC<StyleImageCardProps> = ({
	imageUrl,
	label,
	isSelected,
	onSelect,
}) => {
	return (
		<div
			className={`rounded-lg shadow overflow-hidden relative hover:scale-[1.02] duration-200 cursor-pointer h-max ${
				isSelected ? 'ring-2 ring-purple-600' : ''
			}`}
			onClick={onSelect}
		>
			{/* Images Section */}
			<div className="flex h-full w-full rounded-md overflow-hidden">
				<div
					className="relative w-full h-[100px] overflow-hidden will-change-transform"
				>
					<Image layout='fill' src={imageUrl} alt={`Preview`} className='object-cover'/>
				</div>
			</div>
			{/* Label Section */}
			<div className="absolute h-full right-0 top-1/2 transform -translate-y-1/2 bg-gradient-to-l from-[#0C0A09]/100 text-white text-center py-2 text-sm font-semibold flex items-center justify-center pl-2 pr-1">
				{label}
			</div>
		</div>
	);
};

export default StyleImageCard;
