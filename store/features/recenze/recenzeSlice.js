import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  list: [],
  searchField: "",
};

export const recenzeSlice = createSlice({
  name: "recenze",
  initialState,
  reducers: {
    handleAddRecenze: (state, action) => {
      state.list = action.payload;
    },
    handleSetSearchField: (state, action) => {
      state.searchField = action.payload;
    },
  },
});

export const { handleAddRecenze, handleSetSearchField } = recenzeSlice.actions;

export default recenzeSlice.reducer;
