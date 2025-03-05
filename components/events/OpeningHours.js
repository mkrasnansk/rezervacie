"use client";
import React, { useState } from "react";
import { Subheading } from "../heading";
import { Text } from "../text";
import { Input } from "../input";
import { XMarkIcon } from "@heroicons/react/16/solid";
import { ArrowDownOnSquareIcon } from "@heroicons/react/24/outline";

const dummyData = [
  { open: "08:00", close: "16:00" },
  { open: "08:00", close: "16:00" },
  { open: "08:00", close: "16:00" },
  { open: "08:00", close: "16:00" },
  { open: "08:00", close: "16:00" },
  { open: "08:00", close: "16:00" },
  { open: "08:00", close: "16:00" },
];

export const OpeningHours = ({ data = dummyData }) => {
  const [weekData, setWeekData] = useState(data);

  const daysOfWeekNames = [1, 2, 3, 4, 5, 6, 7];
  const daysOfWeek = [
    "Pondelok",
    "Utorok",
    "Streda",
    "Štvrtok",
    "Piatok",
    "Sobota",
    "Nedeľa",
  ];

  const handleTimeChange = (index, type, value) => {
    const updatedWeekData = weekData.map((day, idx) => {
      if (idx === index) {
        return { ...day, [type]: value };
      }
      return day;
    });
    setWeekData(updatedWeekData);
  };

  const handleClearTime = (index, type) => {
    const updatedWeekData = weekData.map((day, idx) => {
      if (idx === index) {
        return { ...day, open: "", close: "" };
      }
      return day;
    });
    setWeekData(updatedWeekData);
  };
  const handleAllTIme = (open, close) => {
    const updatedWeekData = weekData.map((day, idx) => {
      return { open, close };
    });
    setWeekData(updatedWeekData);
  };

  return (
    <section>
      <Subheading>Weekly Opening Hours</Subheading>
      <Text>
        Enter open/close times for each day you operate. Leave blank for days
        off.
      </Text>
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 ">
        {weekData.map((day, index) => (
          <div key={index} className="flex items-center gap-2">
            <label className="w-20">
              <Text>{daysOfWeek[index]}:</Text>
            </label>
            <div className="flex items-center gap-2">
              <Input
                type="time"
                name={`${daysOfWeekNames[index]}_open`}
                value={day.open}
                onChange={(e) =>
                  handleTimeChange(index, "open", e.target.value)
                }
              />
            </div>

            <span>-</span>
            <div className="flex items-center gap-2">
              <Input
                type="time"
                name={`${daysOfWeekNames[index]}_close`}
                value={day.close}
                onChange={(e) =>
                  handleTimeChange(index, "close", e.target.value)
                }
              />
              <XMarkIcon
                className="size-5 text-red-500"
                onClick={() => handleClearTime(index, "close")}
              />
              {index === 0 && (
                <ArrowDownOnSquareIcon
                  className="size-5 text-lime-500"
                  onClick={() => handleAllTIme(day.open, day.close)}
                />
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
