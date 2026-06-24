'use client';
import React from 'react';
import {Modal, Empty} from 'antd';
import {useSelector, useDispatch} from 'react-redux';
import {closeModal} from '@/redux/slices/layoutSlice';
import {RootState} from '@/redux/store';
import ScriptWriteModal from './modal-content/ScriptWriteModal';
import RenderModal from './modal-content/RenderModal';

export default function ModalWrapper() {
	const dispatch = useDispatch();
	const {isModalOpen, modalType} = useSelector((state: RootState) => state.layout);

	const handleCancel = () => {
		dispatch(closeModal());
	};

	const modalComponents: Record<string, React.ComponentType> = {
		'script-write': ScriptWriteModal,
		render: RenderModal,
	};

	const ModalContent =
		modalType && modalComponents[modalType] ? (
			React.createElement(modalComponents[modalType], {key: modalType})
		) : (
			<Modal centered open={isModalOpen} onCancel={handleCancel} footer={null}>
				<Empty description="No Modal data available" />
			</Modal>
		);

	return isModalOpen ? ModalContent : null;
}
