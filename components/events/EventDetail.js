"use client";
import React from "react";
import { Heading } from "../heading";
import { Badge } from "../badge";
import { Button } from "../button";
import dayjs from "dayjs";
import { Divider } from "../divider";
import { NextLink } from "../NextLink";
import { ChevronLeftIcon } from "@heroicons/react/16/solid";
import { CalendarReservation } from "../calendar/CalendarReservation";
import { CTARezervation } from "../calendar/CTARezervation";
import useSWR from "swr";
import { fetcher } from "@/utils/utils";
import { OpenHoursDetail } from "./OpenHoursDetail";

export const EventDetail = ({ id, event, hours, services }) => {
  // const {
  //   data: events,
  //   error,
  //   isLoading,
  //   mutate,
  //   isValidating,
  // } = useSWR(`/api/subject/events/${id}`, fetcher);
  console.log(services);

  return (
    <div className="">
      <div className="max-lg:hidden ">
        <NextLink
          href={`/events/${id}`}
          className="inline-flex items-center gap-2 text-sm/6  text-zinc-500 dark:text-zinc-400"
        >
          <ChevronLeftIcon className="size-4 fill-zinc-400 dark:fill-zinc-500" />
          Events
        </NextLink>
      </div>
      <div className="flex items-center justify-between mt-4 ">
        <div className="flex gap-6 py-6">
          <div className="space-y-1.5">
            <div className="text-lg/6 font-semibold text-secondary-50">
              {event.title}
            </div>
            <div className="text-base/6 text-secondary-500">
              {event.description}
            </div>
            {!event.start_datetime ? (
              <OpenHoursDetail hours={hours} available={event.is_available} />
            ) : (
              <div className="flex gap-1">
                <Badge
                  className="md:text-base/6"
                  color={
                    dayjs(event.start_datetime).isBefore(dayjs(), "day")
                      ? "secondary"
                      : !!event.is_available
                      ? "lime"
                      : "secondary"
                  }
                >
                  {dayjs(event.start_datetime).format("DD. MM. YYYY")}
                </Badge>
                <Badge
                  className="md:text-base/6"
                  color={
                    dayjs(event.start_datetime).isBefore(dayjs(), "day")
                      ? "secondary"
                      : !!event.is_available
                      ? "lime"
                      : "secondary"
                  }
                >
                  {dayjs(event.start_datetime).format("HH:mm")}
                </Badge>
              </div>
            )}
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex flex-col gap-2 w-[80px]  ">
            {!!event.capacity && (
              <div className="flex justify-between items-center">
                <span className="mr-2 text-xs text-secondary-600">
                  Kapacita
                </span>
                <Badge className="md:text-base/6" color="lime">
                  {event.capacity}
                </Badge>
              </div>
            )}
            <div className="flex justify-between items-center">
              <span className="mr-2 text-xs text-secondary-600">Autor</span>
              <Badge className="md:text-base/6" color="lime">
                {event.performer}
              </Badge>
            </div>
          </div>

          <Badge
            className="md:text-base/6"
            color={
              dayjs(event.start_datetime).isBefore(dayjs(), "day")
                ? "secondary"
                : !!event.is_available
                ? "lime"
                : "red"
            }
          >
            {dayjs(event.start_datetime).isBefore(dayjs(), "day")
              ? "Closed"
              : !!event.is_available
              ? "Open"
              : "Closed"}
          </Badge>
        </div>
      </div>
      <Divider />
      <div className="my-4">
        <CTARezervation available={event.is_available} />
      </div>
      <Divider />
      <div>
        <CalendarReservation
          hours={hours}
          available={event.is_available}
          services={services}
        />
      </div>
    </div>
  );
};
