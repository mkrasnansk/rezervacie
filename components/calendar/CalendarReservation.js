"use client";
import dayjs from "dayjs";
import { ArrowLeftIcon, ArrowRightIcon } from "@heroicons/react/16/solid";
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import {
  handleSetCalendarDate,
  handleSetCalendarTime,
} from "@/store/features/calendar/calendarSlice";

const createCalendarDays = (currentMonth) => {
  const startOfMonth = currentMonth.startOf("month");
  const endOfMonth = currentMonth.endOf("month");

  // Počet dní v mesiaci
  const daysInMonth = endOfMonth.date();

  // Deň v týždni, kedy začína prvý deň mesiaca (0 = nedeľa, 1 = pondelok atď. v dayjs)
  // dayjs používa defaultne nedeľu ako 0, ale dá sa to prispôsobiť
  const startDayOfWeek = startOfMonth.day();
  // Vytvoríme si grid 6 týždňov = 42 "okienok"
  const calendarDays = [];
  for (let i = 0; i < 42; i++) {
    // index dňa v mesiaci = i - startDayOfWeek + 1
    const dayIndex = i - startDayOfWeek + 1;
    const dayDate = dayjs(`${currentMonth.format("YYYY-MM")}-01`).add(
      dayIndex - 1,
      "day"
    );
    calendarDays.push(dayDate);
  }
  return calendarDays;
};

export const CalendarReservation = () => {
  const dispatch = useDispatch();
  const [currentMonth, setCurrentMonth] = useState(dayjs());
  const [selectedDate, setSelectedDate] = useState(null);
  // const [reservations, setReservations] = useState([]);
  const [calendarDays, setCalendarDays] = useState(createCalendarDays(dayjs()));

  const reservations = useSelector((state) => state.calendar.reservations);

  const handlePreviousMonth = () => {
    setCurrentMonth((prev) => prev.subtract(1, "month"));
  };
  const handleNextMonth = () => {
    setCurrentMonth((prev) => prev.add(1, "month"));
  };

  const handleSelectDate = (date) => {
    if (date.month() === currentMonth.month()) {
      // Skontrolujeme, či deň patrí do aktuálneho mesiaca, alebo je to "šedý" z predošlého/nasledujúceho
      setSelectedDate(date);
      dispatch(handleSetCalendarDate(date.format("YYYY-MM-DD")));
    }
  };

  const generateTimeSlots = () => {
    const slots = [];
    let start = dayjs(`${currentMonth.format("YYYY-MM-DD")} 07:00`);
    const end = dayjs(`${currentMonth.format("YYYY-MM-DD")} 21:00`);

    while (start.isBefore(end)) {
      slots.push(start.format("HH:mm"));
      start = start.add(15, "minute");
    }
    return slots;
  };
  const timeSlots = generateTimeSlots();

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
    <div className="p-4 flex flex-col md:flex-row gap-8">
      {/* Kalendár */}
      <div className="w-full md:w-1/2">
        <div className="flex items-center justify-between mb-4">
          <button
            className="px-3 py-1 bg-secondary-900 rounded hover:bg-gray-300"
            onClick={handlePreviousMonth}
          >
            <ArrowLeftIcon className="size-5" />
          </button>
          <div className="text-lg font-bold">
            {currentMonth.format("MMMM YYYY")}
          </div>
          <button
            className="px-3 py-1 bg-secondary-900 rounded hover:bg-gray-300"
            onClick={handleNextMonth}
          >
            <ArrowRightIcon className="size-5" />
          </button>
        </div>

        <div className="grid grid-cols-7 text-center font-semibold mb-2">
          <div>Po</div>
          <div>Ut</div>
          <div>St</div>
          <div>Št</div>
          <div>Pi</div>
          <div>So</div>
          <div>Ne</div>
        </div>

        <div className="grid grid-cols-7 gap-1 text-center">
          {calendarDays.map((day, idx) => {
            const isCurrentMonth = day.month() === currentMonth.month();
            const isSelected =
              selectedDate &&
              day.format("YYYY-MM-DD") === selectedDate.format("YYYY-MM-DD");
            return (
              <div
                key={idx}
                onClick={() => handleSelectDate(day)}
                className={`border border-secondary-900 p-2 h-20 flex items-center justify-center rounded
                  cursor-pointer 
                  ${isCurrentMonth ? "" : "bg-secondary-800 text-secondary-500"}
                  ${isSelected ? "bg-brand-500/30 text-brand-400" : ""}
                `}
              >
                {day.date()}
              </div>
            );
          })}
        </div>
      </div>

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
            disabled={!selectedDate}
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
    </div>
  );
};
