"use client";
import React from "react";
import { Divider } from "../divider";

export const NoEvents = () => {
  return (
    <div className="pt-4">
      <Divider soft />
      <div className="text-xl/6 text-center text-secondary-400 py-2">
        No events found
      </div>
      <Divider soft />
    </div>
  );
};
