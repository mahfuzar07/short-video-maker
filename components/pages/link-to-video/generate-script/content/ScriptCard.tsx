'use client';
import React, {useState, useRef} from 'react';
import {FaCheckCircle, FaEdit, FaSave} from 'react-icons/fa';
import {Input} from 'antd';

const {TextArea} = Input;

interface ScriptCardProps {
	asset: {id: string; title: string; text: string; [key: string]: any};
	selected: boolean;
	onSelect: () => void;
}

export default function ScriptCard({asset, selected, onSelect}: ScriptCardProps) {
	const [text, setText] = useState<string>(asset.text);
	const [isEditing, setIsEditing] = useState(false);
	const textAreaRef = useRef<HTMLTextAreaElement>(null);

	const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
		setText(e.target.value);
	};

	const handleEditClick = () => {
		setIsEditing(true);
		setTimeout(() => textAreaRef.current?.focus(), 0);
	};

	const handleSaveClick = () => {
		setIsEditing(false);
		console.log('Saved text:', text);
	};

	return (
		<div
			className={`relative border p-3 rounded-lg group bg-content ${
				selected ? 'border-indigo-500' : 'border-slate-800 cursor-pointer'
			}`}
			onClick={!isEditing ? onSelect : undefined}
		>
			<FaCheckCircle
				className={`absolute top-1 left-1 bg-white rounded-full z-20 ${
					selected ? 'text-indigo-500' : 'text-slate-300'
				}`}
				size={20}
			/>

			{!isEditing && (
				<div
					className="hidden group-hover:flex items-center justify-center absolute top-1 right-1 rounded-md border-indigo-400 bg-indigo-400/10 text-indigo-600 p-1.5 z-20 cursor-pointer"
					onClick={handleEditClick}
				>
					<FaEdit size={24} />
				</div>
			)}

			{isEditing && (
				<div
					className="flex items-center justify-center absolute top-1 right-1 rounded-md border-indigo-400 bg-indigo-400/10 text-white p-1.5 z-20 cursor-pointer"
					onClick={handleSaveClick}
				>
					<button className="inline-flex cursor-pointer items-center justify-center whitespace-nowrap select-none text-label-md text-color-title transition-opacity ease-out focus-visible:outline-none focus-visible:shadow-focus bg-indigo-500 hover:bg-indigo-600 rounded-xl px-3 py-1">
						<div>save</div>
					</button>
				</div>
			)}

			<div className="w-full mt-8 h-[250px]">
				<h1 className="text-xl font-semibold">{asset.title}</h1>
				<div className="mt-3">
					<TextArea
						autoSize={{minRows: 8, maxRows: 8}}
						className="w-full custom_input"
						value={text}
						onChange={handleTextChange}
						ref={textAreaRef}
						readOnly={!isEditing}
					/>
				</div>
			</div>
		</div>
	);
}
