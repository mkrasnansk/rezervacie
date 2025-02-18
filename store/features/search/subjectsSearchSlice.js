import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  list: [],
};

export const subjectsSearchSlice = createSlice({
  name: "subjectsSearch",
  initialState,
  reducers: {
    handleSetSearchSubjects: (state, action) => {
      state.list = action.payload;
    },
  },
});

export const { handleSetSearchSubjects } = subjectsSearchSlice.actions;

export default subjectsSearchSlice.reducer;
