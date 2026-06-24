import {configureStore} from '@reduxjs/toolkit';
import layoutReducer from './slices/layoutSlice';
import createVideoSlice from './slices/createVideoSlice';

export const makeStore = () =>
	configureStore({
		reducer: {
			layout: layoutReducer,
			createVideo: createVideoSlice,
		},
	});

export type RootState = ReturnType<ReturnType<typeof makeStore>['getState']>;
export type AppDispatch = ReturnType<typeof makeStore>['dispatch'];
