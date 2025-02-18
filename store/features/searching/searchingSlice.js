import { createSlice } from "@reduxjs/toolkit";

const initialState = {
	searchingValue: "",
	memoSearchingValue: "",
	isSearching: false,
	searchingSectionTitles: {
		tag: "last.tag",
		title: "last.title",
	},
};

export const searchingSlice = createSlice({
	name: "searching",
	initialState,
	reducers: {
		handleChangeSearchingValue: (state, action) => {
			state.searchingValue = action.payload;
		},
		handleSetMemoSearchingValue: (state, action) => {
			state.memoSearchingValue = action.payload;
		},
		handleSetIsSearching: (state, action) => {
			state.isSearching = action.payload;
		},
		handleSetSearchSectionTitles: (state, action) => {
			if (action.payload === "search") {
				state.searchingSectionTitles = {
					tag: "last.searchTag",
					title: "last.searchTitle",
				};
			} else {
				state.searchingSectionTitles = {
					tag: "last.tag",
					title: "last.title",
				};
			}
		},
	},
});

export const {
	handleChangeSearchingValue,
	handleSetIsSearching,
	handleSetSearchSectionTitles,
	handleSetMemoSearchingValue,
} = searchingSlice.actions;

export default searchingSlice.reducer;
