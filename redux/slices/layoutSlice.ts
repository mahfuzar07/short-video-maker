import {createSlice} from '@reduxjs/toolkit';
import type {PayloadAction} from '@reduxjs/toolkit';

interface LayoutState {
	isModalOpen: boolean;
	modalType: string | null;
	isDrawerOpen: boolean;
	drawerType: string | null;
	isSidebarOpen: boolean;
}

const initialState: LayoutState = {
	isModalOpen: false,
	modalType: null,
	isDrawerOpen: false,
	drawerType: null,
	isSidebarOpen: true,
};

export const layoutSlice = createSlice({
	name: 'layout',
	initialState,
	reducers: {
		openModal: (state, action: PayloadAction<string>) => {
			state.isModalOpen = true;
			state.modalType = action.payload;
		},
		closeModal: (state) => {
			state.isModalOpen = false;
			state.modalType = null;
		},
		openDrawer: (state, action: PayloadAction<string>) => {
			state.isDrawerOpen = true;
			state.drawerType = action.payload;
		},
		closeDrawer: (state) => {
			state.isDrawerOpen = false;
			state.drawerType = null;
		},
		toggleSidebar: (state) => {
			state.isSidebarOpen = !state.isSidebarOpen;
		},
		closeSidebar: (state) => {
			state.isSidebarOpen = false;
		},
	},
});

export const {openModal, closeModal, openDrawer, closeDrawer, toggleSidebar, closeSidebar} =
	layoutSlice.actions;

export default layoutSlice.reducer;
