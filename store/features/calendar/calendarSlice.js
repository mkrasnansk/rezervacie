import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  choices: {
    date: null,
    time: null,
    service: { name: null, duration: null },
  },
  reservations: [],
};

export const calendarSlice = createSlice({
  name: "calendar",
  initialState,
  reducers: {
    handleAddReservation: (state, action) => {
      if (!state.choices.date || !state.choices.time) {
        return;
      }
      if (
        !!state.reservations.find((e) => e.datetime === action.payload.datetime)
      ) {
      } else {
        state.reservations = [...state.reservations, action.payload];
      }
    },
    handleSetCalendarDate: (state, action) => {
      state.choices.date = action.payload;
    },
    handleSetService: (state, action) => {
      state.choices.service = action.payload;
      state.choices.time = null;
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
  handleAddReservation,
  handleSetService,
} = calendarSlice.actions;

export default calendarSlice.reducer;
