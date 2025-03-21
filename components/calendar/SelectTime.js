"use client";
import { getReservationsEventByDay } from "@/actions/db/get/reservationsEventByDay";
import { handleSetCalendarTime } from "@/store/features/calendar/calendarSlice";
import { fetcher } from "@/utils/utils";
import dayjs from "dayjs";
import isBetween from "dayjs/plugin/isBetween";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import useSWR from "swr";

dayjs.extend(isBetween);

// Kontrola, či je konkrétny slot rezervovaný alebo sa prekrýva s iným
export const isSlotReserved = (datetime, duration, reservations) => {
  if (reservations.length) {
    const start = dayjs(datetime);
    const end = start.add(duration, "minute");

    for (const reservation of reservations) {
      const resStart = dayjs(reservation.reservation_datetime);
      const resEnd = resStart.add(reservation.service_duration, "minute");

      if (
        start.isSame(resStart) ||
        start.isBetween(resStart, resEnd, null, "[)") ||
        end.isSame(resEnd) ||
        end.isBetween(resStart, resEnd, null, "(]")
      ) {
        return true;
      }

      // Check if the new reservation completely overlaps an existing one
      if (start.isBefore(resStart) && end.isAfter(resEnd)) {
        return true;
      }
    }
  }
  return false;
};

export const SelectTime = ({
  timeSlots,
  selectedDate,
  available,
  services,
  hours,
}) => {
  const dispatch = useDispatch();
  const {
    data: reservations,
    error,
    isLoading,
    mutate,
    isValidating,
  } = useSWR(
    `/api/event/reservations?event=${
      services[0].eventId
    }&date=${selectedDate?.format("YYYY-MM-DD")}`, //getReservationsEventByDay({ event: "", date: selectedDate })
    fetcher
  );
  const service = useSelector((state) => state.calendar.choices.service);

  // Rezervácia slotu
  const handleReserveSlot = (time) => {
    if (!selectedDate) return;
    const dateString = selectedDate.format("YYYY-MM-DD");
    const datetime = dayjs(`${dateString} ${time}`).format("YYYY-MM-DD HH:mm");
    const duration = service.duration || hours.time_interval_minutes;

    // Overíme, či už nie je rezervovaný alebo sa neprekrýva s iným
    if (isSlotReserved(datetime, duration, reservations)) {
      return;
    }

    // Uložíme do state
    dispatch(handleSetCalendarTime(time));
  };

  if (isLoading || isValidating) {
    return (
      <div className="w-full md:w-1/2">
        <div className="flex gap-1 items-center">
          <div className="mb-2 text-lg font-semibold">Vybraný dátum:</div>
          <div className="mb-2 h-6 w-[90px] bg-secondary-900 animate-pulse"></div>
        </div>
        <div className="max-w-sm">
          <label className="block mb-1 font-semibold">Vyberte čas:</label>
          <div className="mb-2 h-9 w-full rounded bg-secondary-900 animate-pulse"></div>
        </div>
        <div className="mt-4">
          <h2 className="font-semibold">Všetky rezervácie:</h2>
          <div className="flex flex-col gap-2">
            <div className="h-6 w-[250px] bg-secondary-900 animate-pulse"></div>
            <div className="h-6 w-[250px] bg-secondary-900 animate-pulse"></div>
            <div className="h-6 w-[250px] bg-secondary-900 animate-pulse"></div>
            <div className="h-6 w-[250px] bg-secondary-900 animate-pulse"></div>
            <div className="h-6 w-[250px] bg-secondary-900 animate-pulse"></div>
          </div>
        </div>
      </div>
    );
  }
  if (error) return <div>Failed to load</div>;
  return (
    <div className="w-full md:w-1/2">
      <div className="mb-2 text-lg font-semibold">
        {selectedDate
          ? `Vybraný dátum: ${selectedDate.format("DD.MM.YYYY")}`
          : "Žiadny dátum nie je vybraný"}
      </div>

      <div className="max-w-sm">
        <label className="block mb-1 font-semibold">Vyberte čas:</label>
        <select
          className="border border-secondary-800 p-2 rounded w-full bg-secondary-900 "
          onChange={(e) => handleReserveSlot(e.target.value)}
          disabled={
            !!services.length
              ? !service.duration && !!selectedDate && !!available
              : !selectedDate || !available
          }
        >
          <option value="">-- Zvoľte čas --</option>
          {timeSlots.map((time) => {
            const dateString = selectedDate
              ? selectedDate.format("YYYY-MM-DD")
              : null;
            const datetime = dayjs(`${dateString} ${time}`).format(
              "YYYY-MM-DD HH:mm"
            );
            const duration = service.duration || hours.time_interval_minutes;
            const isReserved =
              dateString && isSlotReserved(datetime, duration, reservations);
            return (
              <option key={time} value={time} disabled={isReserved}>
                {time}
                {isReserved ? " (obsadené)" : ""}
              </option>
            );
          })}
        </select>
      </div>

      <div className="mt-4">
        <h2 className="font-semibold">Všetky rezervácie:</h2>
        <ul className="list-disc list-inside">
          {!!reservations.length &&
            reservations.map((r, i) => (
              <li key={i}>
                {dayjs(r.reservation_datetime).format("DD. MM. YYYY HH:mm")} -{" "}
                {r.service_duration} min
              </li>
            ))}
        </ul>
      </div>
    </div>
  );
};
//TODO treba getnut vsetky rezervacie z db a zobrazit ich v liste pod selectom (novy komponent)
