"use client";
import React, { useEffect, useState } from "react";
import { SidebarItem } from "../sidebar";
import { getEvents } from "@/data";

export const EventsItemsLayout = () => {
  const [events, setEvents] = useState();

  useEffect(() => {
    getEvents().then(setEvents);
  }, []);

  if (!events) {
    return;
  }

  return (
    <div>
      {events.map((event) => (
        <SidebarItem key={event.id} href={event.url}>
          {event.name}
        </SidebarItem>
      ))}
    </div>
  );
};
