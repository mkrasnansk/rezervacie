import { createSlice } from "@reduxjs/toolkit";

const initialState = {
	visible: false,
	cb: () => {},
};

export const overlaySlice = createSlice({
	name: "overlay",
	initialState,
	reducers: {
		toggleVisible: (state, action) => {
			state.visible = action.payload;
			if (!action.payload) {
				state.cb = initialState.cb;
			}
		},
		handleSetCallbackOverlay: (state, action) => {
			state.cb = action.payload;
		},
		clearCallbackOverlay: (state) => {
			state.cb = () => {};
		},
	},
});

export const { toggleVisible, handleSetCallbackOverlay, clearCallbackOverlay } = overlaySlice.actions;

export default overlaySlice.reducer;
