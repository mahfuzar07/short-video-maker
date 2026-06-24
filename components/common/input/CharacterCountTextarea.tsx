'use client';

import {setScript} from '@/redux/slices/createVideoSlice';
import {openModal} from '@/redux/slices/layoutSlice';
import {RootState} from '@/redux/store';
import React, {useEffect, useState} from 'react';
import {IoSparkles} from 'react-icons/io5';
import {useDispatch, useSelector} from 'react-redux';

const CharacterCountTextarea: React.FC = () => {
	const dispatch = useDispatch();
	const {script} = useSelector((state: RootState) => state.createVideo);

	const [charCount, setCharCount] = useState<number>(0);
	const [value, setValue] = useState<string>(script);

	const maxLength = 1200;

	const handleChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
		const text = event.target.value;
		const currentCount = event.target.value.length;
		setValue(text);
		setCharCount(currentCount);

		dispatch(setScript(text));
	};

	useEffect(() => {
		setValue(script);
	}, [script]);

	return (
		<div className="w-full p-2 relative">
			<textarea
				name="the-textarea"
				id="the-textarea"
				value={value}
				maxLength={maxLength}
				placeholder="Enter your video script here..."
				autoFocus
				onChange={handleChange}
				className="w-full bg_card shadow_3 min-h-[300px] resize-none rounded-lg border border-slate-800 pt-3 px-3  pb-10 text-slate-200 focus:outline-none focus:ring-1 focus:ring-slate-600"
			></textarea>
			<div className="text-sm w-max absolute bottom-[25px] left-[20px]">
				<button
					onClick={() => dispatch(openModal('script-write'))}
					className="border-none outline-none flex items-center gap-2 px-5 py-2 text-sm bg-purple-500 text-white font-semibold rounded-full hover:bg-highlight"
				>
					<IoSparkles /> <span>AI Script writer</span>
				</button>
			</div>
			{/* <div className="text-sm w-max absolute bottom-[25px] right-[20px]">
				<span>{charCount}</span>
				<span> / {maxLength}</span>
			</div> */}
		</div>
	);
};

export default CharacterCountTextarea;
