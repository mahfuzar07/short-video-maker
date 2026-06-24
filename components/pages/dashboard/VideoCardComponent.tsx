'use client';

import React, {useState} from 'react';
import {EditOutlined, EllipsisOutlined, EyeFilled, SettingOutlined} from '@ant-design/icons';
import {Avatar, Card, Flex, Switch} from 'antd';
import Image from 'next/image';
import Link from 'next/link';

const actions: React.ReactNode[] = [
	<EditOutlined key="edit" />,
	<EyeFilled key="preview" />,
	// <EllipsisOutlined key="ellipsis" />,
];

function VideoCardComponent({id, image, description}) {
	const [loading, setLoading] = useState<boolean>(false);

	let imgPath = image;
	try {
		imgPath = new URL(image).pathname;
	} catch (error) {
		console.error('Invalid URL:', image);
	}

	const getActions = (id: string): React.ReactNode[] => {
		return [
			<EditOutlined key="edit" />,
			<Link href={`/app/preview/${id}`}>
				<EyeFilled key="preview" />
			</Link>,
			// <EllipsisOutlined key="ellipsis" />,
		];
	};

	return (
		<div>
			{/* <Card
				cover={
					<div className="relative w-full h-[250px]">
						<Image layout="fill" alt="example" src={imgPath} className="object-cover" />
					</div>
				}
				loading={loading}
				actions={getActions(id)}
			>
				<Card.Meta
					description={
						<>
							<p>{description}</p>
						</>
					}
				/>
			</Card> */}
			<div className="bg_card rounded overflow-hidden">
				<div className="relative w-full h-[250px]">
					<Image
						fill
						alt="example"
						src={image || 'https://cdn.pixabay.com/photo/2015/01/11/09/19/film-596009_640.jpg'}
						className="object-cover hover:object-scale-down transition-transform"
					/>
				</div>
				<div className="p-3">
					<p className="text-xs text-slate-300 line-clamp-5">{description}</p>
				</div>
			</div>
			<div className="grid grid-cols-2 gap-2 mt-1">
				<Link
					href={`/app/preview/${id}`}
					className="flex items-center justify-center select-none bg_card hover:bg-white/10 h-10 px-3 basis-1/2 text-xs"
				>
					<EditOutlined key="edit" />
				</Link>
				<Link
					href={`/app/preview/${id}`}
					className="flex items-center justify-center select-none bg_card hover:bg-white/10 h-10 px-3 basis-1/2 text-xs"
				>
					<EyeFilled key="preview" />
				</Link>
			</div>
		</div>
	);
}

export default VideoCardComponent;
