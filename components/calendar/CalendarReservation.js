"use client";
import dayjs from "dayjs";
import isoWeek from "dayjs/plugin/isoWeek";
import { ArrowLeftIcon, ArrowRightIcon } from "@heroicons/react/16/solid";
import { useDispatch, useSelector } from "react-redux";
import { useState, useEffect } from "react";
import {
  handleSetCalendarDate,
  handleSetCalendarTime,
} from "@/store/features/calendar/calendarSlice";
import { SelectTime } from "./SelectTime";
import { Button } from "../button";
import { Badge } from "../badge";
import { ServicesButtonList } from "./ServicesButtonList";

dayjs.extend(isoWeek);

const createCalendarDays = (currentMonth) => {
  const startOfMonth = currentMonth.startOf("month");
  const endOfMonth = currentMonth.endOf("month");

  // Deň v týždni, kedy začína prvý deň mesiaca (1 = pondelok, 2 = utorok, atď. v dayjs)
  const startDayOfWeek = startOfMonth.isoWeekday();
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

export const CalendarReservation = ({ hours, available, services }) => {
  const dispatch = useDispatch();
  const [currentMonth, setCurrentMonth] = useState(dayjs());
  const [selectedDate, setSelectedDate] = useState(null);
  const [calendarDays, setCalendarDays] = useState(createCalendarDays(dayjs()));
  const service = useSelector((state) => state.calendar.choices.service);

  useEffect(() => {
    setCalendarDays(createCalendarDays(currentMonth));
  }, [currentMonth]);

  const handlePreviousMonth = () => {
    setCurrentMonth((prev) => prev.subtract(1, "month"));
  };
  const handleNextMonth = () => {
    setCurrentMonth((prev) => prev.add(1, "month"));
  };

  const handleSelectDate = (date) => {
    const today = dayjs().startOf("day");
    if (
      date.month() === currentMonth.month() &&
      isDayOpen(date) &&
      available &&
      dayjs(date).isAfter(today)
    ) {
      // Skontrolujeme, či deň patrí do aktuálneho mesiaca, alebo je to "šedý" z predošlého/nasledujúceho
      setSelectedDate(date);
      dispatch(handleSetCalendarDate(date.format("YYYY-MM-DD")));
    }
  };

  const generateTimeSlots = () => {
    if (!selectedDate) return [];

    const dayOfWeek = selectedDate.day();
    let start, end;

    switch (dayOfWeek) {
      case 0:
        start = hours.sunday_open_time;
        end = hours.sunday_close_time;
        break;
      case 1:
        start = hours.monday_open_time;
        end = hours.monday_close_time;
        break;
      case 2:
        start = hours.tuesday_open_time;
        end = hours.tuesday_close_time;
        break;
      case 3:
        start = hours.wednesday_open_time;
        end = hours.wednesday_close_time;
        break;
      case 4:
        start = hours.thursday_open_time;
        end = hours.thursday_close_time;
        break;
      case 5:
        start = hours.friday_open_time;
        end = hours.friday_close_time;
        break;
      case 6:
        start = hours.saturday_open_time;
        end = hours.saturday_close_time;
        break;
      default:
        return [];
    }

    if (!start || !end) return [];

    const slots = [];
    let current = dayjs(`${selectedDate.format("YYYY-MM-DD")} ${start}`);
    const endTime = dayjs(`${selectedDate.format("YYYY-MM-DD")} ${end}`);

    while (current.isBefore(endTime)) {
      slots.push(current.format("HH:mm"));
      current = !!services.length
        ? !!service.duration
          ? current.add(service.duration, "minute")
          : current.add(hours.time_interval_minutes, "minute")
        : current.add(hours.time_interval_minutes, "minute");
    }
    return slots;
  };

  const timeSlots = generateTimeSlots();

  const isDayOpen = (day) => {
    const dayOfWeek = day.day();
    switch (dayOfWeek) {
      case 0:
        return hours.sunday_is_open;
      case 1:
        return hours.monday_is_open;
      case 2:
        return hours.tuesday_is_open;
      case 3:
        return hours.wednesday_is_open;
      case 4:
        return hours.thursday_is_open;
      case 5:
        return hours.friday_is_open;
      case 6:
        return hours.saturday_is_open;
      default:
        return 0;
    }
  };
  console.log(timeSlots, "timeSlots");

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
          <div>Ne</div>
          <div>Po</div>
          <div>Ut</div>
          <div>St</div>
          <div>Št</div>
          <div>Pi</div>
          <div>So</div>
        </div>

        <div className="grid grid-cols-7 gap-1 text-center">
          {calendarDays.map((day, idx) => {
            const isCurrentMonth = day.month() === currentMonth.month();
            const isSelected =
              selectedDate &&
              day.format("YYYY-MM-DD") === selectedDate.format("YYYY-MM-DD");
            const isOpen = isDayOpen(day);
            const isPast = day.isBefore(dayjs().startOf("day"));
            return (
              <div
                key={idx}
                onClick={() => handleSelectDate(day)}
                className={`border border-secondary-900 p-2 h-20 flex items-center justify-center rounded
                  cursor-pointer 
                  ${isCurrentMonth ? "" : "bg-secondary-800 text-secondary-500"}
                  ${isSelected ? "bg-brand-500/30 text-brand-400" : ""}
           
                  ${
                    !isOpen || isPast
                      ? "bg-secondary-800 text-secondary-500 cursor-not-allowed"
                      : ""
                  }
                  ${
                    !available
                      ? "bg-secondary-800 text-secondary-500 cursor-not-allowed"
                      : ""
                  }

                         ${
                           dayjs(new Date()).isSame(day, "day") &&
                           isCurrentMonth
                             ? "border border-brand-700 text-brand-400"
                             : ""
                         }
                `}
              >
                {day.date()}
              </div>
            );
          })}
        </div>
      </div>
      {/* Služby */}
      <ServicesButtonList
        services={services}
        timeSlots={timeSlots}
        selectedDate={selectedDate}
      />
      {/* Časové sloty */}
      <SelectTime
        timeSlots={timeSlots}
        selectedDate={selectedDate}
        available={available}
        services={services}
        hours={hours}
      />
    </div>
  );
};
