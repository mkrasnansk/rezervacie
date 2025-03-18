"use client";
import React from "react";
import { Button } from "../button";
import { Badge } from "../badge";
import { useDispatch, useSelector } from "react-redux";
import { handleSetService } from "@/store/features/calendar/calendarSlice";
import dayjs from "dayjs";
import isBetween from "dayjs/plugin/isBetween";

dayjs.extend(isBetween);

export const ServicesButtonList = ({ services, timeSlots, selectedDate }) => {
  const dispatch = useDispatch();
  const reservations = useSelector((state) => state.calendar.reservations);

  const handleService = (service) => {
    dispatch(handleSetService(service));
  };

  if (!services.length) return null;

  const getAvailableSlots = (service) => {
    if (!selectedDate) return 0;

    const duration = service.duration;
    const availableSlots = timeSlots.filter((time) => {
      const datetime = dayjs(`${selectedDate.format("YYYY-MM-DD")} ${time}`).format("YYYY-MM-DD HH:mm");
      const end = dayjs(datetime).add(duration, "minute");

      // Check if the slot overlaps with any existing reservation
      const isOverlapping = reservations.some((reservation) => {
        const resStart = dayjs(reservation.datetime);
        const resEnd = resStart.add(reservation.duration, "minute");
        return (
          (dayjs(datetime).isSame(resStart) || dayjs(datetime).isBetween(resStart, resEnd, null, "[)")) ||
          (end.isSame(resEnd) || end.isBetween(resStart, resEnd, null, "(]")) ||
          (dayjs(datetime).isBefore(resStart) && end.isAfter(resEnd))
        );
      });

      return !isOverlapping;
    });

    return availableSlots.length;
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
              handleService({ name: service.name, duration: service.duration })
            }
          >
            <div className="max-w-[100px] ">{service.name}</div>
            <Badge color="secondary">
              <div className="text-brand-500">
                {getAvailableSlots(service)}
              </div>
            </Badge>
          </Button>
        </div>
      ))}
    </div>
  );
};