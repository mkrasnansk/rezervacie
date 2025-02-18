import { combineReducers } from "@reduxjs/toolkit";

import subjectsSearchReducer from "./features/search/subjectsSearchSlice";

const rootReducer = combineReducers({
  subjectsSearch: subjectsSearchReducer,
});

export default rootReducer;
