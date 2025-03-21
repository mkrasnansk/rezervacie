"use client";
import React from "react";
import { Button } from "../button";
import { Badge } from "../badge";
import { useDispatch, useSelector } from "react-redux";
import { handleSetService } from "@/store/features/calendar/calendarSlice";
import { cn } from "@/utils/utils";

export const ServicesButtonList = ({ services }) => {
  const dispatch = useDispatch();
  const service = useSelector((state) => state.calendar.choices.service);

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
      {services.map((s, index) => (
        <div key={s.name + index} className="flex items-center justify-between">
          <Button
            type="button"
            className={cn(
              "flex gap-4 min-w-[150px] bg-transparent border border-secondary-900 text-secondary-300 text-xs/6 justify-between",
              s.name === service.name && "bg-secondary-900 border border-brand-400"
            )}
            onClick={() =>
              handlService({
                id: s.id,
                eventId: s.eventId,
                name: s.name,
                duration: s.duration,
              })
            }
          >
            <div className="max-w-[100px] ">{s.name}</div>
            <Badge color="secondary">
              <div className="text-brand-500 text-xxs">
                {formatDuration(s.duration)}
              </div>
            </Badge>
          </Button>
        </div>
      ))}
    </div>
  );
};
