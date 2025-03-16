"use client";
import { Badge } from "@/components/badge";
import { Divider } from "@/components/divider";
import { cn, fetcher } from "@/utils/utils";
import { EllipsisVerticalIcon } from "@heroicons/react/16/solid";
import { CldImage as CldImageDefault } from "next-cloudinary";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import useSWR from "swr";

import {
  Dropdown,
  DropdownButton,
  DropdownItem,
  DropdownMenu,
} from "@/components/dropdown";
import { NextLink } from "@/components/NextLink";
import dayjs from "dayjs";

export const ListEvents = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const [events, setEvents] = useState([]);
  const [noData, setNoData] = useState(false);
  const searchListData = useSelector((state) => state.eventsSearch.list);

  useEffect(() => {
    if (searchListData.length) {
      setNoData(false);
      setEvents(searchListData);
    } else {
      setNoData(true);
    }
  }, [searchListData]);

  const handleSubscribe = (e) => {
    fetch("/api/user/add/favoriteEvent", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: e,
    }).then((res) => {
      if (res.status === 200) {
        console.log("Subscribed");
      }
    });
  };

  if (!events.length) return;

  return (
    <div>
      {!!noData && (
        <>
          <div className="flex mt-10 justify-center">
            <Badge color={"secondary"}>No data found</Badge>
          </div>
        </>
      )}
      <div className="grid grid-cols-1  gap-6 mt-10">
        {events.map((event, index) => (
          <div key={event.event_id} className="  ">
            <div className="grid grid-cols-1 md:grid-cols-5  gap-4 p-4">
              <div className="w-fit">
                <NextLink
                  href={`event/${event.subject_id}/detail/${event.event_id}`}
                  aria-hidden="true"
                >
                  {!event.logo_path && (
                    <div className="w-full  bg-secondary-950 aspect-square rounded-lg shadow-sm"></div>
                  )}
                  {!!event.logo_path && (
                    <CldImageDefault
                      src={event.logo_path}
                      width="150"
                      height="150"
                      alt={event.logo_path}
                      className="aspect-3/2 rounded-lg shadow-sm"
                      onError={() => "/public/file.svg"}
                      crop={{
                        type: "auto",
                        source: true,
                      }}
                    />
                  )}
                </NextLink>
              </div>
              <div className="mt-4 space-y-1.5 md:col-span-3">
                <div className="text-lg font-semibold text-secondary-100">
                  <NextLink
                    href={`event/${event.subject_id}/detail/${event.event_id}`}
                  >
                    {event.title} #{event.event_id}
                  </NextLink>
                </div>
                <div className="text-sm text-secondary-500">
                  {event.description}
                </div>
                <div
                  className={cn(
                    "text-sm text-secondary-500",
                    !event.capacity && "hidden"
                  )}
                >
                  Capacity:
                  <span className="font-semibold text-secondary-300">
                    {" "}
                    {event.capacity}
                  </span>
                </div>
                <div className="text-sm text-secondary-500">{event.email}</div>
                <div
                  className={cn(
                    "flex gap-1",
                    !event.start_datetime && "hidden"
                  )}
                >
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
              </div>
              <div className="mt-4 flex justify-end items-center">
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
                  {dayjs(event.start_datetime).isBefore(dayjs(), "day") ||
                  !event.is_available
                    ? "Closed"
                    : "Open"}
                </Badge>
                <Dropdown>
                  <DropdownButton
                    plain
                    aria-label="More options"
                    className="bg-transparent text-secondary-50"
                  >
                    <EllipsisVerticalIcon className="size-5" />
                  </DropdownButton>
                  <DropdownMenu anchor="bottom end">
                    <DropdownItem
                      href={`event/${event.subject_id}/detail/${event.event_id}`}
                    >
                      View
                    </DropdownItem>
                    <DropdownItem
                      onClick={() => handleSubscribe(event.event_id)}
                    >
                      Subscribe
                    </DropdownItem>
                  </DropdownMenu>
                </Dropdown>
              </div>
            </div>
            <Divider />
          </div>
        ))}
      </div>
    </div>
  );
};
