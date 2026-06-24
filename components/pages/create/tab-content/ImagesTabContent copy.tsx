import React, {useState} from 'react';
import StyleImageCard from '@/components/common/card/StyleImageCard';
import {useDispatch} from 'react-redux';
import {setStyleId} from '@/redux/slices/createVideoSlice';

export default function ImagesTabContent() {
	const dispatch = useDispatch();

	const [selectedCardIndex, setSelectedCardIndex] = useState<number | null>(null);

	const handleCardSelect = (index: number) => {
		setSelectedCardIndex(index === selectedCardIndex ? null : index);
		dispatch(setStyleId(StyleImages[index].label));
	};
	const StyleImages = [
		{
			label: '4k realistic',
			images: [
				'/images/realistic_1.png',
				// '/images/realistic_2.png',
				// '/images/realistic_3.png',
				// '/images/realistic_4.png',
			],
		},
		{
			label: 'Line Art',
			images: [
				'/images/lineart_1.png',
				// '/images/lineart_2.png',
				// '/images/lineart_3.png',
				// '/images/lineart_4.png',
			],
		},
		{
			label: 'Cartoon',
			images: [
				'/images/cartoon_1.png',
				'/images/cartoon_2.png',
				'/images/cartoon_3.png',
				'/images/cartoon_4.png',
			],
		},
		{
			label: 'Collage',
			images: [
				'/images/collage_1.png',
				'/images/collage_2.png',
				'/images/collage_3.png',
				'/images/collage_4.png',
			],
		},
		{
			label: 'Kawali',
			images: [
				'/images/kawali_1.png',
				'/images/kawali_2.png',
				'/images/kawali_3.png',
				'/images/kawali_4.png',
			],
		},
		{
			label: 'Cinematic',
			images: [
				'/images/cinema_1.png',
				'/images/cinema_2.png',
				'/images/cinema_3.png',
				'/images/cinema_4.png',
			],
		},
		{
			label: 'Digital Art',
			images: [
				'/images/digital_1.png',
				'/images/digital_2.png',
				'/images/digital_3.png',
				'/images/digital_4.png',
			],
		},
		{
			label: 'Neon Futuristic',
			images: [
				'/images/neon_1.png',
				'/images/neon_2.png',
				'/images/neon_3.png',
				'/images/neon_4.png',
			],
		},
		{
			label: 'Japanese Ink',
			images: [
				'/images/japan_1.png',
				'/images/japan_2.png',
				'/images/japan_3.png',
				'/images/japan_4.png',
			],
		},
		{
			label: 'Comic Book',
			images: [
				'/images/comic_1.png',
				'/images/comic_2.png',
				'/images/comic_3.png',
				'/images/comic_4.png',
			],
		},
		{
			label: 'Playground',
			images: [
				'/images/playground_1.png',
				'/images/playground_2.png',
				'/images/playground_3.png',
				'/images/playground_4.png',
			],
		},
		{
			label: 'Anime',
			images: [
				'/images/anime_1.png',
				'/images/anime_2.png',
				'/images/anime_3.png',
				'/images/anime_4.png',
			],
		},
	];
	return (
		<div className="px-2 min-h-[250px] pb-16">
			<div className="grid gap-3 sm:grid-cols-1 md:grid-cols-2">
				{StyleImages.map((card, index) => (
					<StyleImageCard
						key={index}
						imageUrls={card.images}
						label={card.label}
						isSelected={index === selectedCardIndex}
						onSelect={() => handleCardSelect(index)}
					/>
				))}
			</div>
		</div>
	);
}
