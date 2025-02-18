import { createSlice } from "@reduxjs/toolkit";

const initialState = {
	blockedEmails: [],
};

export const noreplySlice = createSlice({
	name: "noreply",
	initialState,
	reducers: {
		addBlockedEmail: (state, action) => {
			state.blockedEmails = [...state.blockedEmails, action.payload];
		},
	},
});

export const { addBlockedEmail } = noreplySlice.actions;

export default noreplySlice.reducer;
