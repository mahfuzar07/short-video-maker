'use client';
import {useState, useEffect} from 'react';

const ProgressLoader: React.FC = () => {
	const [progress, setProgress] = useState<number>(0);

	useEffect(() => {
		const interval = setInterval(() => {
			setProgress((prev) => {
				if (prev < 100) {
					return prev + 1;
				}
				clearInterval(interval);
				return prev;
			});
		}, 45);

		return () => clearInterval(interval);
	}, []);

	return (
		<div className="h-full w-full relative">
			<div className="absolute inset-0 flex items-center justify-center">
				<div className="absolute left-[40%] top-[30%] w-[200px] aspect-square rounded-full style_1 opacity-50 animate-pulse"></div>
				<div className="absolute left-[50%] w-[100px] aspect-square rounded-full style_2 opacity-50 animate-bounce"></div>
				<div className="absolute left-[50%] w-[150px] aspect-square rounded-full style_3 opacity-50 animate-pulse"></div>
				<div className="absolute top-[50%] left-[45%] w-[150px] aspect-square rounded-full style_2 opacity-50 animate-pulse"></div>
			</div>
			{/* Progress text */}
			<div className="absolute inset-0 flex flex-col gap-5 items-center justify-center">
				<span className="text-white text-2xl font-bold">{progress} %</span>
				<div className=" text-slate-200 text-sm font-semibold text-center">
					AI generating scripts ... <br />
					This step will take up to 60 seconds
				</div>
			</div>
			{/* Loading text */}
		</div>
	);
};

export default ProgressLoader;
