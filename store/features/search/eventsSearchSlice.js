import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  list: [],
};

export const eventsSearchSlice = createSlice({
  name: "eventsSearch",
  initialState,
  reducers: {
    handleSetSearchEvents: (state, action) => {
      state.list = action.payload;
    },
  },
});

export const { handleSetSearchEvents } = eventsSearchSlice.actions;

export default eventsSearchSlice.reducer;
