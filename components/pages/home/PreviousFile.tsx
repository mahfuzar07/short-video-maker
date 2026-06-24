'use client';

import {Player} from '@revideo/player-react';
import {useState} from 'react';
import {LoaderCircle} from 'lucide-react';
import project from '@/revideo/yt-short/project';
import ReelGenerator from '@/components/generator/ReelGenerator';
import {getGithubRepositoryInfo} from '@/app/actions';
import {parseStream} from '@/utils/parse';
import {metadata} from '@/app/layout';

function Button({
	children,
	loading,
	onClick,
}: {
	children: React.ReactNode;
	loading: boolean;
	onClick: () => void;
}) {
	return (
		<button
			className="text-sm flex items-center gap-x-2 rounded-md p-2 bg-gray-200 text-gray-700 hover:bg-gray-300"
			onClick={() => onClick()}
			disabled={loading}
		>
			{loading && <LoaderCircle className="animate-spin h-4 w-4 text-gray-700" />}
			{children}
		</button>
	);
}

function RenderComponent({
	stargazerTimes,
	repoName,
	repoImage,
}: {
	stargazerTimes: number[];
	repoName: string;
	repoImage: string | null | undefined;
}) {
	const [renderLoading, setRenderLoading] = useState(false);
	const [progress, setProgress] = useState(0);
	const [downloadUrl, setDownloadUrl] = useState<string | null>(null);

	/**
	 * Render the video.
	 */
	async function render() {
		setRenderLoading(true);
		const res = await fetch('/api/render', {
			method: 'POST',
			headers: {
				// eslint-disable-next-line @typescript-eslint/naming-convention
				'Content-Type': 'application/json',
			},
			body: JSON.stringify({
				variables: {
					images: metadata.images,
					audioUrl: metadata.audioUrl,
					words: metadata.words,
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

		const downloadUrl = await parseStream(res.body!.getReader(), (p) => setProgress(p));
		setRenderLoading(false);
		setDownloadUrl(downloadUrl);
	}

	return (
		<div className="flex gap-x-4">
			{/* Progress bar */}
			<div className="text-sm flex-1 bg-gray-100 rounded-md overflow-hidden">
				<div
					className="text-gray-600 bg-gray-400 h-full flex items-center px-4 transition-all transition-200"
					style={{
						width: `${Math.round(progress * 100)}%`,
					}}
				>
					{Math.round(progress * 100)}%
				</div>
			</div>
			{downloadUrl ? (
				<a
					href={downloadUrl}
					download
					className="text-sm flex items-center gap-x-2 rounded-md p-2 bg-green-200 text-gray-700 hover:bg-gray-300"
				>
					Download video
				</a>
			) : (
				<Button onClick={() => render()} loading={renderLoading}>
					Render video
				</Button>
			)}
		</div>
	);
}

export default function Home() {
	const [repoName, setRepoName] = useState<string>('');
	const [repoImage, setRepoImage] = useState<string | null>();
	const [stargazerTimes, setStargazerTimes] = useState<number[]>([]);

	const [githubLoading, setGithubLoading] = useState(false);
	const [needsKey, setNeedsKey] = useState(false);
	const [key, setKey] = useState('');
	const [error, setError] = useState<string | null>();

	/**
	 * Get information about the repository from Github.
	 */
	async function fetchInformation(repoName: `${string}/${string}`, key: string) {
		setGithubLoading(true);
		const response = await getGithubRepositoryInfo(repoName, key ?? undefined);
		setGithubLoading(false);

		if (response.status === 'rate-limit') {
			setNeedsKey(true);
			return;
		}

		if (response.status === 'error') {
			setError('Failed to fetch repository information from Github.');
			return;
		}

		setStargazerTimes(response.stargazerTimes);
		setRepoImage(response.repoImage);
	}

	return (
		<>
			<div className="min-h-screen m-auto items-center justify-center flex flex-col gap-y-4">
				{error && <div className="text-sm text-red-600">{error}</div>}

				<div className="w-full">
					{/* <VideoGenerator /> */}
					<ReelGenerator />
				</div>
				<div>
					<div className="rounded-lg overflow-hidden bg-black">
						{/* You can find the scene code inside revideo/src/scenes/example.tsx */}
						{/* <Player
							project={project}
							controls={true}
							// variables={{
							// 	data: stargazerTimes.length > 0 ? stargazerTimes : undefined,
							// 	repoName: repoName ? repoName : undefined,
							// 	repoImage: repoImage ? repoImage : undefined,
							// }}
							variables={{
								images: metadata.images,
								audioUrl: metadata.audioUrl,
								words: metadata.words,
							}}
							// height={800}
							// width={450}
						/> */}
					</div>
				</div>
				<RenderComponent
					stargazerTimes={stargazerTimes}
					repoName={repoName}
					repoImage={repoImage}
				/>
			</div>
		</>
	);
}
