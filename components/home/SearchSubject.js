import React from "react";
import { Select } from "../select";

export const SearchSubject = () => {
  return (
    <div>
      <Select>
        <option value="last_week">Last week</option>
        <option value="last_two">Last two weeks</option>
      </Select>
    </div>
  );
};
