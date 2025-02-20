import { combineReducers } from "@reduxjs/toolkit";

import subjectsSearchReducer from "./features/search/subjectsSearchSlice";
import subjectsStateReducer from "./features/subject/subjectsStateSlice";

const rootReducer = combineReducers({
  subjectsSearch: subjectsSearchReducer,
  subjectsState: subjectsStateReducer,
});

export default rootReducer;
