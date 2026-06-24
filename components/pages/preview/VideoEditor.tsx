'use client';

import {bangers, inter, lily_Script_One, pacifico, roboto_mono} from '@/utils/fonts';
import React, {useEffect, useState} from 'react';
import FontPicker from './FontPicker';
import {ColorPicker} from 'antd';

const fonts = {
	Inter: inter,
	'Roboto Mono': roboto_mono,
	Bangers: bangers,
	Pacifico: pacifico,
	'Lily Script One': lily_Script_One,
};

const VideoEditor = ({onChangeVideoEditor}) => {
	const [fontName, setFontName] = useState('Inter');
	const [fontSize, setFontSize] = useState(70);
	const [fontWeight, setFontWeight] = useState(800);
	const [textColor, setTextColor] = useState('#ffffff');
	const [currentWordColor, setCurrentWordColor] = useState('#ffff00');
	const [currentWordBackgroundColor, setCurrentWordBackgroundColor] = useState('#ff4d4d');
	const [offsetX, setOffsetX] = useState(0);
	const [offsetY, setOffsetY] = useState(-0.2);

	const handleFontSelect = (fontName: string, fontClass: string) => {
		// Handle font selection
		// console.log('Selected font:', fontName, fontClass);
		setFontName(fontName);
	};
	const saveChanges = () => {
		onChangeVideoEditor({
			textColor,
			fontName,
			fontSize,
			fontWeight,
			currentWordColor,
			currentWordBackgroundColor,
		});
	};
	useEffect(() => {
		// console.log({fontName, fontSize, fontStyle, highlightColor, backgroundColor});

		saveChanges();
	}, [textColor, fontName, fontSize, fontWeight, currentWordColor, currentWordBackgroundColor]);

	return (
		<div className="md:p-6 p-3 bg_card text-white max-w-md mx-auto rounded-lg">
			<h2 className="text-sm mb-3 pb-3 border-b border-slate-500 font-medium">Apply Theme</h2>
			<div className="grid grid-cols-3 gap-2 mb-6 mt-3">
				{['Black', 'Duality', 'Mystique', 'Caution', 'Toons', 'Mustard', 'Verana', 'White'].map(
					(theme) => (
						<button
							key={theme}
							className={`py-2 px-2 rounded text-center text-sm ${
								theme === 'Caution' ? 'bg-purple-500 text-white font-medium' : 'hover:bg-white/10'
							}`}
						>
							{theme}
						</button>
					),
				)}
			</div>

			<div className="space-y-4">
				{/* Font Size */}
				<div className="grid grid-cols-2 gap-4 mb-6 mt-3">
					<div>
						<label className="block text-sm mb-1">Size</label>
						<input
							type="number"
							defaultValue={fontSize}
							onBlur={(e) => setFontSize(e.target.value)}
							className="w-full p-2 rounded bg-white/10 text-white text-base"
						/>
					</div>

					<div>
						<label className="block text-sm mb-1">Weight</label>
						<input
							type="number"
							defaultValue={fontWeight}
							onBlur={(e) => setFontWeight(e.target.value)}
							className="w-full p-2 rounded bg-white/10 text-white text-base"
						/>
					</div>
				</div>
				{/* Font Selector */}
				<div className="flex items-center">
					<h2 className="flex-1 text-sm">Font Styles</h2>
					<div className="flex-1">
						<FontPicker fonts={fonts} onFontSelect={handleFontSelect} initialFont="Inter" />
					</div>
				</div>

				<div className="flex items-center gap-2 justify-between">
					<h5 className="flex-1 text-sm">Text Color</h5>
					<div className="flex-1 flex items-end justify-end">
						<ColorPicker
							defaultValue={textColor}
							onChange={(color) => setTextColor(color.toHexString())}
							size="large"
							className="lg:w-[100%] w-[80%]"
							showText
						/>
					</div>
				</div>

				<div className="flex items-center gap-2 justify-between">
					<h5 className="flex-1 text-sm">Highlight Text Color</h5>
					<div className="flex-1 flex items-end justify-end">
						<ColorPicker
							defaultValue={currentWordColor}
							onChange={(color) => setCurrentWordColor(color.toHexString())}
							size="large"
							className="lg:w-[100%] w-[80%]"
							showText
						/>
					</div>
				</div>
				<div className="flex items-center gap-2 justify-between">
					<h5 className="flex-1 text-sm">Highlight Background Color</h5>
					<div className="flex-1 flex items-end justify-end">
						<ColorPicker
							defaultValue={currentWordBackgroundColor}
							onChange={(color) => setCurrentWordBackgroundColor(color.toHexString())}
							size="large"
							className="lg:w-[100%] w-[80%]"
							showText
						/>
					</div>
				</div>
			</div>
		</div>
	);
};

export default VideoEditor;
