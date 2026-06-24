import React from 'react';
import {InboxOutlined} from '@ant-design/icons';
import {message, Upload} from 'antd';
import type {UploadProps} from 'antd';

const {Dragger} = Upload;

interface TextInputProps {
	label?: string;
	col?: boolean;
	hideLabel?: boolean;
	actionUrl?: string;
}

const DragUploader: React.FC<TextInputProps> = ({
	label = 'label title',
	col = false,
	hideLabel = false,
	actionUrl = 'https://660d2bd96ddfa2943b33731c.mockapi.io/api/upload',
}) => {
	const props: UploadProps = {
		name: 'file',
		multiple: false,
		action: actionUrl,
		showUploadList: false,
		onChange(info) {
			const {status} = info.file;
			if (status !== 'uploading') {
				console.log(info.file, info.fileList);
			}
			if (status === 'done') {
				message.success(`${info.file.name} file uploaded successfully.`);
			} else if (status === 'error') {
				message.error(`${info.file.name} file upload failed.`);
			}
		},
		onDrop(e) {
			console.log('Dropped files', e.dataTransfer.files);
		},
	};

	return (
		<div
			className={`flex cursor-pointer gap-2 rounded-md px-2  ${
				col ? 'flex-col gap-0 py-1 w-full' : 'items-center'
			} `}
		>
			{!hideLabel && (
				<div className="flex-1 flex items-center gap-1">
					<h6 className="font-semibold text-sm text-slate-200 line-clamp-1 overflow-hidden">
						{label}
					</h6>
				</div>
			)}

			<div className="flex-1 font-medium text-sm w-full">
				<Dragger {...props}>
					<p className="text-white text-lg">Drag and drop assets here to upload</p>
					<p className="text-indigo-500 mt-2">Browse local files</p>
				</Dragger>
			</div>
		</div>
	);
};

export default DragUploader;
