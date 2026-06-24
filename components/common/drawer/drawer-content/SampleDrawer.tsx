'use client';
import React, {useState} from 'react';
import {Button, Drawer, Modal} from 'antd';
import {useDispatch, useSelector} from 'react-redux';
import {closeDrawer, openModal} from '@/redux/slices/layoutSlice';
import {PlusOutlined} from '@ant-design/icons';
import {RootState} from '@/redux/store';
import {FaSearch} from 'react-icons/fa';

export default function SampleDrawer() {
	const dispatch = useDispatch();
	const {isDrawerOpen, drawerType} = useSelector((state: RootState) => state.layout);

	const handleCancel = () => {
		dispatch(closeDrawer());
	};

	return (
		<Drawer
			title="Enter Title"
			open={isDrawerOpen && drawerType === 'sample'}
			onClose={handleCancel}
		>
			<div className="p-10">Content</div>
		</Drawer>
	);
}
