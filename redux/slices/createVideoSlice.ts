import {createSlice, PayloadAction} from '@reduxjs/toolkit';

interface VideoState {
	script: string;
	styleId: string;
	aspectRatio: string;
	musicId: string;
	voiceId: string;
	audioUrl: string;
	images: [];
	words: [];
	loading: boolean;
}

const initialState: VideoState = {
	script: '',
	styleId: '',
	aspectRatio: '',
	musicId: '',
	voiceId: '',
	images: [],
	audioUrl: "",
	words: [],
	loading: false,
};

const createVideoSlice = createSlice({
	name: 'createVideo',
	initialState,
	reducers: {
		setScript(state, action: PayloadAction<string>) {
			state.script = action.payload;
		},
		setStyleId(state, action: PayloadAction<string>) {
			state.styleId = action.payload;
		},
		setAspectRatio(state, action: PayloadAction<string>) {
			state.aspectRatio = action.payload;
		},
		setMusicId(state, action: PayloadAction<string>) {
			state.musicId = action.payload;
		},
		setVoiceId(state, action: PayloadAction<string>) {
			state.voiceId = action.payload;
		},
		setAudioUrl(state, action: PayloadAction<string>) {
			state.audioUrl = action.payload;
		},
		setImages(state, action: PayloadAction<[]>) {
			state.images = action.payload;
		},
		setWords(state, action: PayloadAction<[]>) {
			state.words = action.payload;
		},
		setLoading(state, action: PayloadAction<boolean>) {
			state.loading = action.payload;
		},
		resetState() {
			return initialState;
		},
	},
});

export const {setScript, setStyleId, setAspectRatio, setMusicId, setVoiceId, setAudioUrl, setWords, setImages, setLoading, resetState} =
	createVideoSlice.actions;

export default createVideoSlice.reducer;
