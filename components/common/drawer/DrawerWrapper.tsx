'use client';
import React from 'react';
import {Empty, Drawer} from 'antd';
import {useSelector, useDispatch} from 'react-redux';
import {closeDrawer} from '@/redux/slices/layoutSlice';
import {RootState} from '@/redux/store';
import SampleDrawer from './drawer-content/SampleDrawer';
import VoiceSelectDrawer from './drawer-content/VoiceSelectDrawer';
import MusicSelectDrawer from './drawer-content/MusicSelectDrawer';

export default function DrawerWrapper() {
	const dispatch = useDispatch();
	const {isDrawerOpen, drawerType} = useSelector((state: RootState) => state.layout);

	const handleCancel = () => {
		dispatch(closeDrawer());
	};

	const drawerComponents: Record<string, React.ComponentType> = {
		sample: SampleDrawer,
		'voice-select': VoiceSelectDrawer,
		'music-select': MusicSelectDrawer,
	};

	const DrawerContent =
		drawerType && drawerComponents[drawerType] ? (
			React.createElement(drawerComponents[drawerType], {key: drawerType})
		) : (
			<Drawer open={isDrawerOpen} onClose={handleCancel}>
				<Empty description="No Modal data available" />
			</Drawer>
		);

	return isDrawerOpen ? DrawerContent : null;
}
