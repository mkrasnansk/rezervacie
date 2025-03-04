"use client";
import { handleSetCalendarTime } from "@/store/features/calendar/calendarSlice";
import dayjs from "dayjs";
import React from "react";
import { useDispatch, useSelector } from "react-redux";

export const SelectTime = ({ timeSlots, selectedDate, available }) => {
  const dispatch = useDispatch();
  const reservations = useSelector((state) => state.calendar.reservations);

  // Kontrola, či je konkrétny slot rezervovaný
  const isSlotReserved = (datetime) => {
    if (reservations.length) {
      const reservation = reservations.find((r) => r.datetime === datetime);
      if (reservation) {
        return true;
      }
    }
    return false;
  };

  // Rezervácia slotu
  const handleReserveSlot = (time) => {
    if (!selectedDate) return;
    const dateString = selectedDate.format("YYYY-MM-DD");
    const datetime = dayjs(`${dateString} ${time}`).format("YYYY-MM-DD HH:mm");
    // Overíme, či už nie je rezervovaný

    if (isSlotReserved(datetime)) {
      return;
    }
    // Uložíme do state
    dispatch(handleSetCalendarTime(time));
  };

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
          disabled={!selectedDate || !available}
        >
          <option value="">-- Zvoľte čas --</option>
          {timeSlots.map((time) => {
            const dateString = selectedDate
              ? selectedDate.format("YYYY-MM-DD")
              : null;
            const datetime = dayjs(`${dateString} ${time}`).format(
              "YYYY-MM-DD HH:mm"
            );
            const isReserved = dateString && isSlotReserved(datetime);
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
                {r.date} - {r.time}
              </li>
            ))}
        </ul>
      </div>
    </div>
  );
};
