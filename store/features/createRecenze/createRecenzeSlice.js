import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  addingField: "",
  searchDataReviews: [],
  searching: false,
};

export const createRecenzeSlice = createSlice({
  name: "createRecenze",
  initialState,
  reducers: {
    handleSetAddingField: (state, action) => {
      state.addingField = action.payload;
    },
    handleSetSearching: (state, action) => {
      state.searching = action.payload;
    },
    handleSetDataReviews: (state, action) => {
      state.searchDataReviews = [...action.payload];
      state.searching = false;
    },
  },
});

export const {
  handleSetAddingField,
  handleSetDataReviews,
  handleSetSearching,
} = createRecenzeSlice.actions;

export default createRecenzeSlice.reducer;
