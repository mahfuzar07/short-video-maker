'use client';
import ProgressLoader from '@/components/common/preloader/ProgressLoader';
import RevideoPlayer from '@/components/revideo/RevideoPlayer';
import {openModal} from '@/redux/slices/layoutSlice';
import {parseStream} from '@/utils/parse';
import React, {useCallback, useEffect, useRef, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import Link from 'next/link';
import axios from 'axios';
import useSWR from 'swr';
import {Card} from 'antd';
import VideoEditor from './VideoEditor';

export default function PreviewPageContent({id}) {
	const dispatch = useDispatch();
	const [progress, setProgress] = useState(0);
	const [downloadUrl, setDownloadUrl] = useState('');
	// const playerContainerRef = useRef(null);
	const [playerWidth, setPlayerWidth] = useState();
	const [captionSetting, setCaptionSetting] = useState();

	const playerContainerRef = useCallback(
		(node) => {
			if (node) {
				const playerW = Math.floor((node.getBoundingClientRect().height * 9) / 16);
				// setPlayerWidth(playerW);
				if (!playerWidth) {
					setPlayerWidth(playerW);
					console.log({playerW});
				}
				// set
			}
		},
		[playerWidth],
	);
	// console.log({playerWidth});
	const fetechRenderData = async () => {
		const resq = await axios.post('/api/data/render-data', {id}).then((res) => res.data.data);

		// console.log(resq);

		return resq;
	};

	const {data: renderData, isLoading} = useSWR('/api/data/render-data', fetechRenderData);
	console.log(renderData);
	const handleRENDER = () => {
		if (renderData) {
			const rData = {
				images: renderData.images,
				audioUrl: renderData.audioUrl,
				musicUrl: `http://localhost:3000${renderData.musicUrl}`,
				words: renderData.words,
			};

			render(rData);
		}
	};

	async function render({images, audioUrl, musicUrl, words}) {
		setDownloadUrl('');
		console.log({images, audioUrl, words});

		const res = await fetch('/api/render', {
			method: 'POST',
			headers: {
				// eslint-disable-next-line @typescript-eslint/naming-convention
				'Content-Type': 'application/json',
			},
			body: JSON.stringify({
				// variables: {
				// 	data: stargazerTimes.length ? stargazerTimes : undefined,
				// 	repoName: repoName || undefined,
				// 	repoImage: repoImage || undefined,
				// },
				type: renderData?.type || 'PROMPT',
				variables: {
					images: images,
					audioUrl: audioUrl,
					musicUrl: musicUrl,
					words: words,
					captionSetting: captionSetting,
				},
				settings: {
					shared: {
						size: {x: 720, y: 1280},
					},
				},
				streamProgress: true,
			}),
		}).catch((e) => console.log(e));

		if (!res) {
			alert('Failed to render video.');
			return;
		}

		// const downloadUrl = await parseStream(res.body!.getReader(), (p) => setProgress(p));
		const downloadUrl = await res.json();
		console.log(downloadUrl);
		// setRenderLoading(false);
		setDownloadUrl(downloadUrl.file);
		// window.open(downloadUrl);
	}

	const handleDownload = () => {
		const downloadLink = document.createElement('a');
		downloadLink.href = downloadUrl;
		downloadLink.download = 'video.mp4';
		document.body.appendChild(downloadLink);
		downloadLink.click();
		setDownloadUrl('');
	};

	const onChangeVideoEditor = (values) => {
		console.log(values);
		setCaptionSetting(values);
	};

	return (
		<div className="w-full h-full flex items-center justify-center p-0 md:p-3">
			{isLoading ? (
				<ProgressLoader />
			) : (
				<div className="w-full h-full ">
					<div className="grid lg:grid-cols-2 grid-cols-1 lg:gap-0 gap-5 justify-items-center content-center md:px-5 px-2 pt-5 lg:pb-14 pb-5">
						<div ref={playerContainerRef} className="col-span-1">
							<div className='bg_card lg:p-5 p-3 rounded-md'>
								<div className={`w-[${playerWidth || 250}px]`}>
									{renderData && (
										<RevideoPlayer data={renderData} captionSetting={captionSetting} />
									)}
								</div>
								<div className="grid grid-cols-2 gap-5 mt-5">
									<Link
										href="/app/create"
										className="inline-flex items-center justify-center whitespace-nowrap gap-2.5 select-none text-label-md text-color-title transition-opacity ease-out focus-visible:outline-none focus-visible:shadow-focus disabled:cursor-not-allowed data-[loading=true]:cursor-progress disabled:text-color-disable bg-orange-400 hover:bg-orange-300 h-12 rounded-xl px-3  basis-1/2"
									>
										<div>Back</div>
									</Link>
									{downloadUrl ? (
										<button
											onClick={handleDownload}
											// onClick={() => dispatch(openModal('render'))}
											className="inline-flex cursor-pointer items-center justify-center whitespace-nowrap gap-2.5 select-none text-label-md text-color-title transition-opacity ease-out focus-visible:outline-none focus-visible:shadow-focus disabled:cursor-not-allowed data-[loading=true]:cursor-progress disabled:text-color-disable bg-indigo-500 hover:bg-indigo-600 h-12 rounded-xl px-3 w-full"
										>
											<div>Download</div>
										</button>
									) : (
										<button
											onClick={() => handleRENDER()}
											// onClick={() => dispatch(openModal('render'))}
											className="inline-flex cursor-pointer items-center justify-center whitespace-nowrap gap-2.5 select-none text-label-md text-color-title transition-opacity ease-out focus-visible:outline-none focus-visible:shadow-focus disabled:cursor-not-allowed data-[loading=true]:cursor-progress disabled:text-color-disable bg-indigo-500 hover:bg-indigo-600 h-12 rounded-xl px-3 w-full"
										>
											<div>Render</div>
										</button>
									)}
								</div>
							</div>
						</div>
						<div className="col-span-1">
							<VideoEditor onChangeVideoEditor={onChangeVideoEditor} />
						</div>
					</div>
				</div>
			)}
		</div>
	);
}
