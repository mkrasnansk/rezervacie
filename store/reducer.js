import { combineReducers } from "@reduxjs/toolkit";

import subjectsSearchReducer from "./features/search/subjectsSearchSlice";
import eventsSearchReducer from "./features/search/eventsSearchSlice";
import subjectsStateReducer from "./features/subject/subjectsStateSlice";
import calendarReducer from "./features/calendar/calendarSlice";

const rootReducer = combineReducers({
  subjectsSearch: subjectsSearchReducer,
  eventsSearch: eventsSearchReducer,
  subjectsState: subjectsStateReducer,
  calendar: calendarReducer,
});

export default rootReducer;
