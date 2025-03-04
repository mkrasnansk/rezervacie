"use client";
import { eventSubjectDelete } from "@/actions/db/delete/eventSubjectDelete";
import { cn } from "@/utils/utils";
import { Cog6ToothIcon, EyeIcon, TrashIcon } from "@heroicons/react/24/outline";
import { PencilIcon } from "@heroicons/react/24/solid";
import dayjs from "dayjs";
import { Badge } from "../badge";
import { Button } from "../button";
import { Divider } from "../divider";
import { NextLink } from "../NextLink";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../table";
import { HeartIcon } from "@heroicons/react/16/solid";
import { TheIcon } from "../TheIcon";

export const EventsTable = ({ subjectId, events, mutate }) => {
  const handleDeleteSubjectEvent = (eventId) => {
    fetch("/api/event/delete", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id: subjectId, eventId }),
    }).then(() => {
      mutate();
    });
  };
  const handleSubscribeSubjectEvent = (eventId) => {
    console.log("Subscribed");
  };

  return (
    <Table className="mt-4 [--gutter:--spacing(6)] lg:[--gutter:--spacing(10)]">
      <TableHead>
        <TableRow>
          <TableHeader>Subscribe</TableHeader>
          <TableHeader>#ID</TableHeader>
          <TableHeader>Event name</TableHeader>
          <TableHeader>Date</TableHeader>
          <TableHeader>Lektor</TableHeader>
          <TableHeader className="text-right">Available</TableHeader>
          <TableHeader className="t">Places</TableHeader>
          <TableHeader className="">
            <div className="flex justify-center ">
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
              <Button
                type="button"
                className="bg-transparent p-0"
                onClick={() => handleSubscribeSubjectEvent(event.event_id)}
              >
                <TheIcon
                  icon="HeartIcon"
                  type="outline"
                  className="size-5 text-red-500"
                />
              </Button>
            </TableCell>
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
                {!!event.openHours ? (
                  <div className="text-secondary-400">otvaracie hodiny</div>
                ) : (
                  <>
                    <div className="text-secondary-400">
                      {dayjs(event.start_datetime).format("DD. MM. YYYY")}
                    </div>
                    <div className="text-base/6 font-semibold text-secondary-50">
                      {dayjs(event.start_datetime).format("HH:MM")}
                    </div>
                  </>
                )}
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
            <TableCell className=" text-secondary-400">
              <div className="flex gap-2 justify-center ">
                <div>
                  <Button
                    type="button"
                    className="bg-transparent p-0"
                    onClick={() => handleDeleteSubjectEvent(event.event_id)}
                  >
                    <TrashIcon className="size-5 text-red-500" />
                  </Button>
                </div>
                <div>
                  <Divider className="border-t-0 border-l h-5" />
                </div>
                <div>
                  <NextLink
                    href={`/event/${subjectId}/detail/${event.event_id}`}
                  >
                    <EyeIcon className="size-5 text-lime-500" />
                  </NextLink>
                </div>
                <div>
                  <Divider className="border-t-0 border-l h-5" />
                </div>
                <div>
                  <NextLink href={`/event/${subjectId}/edit/${event.event_id}`}>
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
