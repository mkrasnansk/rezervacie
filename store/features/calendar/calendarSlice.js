import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  choices: {
    date: null,
    time: null,
  },
};

export const calendarSlice = createSlice({
  name: "calendar",
  initialState,
  reducers: {
    handleSetCalendarDate: (state, action) => {
      state.choices.date = action.payload;
    },
    handleSetCalendarTime: (state, action) => {
      state.choices.time = action.payload;
    },
    handleResetCalendar: (state) => {
      state = initialState;
    },
  },
});

export const {
  handleSetCalendarDate,
  handleSetCalendarTime,
  handleResetCalendar,
} = calendarSlice.actions;

export default calendarSlice.reducer;
