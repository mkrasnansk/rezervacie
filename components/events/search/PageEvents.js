"use client";
import React from "react";
import { SearchBarEvents } from "./SearchBarEvents";
import { ListEvents } from "./ListEvents";

export const PageEvents = () => {
  return (
    <div>
      <SearchBarEvents />
      <ListEvents />
    </div>
  );
};
