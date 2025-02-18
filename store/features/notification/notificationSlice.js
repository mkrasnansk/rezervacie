import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  open: false,
  template: null,
};

export const notificationSlice = createSlice({
  name: "notificationState",
  initialState,
  reducers: {
    handleOpenNotification: (state, action) => {
      state.open = action.payload;

      if (!action.payload) {
        state.template = null;
      }
    },
    handleTemplateNotification: (state, action) => {
      state.template = action.payload;
    },
  },
});

export const { handleOpenNotification, handleTemplateNotification } =
  notificationSlice.actions;

export default notificationSlice.reducer;
