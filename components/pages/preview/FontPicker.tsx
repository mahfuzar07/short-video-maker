import React, {useState} from 'react';
import {ChevronDown} from 'lucide-react';
import {NextFont} from 'next/dist/compiled/@next/font';

interface FontOption {
	className: string;
	style: {
		fontFamily: string;
	};
}

type FontRecord = Record<string, NextFont | FontOption>;

interface FontPickerProps {
	fonts: FontRecord;
	onFontSelect: (fontName: string, fontClass: string) => void;
	initialFont?: string;
	className?: string;
}

const FontPicker: React.FC<FontPickerProps> = ({
	fonts,
	onFontSelect,
	initialFont = Object.keys(fonts)[0],
	className = '',
}) => {
	const [isOpen, setIsOpen] = useState(false);
	const [selectedFont, setSelectedFont] = useState(initialFont);

	const handleFontSelect = (fontName: string, fontClass: string) => {
		setSelectedFont(fontName);
		setIsOpen(false);
		onFontSelect(fontName, fontClass);
	};

	return (
		<div className={`relative w-full ${className}`}>
			<button
				type="button"
				onClick={() => setIsOpen(!isOpen)}
				className="w-full px-4 py-2 text-left border border-slate-400 rounded-md flex items-center justify-between"
				aria-haspopup="listbox"
				aria-expanded={isOpen}
			>
				<span>{selectedFont}</span>
				<ChevronDown
					className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
					aria-hidden="true"
				/>
			</button>

			{isOpen && (
				<div
					className="absolute w-full mt-1 bg-content border border-slate-500 rounded-md overflow-hidden shadow-lg z-10"
					role="listbox"
					aria-label="Font selection"
				>
					{Object.entries(fonts).map(([fontName, fontData]) => (
						<button
							key={fontName}
							onClick={() => handleFontSelect(fontName, fontData.className)}
							className={`w-full px-4 py-2 text-left hover:bg-highlight ${
								selectedFont === fontName ? 'bg-purple-600 hover:bg-purple-600 text-white' : ''
							}`}
							role="option"
							aria-selected={selectedFont === fontName}
						>
							<div className="flex flex-col">
								{/* <span className="text-xs text-slate-200 mb-1">{fontName}</span> */}
								<span className={`${fontData.className} text-sm`}>{fontName}</span>
							</div>
						</button>
					))}
				</div>
			)}
		</div>
	);
};

export default FontPicker;
