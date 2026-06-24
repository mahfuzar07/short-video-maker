'use client';
import React from 'react';
import {Button, Modal} from 'antd';
import {useDispatch, useSelector} from 'react-redux';
import {closeModal, openModal} from '@/redux/slices/layoutSlice';
import {PlusOutlined} from '@ant-design/icons';
import {RootState} from '@/redux/store';

export default function ScriptWriteModal() {
	const dispatch = useDispatch();
	const {isModalOpen, modalType} = useSelector((state: RootState) => state.layout);

	const handleCancel = () => {
		dispatch(closeModal());
	};

	const handleCreate = (key: string) => {
		dispatch(openModal(key));
	};

	return (
		<Modal
			open={isModalOpen && modalType === 'script-write'}
			onCancel={handleCancel}
			footer={
				<div className="flex items-center justify-between w-full bg-white px-5 py-4">
					<Button icon={<PlusOutlined />} type="text" onClick={() => handleCreate('vendor')}>
						Start with new vendor
					</Button>
					<Button onClick={handleCancel} type="default">
						Cancel
					</Button>
				</div>
			}
			closable={false}
			centered
		>
			<div className="p-5">
				<h6 className="text-base font-bold">Select Vendor</h6>
			</div>
		</Modal>
	);
}
