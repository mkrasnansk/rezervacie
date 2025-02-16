"use client";
import { getEvents } from "@/data";
import React, { useEffect, useState } from "react";
import { Divider } from "../divider";
import { NextLink } from "../NextLink";
import { Badge } from "../badge";
import {
  Dropdown,
  DropdownButton,
  DropdownItem,
  DropdownMenu,
} from "../dropdown";
import { EllipsisVerticalIcon } from "@heroicons/react/16/solid";

export const ListSubjects = () => {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    getEvents().then((data) => {
      setEvents(data);
    });
  }, []);

  if (!events.length) return;

  console.log(events);

  return (
    <div>
      <ul className="mt-10">
        {events.map((event, index) => (
          <li key={event.id}>
            <Divider soft={index > 0} />
            <div className="flex items-center justify-between">
              <div key={event.id} className="flex gap-6 py-6">
                <div className="w-32 shrink-0">
                  <NextLink href={event.url} aria-hidden="true">
                    <img
                      className="aspect-3/2 rounded-lg shadow-sm"
                      src={event.imgUrl}
                      alt=""
                    />
                  </NextLink>
                </div>
                <div className="space-y-1.5">
                  <div className="text-base/6 font-semibold">
                    <NextLink href={event.url}>{event.name}</NextLink>
                  </div>
                  <div className="text-xs/6 text-zinc-500">
                    {event.date} at {event.time}{" "}
                    <span aria-hidden="true">·</span> {event.location}
                  </div>
                  <div className="text-xs/6 text-zinc-600">
                    {event.ticketsSold}/{event.ticketsAvailable} tickets sold
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Badge
                  className="max-sm:hidden"
                  color={event.status === "On Sale" ? "lime" : "zinc"}
                >
                  {event.status}
                </Badge>
                <Dropdown>
                  <DropdownButton
                    plain
                    aria-label="More options"
                  >
                    <EllipsisVerticalIcon className="size-5" />
                  </DropdownButton>
                  <DropdownMenu anchor="bottom end">
                    <DropdownItem href={event.url}>View</DropdownItem>
                    <DropdownItem>Edit</DropdownItem>
                    <DropdownItem>Delete</DropdownItem>
                  </DropdownMenu>
                </Dropdown>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};
