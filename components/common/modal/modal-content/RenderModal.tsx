'use client';
import React, {useState} from 'react';
import {Button, Modal, Watermark} from 'antd';
import {useDispatch, useSelector} from 'react-redux';
import {closeModal, openModal} from '@/redux/slices/layoutSlice';
import {PlusOutlined} from '@ant-design/icons';
import {RootState} from '@/redux/store';
import Image from 'next/image';
import {FaCrown} from 'react-icons/fa';

interface WatermarkConfig {
	content: string;
	color: string | Color;
	fontSize: number;
	zIndex: number;
	rotate: number;
	gap: [number, number];
	offset?: [number, number];
}

export default function RenderModal() {
	const dispatch = useDispatch();
	const {isModalOpen, modalType} = useSelector((state: RootState) => state.layout);

	const handleCancel = () => {
		dispatch(closeModal());
	};

	const handleCreate = (key: string) => {
		dispatch(openModal(key));
	};

	const [config, setConfig] = useState<WatermarkConfig>({
		content: 'Vid Maker',
		color: 'rgba(214, 211, 211 )',
		fontSize: 12,
		zIndex: 11,
		rotate: -22,
		gap: [50, 50],
		offset: undefined,
	});
	const {content, color, fontSize, zIndex, rotate, gap, offset} = config;

	const watermarkProps: WatermarkProps = {
		content,
		zIndex,
		rotate,
		gap,
		offset,
		font: {color: typeof color === 'string' ? color : color.toRgbString(), fontSize},
	};

	return (
		<Modal
			open={isModalOpen && modalType === 'render'}
			onCancel={handleCancel}
			width={800}
			footer={false}
			centered
		>
			<div className="py-10 px-3">
				<div className="flex justify-center items-center w-full text-white">
					<div className="flex gap-10 py-5 rounded-lg">
						{/* Left Section: Preview Cards */}
						<div className="flex ring-4 ring-slate-500/10 rounded-md p-1">
							{/* Free Plan */}
							<Watermark {...watermarkProps}>
								<div className="relative w-44 h-full overflow-hidden">
									<Image
										fill
										src="https://cdn.pixabay.com/photo/2023/01/30/11/04/cat-7755394_1280.jpg"
										alt="Free Plan"
										className="w-full h-full object-cover"
									/>
									<div className="absolute bottom-3 w-[50%] mx-auto inset-x-0 flex items-center justify-center text-sm font-bold bg-gradient-to-b from-transparent via-white/80 shadow-lg py-1 to-white text-gray-800 rounded-full">
										Free Plan
									</div>
								</div>
							</Watermark>

							{/* Paid Plan */}
							<div className="relative w-44 hfull overflow-hidden">
								<Image
									fill
									src="https://cdn.pixabay.com/photo/2023/01/30/11/04/cat-7755394_1280.jpg"
									alt="Paid Plan"
									className="w-full h-full object-cover"
								/>
								<div className="absolute bottom-3 w-[50%] mx-auto inset-x-0 flex items-center justify-center text-sm font-bold bg-gradient-to-b from-transparent via-white/90 shadow-lg py-1 to-white text-gray-800 rounded-full">
									Paid Plan
								</div>
							</div>
						</div>

						{/* Right Section: Confirmation */}
						<div className="flex flex-col gap-4">
							<h2 className="text-lg font-semibold text-gray-200">
								Rendering will use credits as shown below. Please confirm.
							</h2>
							<div className="bg-content rounded-lg p-4">
								<div className="flex justify-between items-center mb-3">
									<span className="text-sm text-gray-400">Credits needed</span>
									<span className="text-sm font-semibold">5</span>
								</div>
								<div className="flex justify-between items-center border-t border-slate-800 pt-3">
									<span className="text-sm text-gray-400">Available credits</span>
									<span className="text-sm font-semibold">5</span>
								</div>
							</div>
							<button className="w-full py-3 bg-orange-500 text-sm font-semibold rounded-lg hover:bg-orange-700 flex items-center gap-3 justify-center">
								<FaCrown /> Remove watermark
							</button>
							<button className="w-full py-3 bg-blue-500 text-sm font-semibold rounded-lg hover:bg-blue-700">
								Render video
							</button>
						</div>
					</div>
				</div>
			</div>
		</Modal>
	);
}
