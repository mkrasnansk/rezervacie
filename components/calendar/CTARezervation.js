"use client";
import React from "react";
import { Button } from "../button";
import { useDispatch, useSelector } from "react-redux";
import { Badge } from "../badge";
import { handleAddReservation } from "@/store/features/calendar/calendarSlice";
import dayjs from "dayjs";

export const CTARezervation = ({ available }) => {
  const dispatch = useDispatch();
  const choices = useSelector((state) => state.calendar.choices);

  const handleRezervation = () => {
    dispatch(
      handleAddReservation({
        date: dayjs(choices.date).format("DD. MM. YYYY"),
        time: choices.time,
        datetime: dayjs(`${choices.date} ${choices.time}`).format(
          "YYYY-MM-DD HH:mm"
        ),
      })
    );
  };
  if (!available) {
    return <div>Bohuzial nieje mozne rezervovat</div>;
  }

  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
      <div className="flex flex-col md:flex-row gap-8">
        <div>
          {!!choices.date ? (
            <div className="md:text-lg text-lime-500">{choices.date}</div>
          ) : (
            <Badge color="orange" className="md:text-base">
              Dátum nie je zvolený
            </Badge>
          )}
        </div>
        <div className="md:text-lg text-lime-500">
          {!!choices.time ? (
            <div>{choices.time}</div>
          ) : (
            <Badge color="orange" className="md:text-base">
              Čas nie je zvolený
            </Badge>
          )}
        </div>
      </div>
      <div>
        <Button type="button" onClick={handleRezervation}>
          Rezervovať
        </Button>
      </div>
    </div>
  );
};
