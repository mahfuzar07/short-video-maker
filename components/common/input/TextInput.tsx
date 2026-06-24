'use client';
import React, {useState, useEffect, CSSProperties} from 'react';
import {Input} from 'antd';

interface TextInputProps {
	label?: string;
	optional?: boolean;
	placeholder?: string;
	style?: CSSProperties;
	inputStyle?: CSSProperties;
	onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
	keyType?: string;
	prefix?: React.ReactNode;
	suffix?: React.ReactNode;
	col?: boolean;
	onClick?: () => void;
	textRight?: boolean;
	border?: boolean;
	initialValue?: string | number | null;
}

const TextInput: React.FC<TextInputProps> = ({
	label = 'label title',
	placeholder,
	style,
	inputStyle,
	onChange,
	keyType,
	prefix,
	suffix,
	col,
	onClick,
	textRight,
	border,
	initialValue,
	optional,
}) => {
	const [value, setValue] = useState<string | number | null>(initialValue || null);

	const handleValueChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		setValue(e.target.value);
		if (onChange) {
			onChange(e);
		}
	};

	useEffect(() => {
		setValue(initialValue);
	}, [initialValue]);

	return (
		<div
			className={`flex  cursor-pointer gap-2 rounded-md py-[4px] px-2 ${
				col ? 'flex-col gap-0 py-1' : 'items-center'
			} ${border ? 'border-t border-slate-200' : ''} `}
			style={style}
		>
			{/* Label and optional screen selector */}
			<div className="flex-1 flex items-center gap-1">
				<h6 className="font-semibold text-sm text-slate-200 line-clamp-1 overflow-hidden">
					{label}
				</h6>
				{optional && <span className="text-sm text-slate-500 font-semibold">(Optional)</span>}
			</div>

			{/* Input number with unit selection */}
			<div className="flex-1 ml-[-4px] py-2 font-medium text-sm">
				<Input
					suffix={suffix}
					prefix={prefix}
					style={inputStyle}
					placeholder={placeholder || `Enter value`}
					className={`w-full custom_input ${textRight ? 'text-right' : ''}`}
					size="small"
					value={value !== null ? value : undefined}
					onChange={handleValueChange}
					onClick={onClick}
					type={keyType}
				/>
			</div>
		</div>
	);
};

export default TextInput;
