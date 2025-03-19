"use client";
import React from "react";
import { Button } from "../button";
import { Badge } from "../badge";
import { useDispatch, useSelector } from "react-redux";
import { handleSetService } from "@/store/features/calendar/calendarSlice";

export const ServicesButtonList = ({ services }) => {
  const dispatch = useDispatch();

  const handlService = (service) => {
    dispatch(handleSetService(service));
  };

  if (!services.length) return;

  const formatDuration = (duration) => {
    if (duration >= 60) {
      const hours = Math.floor(duration / 60);
      const minutes = duration % 60;
      return `${hours}:${minutes} hod`;
    }
    return `${duration} min.`;
  };

  return (
    <div className="flex flex-col gap-4">
      {services.map((service, index) => (
        <div
          key={service.name + index}
          className="flex items-center justify-between"
        >
          <Button
            type="button"
            className="flex gap-4 min-w-[150px] bg-transparent border border-secondary-900 text-secondary-300 text-xs/6 justify-between"
            onClick={() =>
              handlService({
                id: service.id,
                eventId: service.eventId,
                name: service.name,
                duration: service.duration,
              })
            }
          >
            <div className="max-w-[100px] ">{service.name}</div>
            <Badge color="secondary">
              <div className="text-brand-500 text-xxs">
                {formatDuration(service.duration)}
              </div>
            </Badge>
          </Button>
        </div>
      ))}
    </div>
  );
};
