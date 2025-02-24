"use client";
import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../table";
import { Cog6ToothIcon, EyeIcon } from "@heroicons/react/24/outline";
import { Badge } from "../badge";
import { NextLink } from "../NextLink";
import { PencilIcon } from "@heroicons/react/24/solid";
import dayjs from "dayjs";
import { cn } from "@/utils/utils";
import { Divider } from "../divider";

export const EventsTable = ({ events }) => {
  return (
    <Table className="mt-4 [--gutter:--spacing(6)] lg:[--gutter:--spacing(10)]">
      <TableHead>
        <TableRow>
          <TableHeader>#ID</TableHeader>
          <TableHeader>Event name</TableHeader>
          <TableHeader>Date</TableHeader>
          <TableHeader>Lektor</TableHeader>
          <TableHeader>Available</TableHeader>
          <TableHeader className="text-right">Places</TableHeader>
          <TableHeader className="">
            <div className="flex justify-end me-5">
              <Cog6ToothIcon className="size-5 " />
            </div>
          </TableHeader>
        </TableRow>
      </TableHead>
      <TableBody>
        {events.map((event) => (
          <TableRow
            key={event.event_id}
            href={event.url}
            title={`Order #${event.event_id}`}
          >
            <TableCell className="text-secondary-50">
              {event.event_id}
            </TableCell>
            <TableCell>
              <div className="flex flex-col gap-1">
                <div className="text-base/6 font-semibold text-secondary-50">
                  {event.title}
                </div>
                <div className="text-xs/6 text-secondary-500">
                  {event.description}
                </div>
              </div>
            </TableCell>
            <TableCell className="">
              <div className="flex flex-col">
                <div className="text-secondary-400">
                  {dayjs(event.start_datetime).format("DD. MM. YYYY")}
                </div>
                <div className="text-base/6 font-semibold text-secondary-50">
                  {dayjs(event.start_datetime).format("HH:MM")}
                </div>
              </div>
            </TableCell>
            <TableCell>
              <div className="text-base/6 font-semibold text-secondary-50">
                {event.performer}
              </div>
            </TableCell>
            <TableCell className="text-right text-secondary-400">
              <Badge
                color={
                  dayjs(event.start_datetime).isBefore(dayjs(), "day")
                    ? "secondary"
                    : event.is_available
                    ? "lime"
                    : "red"
                }
              >
                {!event.is_available ||
                dayjs(event.start_datetime).isBefore(dayjs(), "day")
                  ? "Closed"
                  : "Open"}
              </Badge>
            </TableCell>
            <TableCell
              className={cn(
                event.capacity > 0 ? "text-lime-500" : "text-red-400"
              )}
            >
              {event.capacity}
            </TableCell>
            <TableCell className="text-right text-secondary-400">
              <div className="flex gap-2 justify-end ">
                <div>
                  <NextLink href={`/event/${event.event_id}/detail`}>
                    <EyeIcon className="size-5 text-lime-500" />
                  </NextLink>
                </div>
                <div>
                  <Divider className="border-t-0 border-l h-5" />
                </div>
                <div>
                  <NextLink href={`/event/${event.event_id}/create`}>
                    <PencilIcon className="size-5 text-lime-500" />
                  </NextLink>
                </div>
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};
