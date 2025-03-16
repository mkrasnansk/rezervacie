"use client";
import React from "react";
import { Button } from "../button";
import { Badge } from "../badge";
import { useDispatch } from "react-redux";
import { handleSetService } from "@/store/features/calendar/calendarSlice";

export const ServicesButtonList = ({ services }) => {
  const dispatch = useDispatch();
  const handlService = (service) => {
    dispatch(handleSetService(service));
  };

  if (!services.length) return;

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
              handlService({ name: service.name, duration: service.duration })
            }
          >
            <div className="max-w-[100px] ">{service.name}</div>
            <Badge color="secondary">
              <div className="text-brand-500">{service.duration}</div>
            </Badge>
          </Button>
        </div>
      ))}
    </div>
  );
};
