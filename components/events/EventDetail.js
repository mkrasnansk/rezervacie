"use client";
import React from "react";
import { Heading } from "../heading";
import { Badge } from "../badge";
import { Button } from "../button";
import dayjs from "dayjs";
import { Divider } from "../divider";
import { NextLink } from "../NextLink";

export const EventDetail = ({ event }) => {
  console.log(event);

  return (
    <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
      <div className="flex flex-wrap items-center gap-6">
        <div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Heading>
              {event.title} #{event.event_id}
            </Heading>
            <Badge color={event.is_available ? "lime" : "red"}>
              {event.is_available ? "Open" : "Closed"}
            </Badge>
            <Badge color="green">{event.performer}</Badge>
          </div>
          <div className="mt-2 text-sm/6 text-secondary-200">
            {dayjs(event.start_datetime).format("DD. MM. YYYY HH:MM")}
          </div>
          <div className="mt-2 text-sm/6 text-secondary-200">
            {event.description}
          </div>
        </div>
      </div>
      <Divider />
    </div>
  );
};
