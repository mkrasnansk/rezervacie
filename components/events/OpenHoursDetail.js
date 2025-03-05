"use client";
import React from "react";
import { Badge } from "../badge";
import dayjs from "dayjs";

export const OpenHoursDetail = ({ hours, available }) => {
  if (!hours) return;
  const days = [
    {
      day: "Monday",
      is_open: hours.monday_is_open,
      start_time: hours.monday_open_time,
      end_time: hours.monday_close_time,
    },
    {
      day: "Tuesday",
      is_open: hours.tuesday_is_open,
      start_time: hours.tuesday_open_time,
      end_time: hours.tuesday_close_time,
    },
    {
      day: "Wednesday",
      is_open: hours.wednesday_is_open,
      start_time: hours.wednesday_open_time,
      end_time: hours.wednesday_close_time,
    },
    {
      day: "Thursday",
      is_open: hours.thursday_is_open,
      start_time: hours.thursday_open_time,
      end_time: hours.thursday_close_time,
    },
    {
      day: "Friday",
      is_open: hours.friday_is_open,
      start_time: hours.friday_open_time,
      end_time: hours.friday_close_time,
    },
    {
      day: "Saturday",
      is_open: hours.saturday_is_open,
      start_time: hours.saturday_open_time,
      end_time: hours.saturday_close_time,
    },
    {
      day: "Sunday",
      is_open: hours.sunday_is_open,
      start_time: hours.sunday_open_time,
      end_time: hours.sunday_close_time,
    },
  ];

  return (
    <div>
      {days.map((hour, index) => (
        <div key={index} className="flex gap-1">
          <div className="w-28">
            <Badge className="md:text-base/6" color={"secondary"}>
              {hour.day}
            </Badge>
          </div>
          {!!hour.start_time && available ? (
            <div className="flex gap-1">
              <Badge className="md:text-base/6" color={"lime"}>
                {dayjs(`2001-01-01T${hour.start_time}`).format("HH:mm")}
              </Badge>
              <Badge className="md:text-base/6" color={"lime"}>
                {dayjs(`2001-01-01T${hour.end_time}`).format("HH:mm")}
              </Badge>
            </div>
          ) : (
            <Badge className="md:text-base/6" color={"secondary"}>
              Closed
            </Badge>
          )}
        </div>
      ))}
    </div>
  );
};
