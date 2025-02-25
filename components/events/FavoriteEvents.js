"use client";
import React from "react";
import { Divider } from "../divider";
import { NextLink } from "../NextLink";
import { Badge } from "../badge";
import {
  Dropdown,
  DropdownButton,
  DropdownItem,
  DropdownMenu,
} from "../dropdown";
import { EllipsisVerticalIcon } from "@heroicons/react/24/outline";
import dayjs from "dayjs";

export const FavoriteEvents = ({ events, mutate }) => {

  const handleUnsuscribe = (id) => {
    fetch("/api/user/delete/favoriteEvent", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(id),
    }).then((res) => {
      if (res.status === 200) {
        mutate();
      }
    });
  };

  return (
    <div>
      <ul className="mt-10">
        {events.map((event, index) => (
          <li key={event.event_id}>
            <div className="flex items-center justify-between">
              <div className="flex gap-6 py-6">
                <div className="space-y-1.5">
                  <div className="text-base/6 font-semibold text-secondary-50">
                    <NextLink href={`events/${event.subject_id}`}>
                      {event.event_title}
                    </NextLink>
                  </div>
                  <div className="text-xs/6 text-secondary-500">
                    {event.event_description}
                  </div>
                  <div className="flex gap-1">
                    <Badge
                      color={
                        dayjs(event.start_datetime).isBefore(dayjs(), "day")
                          ? "secondary"
                          : !!event.is_available
                          ? "lime"
                          : "secondary"
                      }
                    >
                      {dayjs(event.start_datetime).format("DD. MM. YYYY")}
                    </Badge>
                    <Badge
                      color={
                        dayjs(event.start_datetime).isBefore(dayjs(), "day")
                          ? "secondary"
                          : !!event.is_available
                          ? "lime"
                          : "secondary"
                      }
                    >
                      {dayjs(event.start_datetime).format("HH:mm")}
                    </Badge>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Badge color="lime">{event.performer}</Badge>
                <Badge color="lime">{event.capacity}</Badge>
                <Badge
                  color={
                    dayjs(event.start_datetime).isBefore(dayjs(), "day")
                      ? "secondary"
                      : !!event.is_available
                      ? "lime"
                      : "red"
                  }
                >
                  {dayjs(event.start_datetime).isBefore(dayjs(), "day")
                    ? "Closed"
                    : !!event.is_available
                    ? "Open"
                    : "Closed"}
                </Badge>
                <Dropdown>
                  <DropdownButton
                    plain
                    aria-label="More options"
                    className="bg-transparent text-secondary-50"
                  >
                    <EllipsisVerticalIcon className="size-5" />
                  </DropdownButton>
                  <DropdownMenu anchor="bottom end">
                    <DropdownItem
                      href={`event/${event.subject_id}/detail/${event.event_id}`}
                    >
                      View
                    </DropdownItem>
                    <DropdownItem
                      onClick={() => handleUnsuscribe(event.event_id)}
                    >
                      Unsuscribe
                    </DropdownItem>
                  </DropdownMenu>
                </Dropdown>
              </div>
            </div>
            <Divider soft={index > 0} />
          </li>
        ))}
      </ul>
    </div>
  );
};
