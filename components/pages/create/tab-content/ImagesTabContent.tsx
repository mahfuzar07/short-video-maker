import React, {useState} from 'react';
import StyleImageCard from '@/components/common/card/StyleImageCard';
import {useDispatch} from 'react-redux';
import {setStyleId} from '@/redux/slices/createVideoSlice';

export default function ImagesTabContent() {
	const dispatch = useDispatch();

	const [selectedCardIndex, setSelectedCardIndex] = useState<number | null>(null);

	const handleCardSelect = (index: number) => {
		setSelectedCardIndex(index === selectedCardIndex ? null : index);
		dispatch(setStyleId(StyleImages[index].description));
	};

	const StyleImages = [
		{
			label: 'Collage',
			description:
				'A retro-futuristic collage with vibrant oranges and teals, featuring geometric shapes and newspaper elements. Includes vintage textures and layered abstract elements in a mid-century modern style.',
			thumbnail: '/images/collage_1.png',
			preview:
				'https://s3.us-east-1.amazonaws.com/remotionlambda-useast1-xf0gzs2tlh/renders/8z2esv2mmp/out.mp4',
		},
		{
			label: 'Cinematic',
			description:
				'A cinematic scene with dramatic lighting, city scape or natural landscape, a wide aspect ratio, and epic composition.',
			thumbnail: '/images/cinema_1.png',
			preview:
				'https://s3.us-east-1.amazonaws.com/remotionlambda-useast1-xf0gzs2tlh/renders/4098vuqnp3/out.mp4',
		},
		{
			label: 'Digital Art',
			description:
				'A digitacl artwork with vibrant colors, smooth gradients, and intricate details.',
			thumbnail: '/images/digital_1.png',
			preview:
				'https://s3.us-east-1.amazonaws.com/remotionlambda-useast1-xf0gzs2tlh/renders/53fviki4b8/out.mp4',
		},
		{
			label: 'Neon Futuristic',
			description: 'A neon-punk scene with vibrant neon colors and cyberpunk aesthetics.',
			thumbnail: '/images/neon_1.png',
			preview:
				'https://s3.us-east-1.amazonaws.com/remotionlambda-useast1-xf0gzs2tlh/renders/ribo5xsrku/out.mp4',
		},
		{
			label: 'Comic Book',
			description:
				'A comic book panel style with bold outlines, flat colors, and dramatic shadows.',
			thumbnail: '/images/comic_1.png',
			preview: '',
		},
		{
			label: 'Playground',
			description:
				'A playful 3D render in an animated movie style with balanced colors and soft lighting.',
			thumbnail: '/images/playground_1.png',
			preview: '',
		},
		{
			label: '4k Realistic',
			description: 'A 4k ultra-realistic image captured using a Sony A7RIV camera.',
			thumbnail: '/images/realistic_1.png',
			preview:
				'https://s3.us-east-1.amazonaws.com/remotionlambda-useast1-xf0gzs2tlh/renders/d0i25n4ln9/out.mp4',
		},
	];

	return (
		<div className="px-2 min-h-[250px] pb-16">
			<div className="grid gap-3 sm:grid-cols-2 md:grid-cols-4">
				{StyleImages.map((card, index) => (
					<StyleImageCard
						key={index}
						imageUrl={card.thumbnail}
						label={card.label}
						isSelected={index === selectedCardIndex}
						onSelect={() => handleCardSelect(index)}
					/>
				))}
			</div>
		</div>
	);
}
