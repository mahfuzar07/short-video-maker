'use client';
import React, {useState, useEffect, CSSProperties} from 'react';
import {Input} from 'antd';

const {TextArea} = Input;

interface TextInputProps {
	label?: string;
	placeholder?: string;
	style?: CSSProperties;
	inputStyle?: CSSProperties;
	onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
	prefix?: React.ReactNode;
	suffix?: React.ReactNode;
	col?: boolean;
	onClick?: () => void;
	textRight?: boolean;
	border?: boolean;
	initialValue?: string | number | null;
	hideLabel?: boolean;
}

const TextAreaInput: React.FC<TextInputProps> = ({
	label = 'Label Title',
	placeholder = 'Enter your text here',
	style,
	inputStyle,
	onChange,
	prefix,
	suffix,
	col,
	onClick,
	textRight,
	border,
	initialValue,
	hideLabel = false,
}) => {
	const [value, setValue] = useState<string | number | null>(initialValue || null);

	const handleValueChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
		setValue(e.target.value);
		onChange?.(e);
	};

	useEffect(() => {
		setValue(initialValue);
	}, [initialValue]);

	return (
		<div
			className={`flex  cursor-pointer gap-2 rounded-md py-[4px] px-2 ${
				col ? 'flex-col gap-0 py-1' : 'items-center'
			} `}
			style={style}
		>
			{!hideLabel && (
				<div className="flex-1 flex items-center gap-1">
					<h6 className="font-semibold text-sm text-slate-200 line-clamp-1 overflow-hidden">
						{label}
					</h6>
				</div>
			)}

			<div className="flex-1 ml-[-4px] py-2 font-medium text-sm">
				<TextArea
					autoSize={{minRows: 4, maxRows: 5}}
					style={inputStyle}
					placeholder={placeholder}
					className={`w-full custom_input ${textRight ? 'text-right' : ''}`}
					value={value !== null ? value : undefined}
					onChange={handleValueChange}
					onClick={onClick}
				/>
			</div>
		</div>
	);
};

export default TextAreaInput;
