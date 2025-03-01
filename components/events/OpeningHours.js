"use client";
import React from "react";
import { Subheading } from "../heading";
import { Text } from "../text";
import { Input } from "../input";

export const OpeningHours = () => {
  return (
    <section>
      <Subheading>Weekly Opening Hours</Subheading>
      <Text>
        Enter open/close times for each day you operate. Leave blank for days
        off.
      </Text>
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Pondelok */}
        <div className="flex items-center gap-2">
          <label className="w-20">Monday:</label>
          <Input type="time" name="monday_open" />
          <span>-</span>
          <Input type="time" name="monday_close" />
        </div>
        {/* Utorok */}
        <div className="flex items-center gap-2">
          <label className="w-20">Tuesday:</label>
          <Input type="time" name="tuesday_open" />
          <span>-</span>
          <Input type="time" name="tuesday_close" />
        </div>
        {/* Streda */}
        <div className="flex items-center gap-2">
          <label className="w-20">Wednesday:</label>
          <Input type="time" name="wednesday_open" />
          <span>-</span>
          <Input type="time" name="wednesday_close" />
        </div>
        {/* Štvrtok */}
        <div className="flex items-center gap-2">
          <label className="w-20">Thursday:</label>
          <Input type="time" name="thursday_open" />
          <span>-</span>
          <Input type="time" name="thursday_close" />
        </div>
        {/* Piatok */}
        <div className="flex items-center gap-2">
          <label className="w-20">Friday:</label>
          <Input type="time" name="friday_open" />
          <span>-</span>
          <Input type="time" name="friday_close" />
        </div>
        {/* Sobota */}
        <div className="flex items-center gap-2">
          <label className="w-20">Saturday:</label>
          <Input type="time" name="saturday_open" />
          <span>-</span>
          <Input type="time" name="saturday_close" />
        </div>
        {/* Nedeľa */}
        <div className="flex items-center gap-2">
          <label className="w-20">Sunday:</label>
          <Input type="time" name="sunday_open" />
          <span>-</span>
          <Input type="time" name="sunday_close" />
        </div>
      </div>
    </section>
  );
};
