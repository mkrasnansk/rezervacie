import { combineReducers } from "@reduxjs/toolkit";

import subjectsSearchReducer from "./features/search/subjectsSearchSlice";
import eventsSearchReducer from "./features/search/eventsSearchSlice";
import subjectsStateReducer from "./features/subject/subjectsStateSlice";

const rootReducer = combineReducers({
  subjectsSearch: subjectsSearchReducer,
  eventsSearch: eventsSearchReducer,
  subjectsState: subjectsStateReducer,
});

export default rootReducer;
