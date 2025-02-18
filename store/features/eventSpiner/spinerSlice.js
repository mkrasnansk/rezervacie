import { createSlice } from "@reduxjs/toolkit";

const initialState = {
	visible: false,
};

export const eventSpiner = createSlice({
	name: "spiner",
	initialState,
	reducers: {
		toggleVisibleEventSpiner: (state, action) => {
			state.visible = action.payload;
		},
	},
});

export const { toggleVisibleEventSpiner } = eventSpiner.actions;

export default eventSpiner.reducer;
