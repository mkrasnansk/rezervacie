"use client";
import React from "react";
import { Button } from "../button";
import { useDispatch, useSelector } from "react-redux";
import { Badge } from "../badge";
import { handleAddReservation } from "@/store/features/calendar/calendarSlice";
import dayjs from "dayjs";
import { reservationEventInsert } from "@/actions/db/insert/reservationEventInsert";
import { useSWRConfig } from "swr";
import { cn } from "@/utils/utils";

export const CTARezervation = ({ available, hours, eventId, services }) => {
  const choices = useSelector((state) => state.calendar.choices);
  console.log(choices.service.name, "choices");
  const { mutate } = useSWRConfig();

  const handleRezervation = () => {
    reservationEventInsert({
      user_id: 1,
      event_id: eventId,
      service_id: services[0]?.id ?? null,
      service_name: choices.service.name,
      duration: choices.service.duration,
      reservation_datetime: dayjs(`${choices.date} ${choices.time}`).format(
        "YYYY-MM-DD HH:mm"
      ),
      status: "pending",
    }).then((res) => {
      console.log(res, "reservation insert");

      mutate(
        `/api/event/reservations?event=${services[0].eventId}&date=${dayjs(
          choices.date
        ).format("YYYY-MM-DD")}`
      );
    });

    //TODO treba zavolat akciu ktora zobrazi spravu o neuspesnej rezervacii
    //TODO treba zavolat akciu ktora zobrazi spravu o uspesnej rezervacii
  };
  if (!available) {
    return <div className="animate-pulse">Bohuzial nieje mozne rezervovat</div>;
  }

  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
      <div className="flex flex-col md:flex-row gap-8">
        <div>
          {!!choices.date ? (
            <div className="md:text-lg text-lime-500">{choices.date}</div>
          ) : (
            <Badge color="orange" className="md:text-base animate-pulse ">
              Dátum nie je zvolený
            </Badge>
          )}
        </div>
        <div className="md:text-lg text-lime-500">
          {!!choices.time ? (
            <div>{choices.time}</div>
          ) : (
            <Badge color="orange" className="md:text-base animate-pulse">
              Čas nie je zvolený
            </Badge>
          )}
        </div>
        <div className="md:text-lg text-lime-500">
          {!!choices.service.name ? (
            <div>
              {choices.service.name} ({choices.service.duration} min)
            </div>
          ) : (
            <Badge color="orange" className="md:text-base animate-pulse">
              Servis nie je zvolený
            </Badge>
          )}
        </div>
      </div>
      <div>
        <Button
          type="button"
          onClick={handleRezervation}
          disabled={!choices.date || !choices.time || !choices.service.name}
          className={cn(
            !!choices.date && !!choices.time && !!choices.service.name
              ? ""
              : "cursor-none"
          )}
        >
          Rezervovať
        </Button>
      </div>
    </div>
  );
};
//TODO je spravena tabulka reservations a treba zacat ukladat
// reservation_id, user_id, event_id, reservation_datetime, status

//TODO treba reagovat v moznostiach vyberu casu registracie s ohladom na ulozene rezervacie v tabulke reservations
