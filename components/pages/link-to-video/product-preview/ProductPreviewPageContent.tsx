'use client';
import ProgressLoader from '@/components/common/preloader/ProgressLoader';
import RevideoPlayer from '@/components/revideo/RevideoPlayer';
import {openModal} from '@/redux/slices/layoutSlice';
import React, {useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import Link from 'next/link';

export default function ProductPreviewPageContent() {
	const dispatch = useDispatch();
	return (
		<div className="w-full h-full flex items-center justify-center">
			{/* <ProgressLoader/> */}

			<div className="w-[280px]">
				<div>
					<RevideoPlayer />
				</div>
				<div className="grid grid-cols-2 gap-5 mt-2">
					<Link
						href="/app/link-to-video/generate-script"
						className="inline-flex items-center justify-center whitespace-nowrap gap-2.5 select-none text-label-md text-color-title transition-opacity ease-out focus-visible:outline-none focus-visible:shadow-focus disabled:cursor-not-allowed data-[loading=true]:cursor-progress disabled:text-color-disable bg-highlight hover:bg-content h-10 rounded-xl px-3 w-[130px]"
					>
						<div>Back</div>
					</Link>
					<button
						onClick={() => dispatch(openModal('render'))}
						className="inline-flex cursor-pointer items-center justify-center whitespace-nowrap gap-2.5 select-none text-label-md text-color-title transition-opacity ease-out focus-visible:outline-none focus-visible:shadow-focus disabled:cursor-not-allowed data-[loading=true]:cursor-progress disabled:text-color-disable bg-indigo-500 hover:bg-indigo-600 h-10 rounded-xl px-3 w-[130px]"
					>
						<div>Render</div>
					</button>
				</div>
			</div>
		</div>
	);
}
