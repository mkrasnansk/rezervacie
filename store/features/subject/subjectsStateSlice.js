import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  activeEditId: null,
};

export const subjectsStateSlice = createSlice({
  name: "subjectsState",
  initialState,
  reducers: {
    handleSetActiveEditId: (state, action) => {
      state.activeEditId = action.payload;
    },
  },
});

export const { handleSetActiveEditId } = subjectsStateSlice.actions;

export default subjectsStateSlice.reducer;
