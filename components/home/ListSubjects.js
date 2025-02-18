"use client";
import { getEvents } from "@/data";
import React, { useEffect, useState } from "react";
import { Divider } from "../divider";
import { NextLink } from "../NextLink";
import { Badge } from "../badge";
import {
  Dropdown,
  DropdownButton,
  DropdownItem,
  DropdownMenu,
} from "../dropdown";
import { EllipsisVerticalIcon } from "@heroicons/react/16/solid";
import dayjs from "dayjs";
import {
  CldImage,
  CldImage as CldImageDefault,
  CldImageProps,
  CldOgImage,
  CldUploadButton,
  CldVideoPlayer,
} from "next-cloudinary";
import { useSelector } from "react-redux";

export const ListSubjects = ({ firstLoadData }) => {
  const [events, setEvents] = useState(firstLoadData);
  const [noData, setNoData] = useState(false);
  const searchListData = useSelector((state) => state.subjectsSearch.list);

  useEffect(() => {
    console.log(searchListData, "searchListData");
    if (searchListData.length) {
      setNoData(false);
      setEvents(searchListData);
    } else {
      setNoData(true);
      setEvents(firstLoadData);
    }
  }, [searchListData]);

  if (!events.length) return;

  return (
    <div>
      {noData && (
        <div className="flex mt-10 justify-center">
          <Badge className="max-sm:hidden" color={"zinc"}>
            No data found
          </Badge>
        </div>
      )}
      <ul className="mt-10">
        {events.map((event, index) => (
          <li key={event.subject_id}>
            <Divider soft={index > 0} />
            <div className="flex items-center justify-between">
              <div className="flex gap-6 py-6">
                <div className="w-32 shrink-0">
                  <NextLink
                    href={`subject/${event.subject_id}`}
                    aria-hidden="true"
                  >
                    {!!event.logo_path && (
                      <CldImageDefault
                        src={event.logo_path} // Use this sample image or upload your own via the Media Explorer
                        width="500" // Transform the image: auto-crop to square aspect_ratio
                        height="500"
                        alt={event.logo_path}
                        className="aspect-3/2 rounded-lg shadow-sm"
                        crop={{
                          type: "auto",
                          source: true,
                        }}
                      />
                    )}
                  </NextLink>
                </div>
                <div className="space-y-1.5">
                  <div className="text-base/6 font-semibold">
                    <NextLink href={`subject/${event.subject_id}`}>
                      {event.name}
                    </NextLink>
                  </div>
                  <div className="text-xs/6 text-zinc-500">
                    {dayjs(event.created_at).format("DD.MM.YYYY")}
                    <span aria-hidden="true">·</span> {event.address}
                  </div>
                  <div className="text-xs/6 text-zinc-600">
                    {event.subject_id}/{event.subject_id} tickets sold
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Badge
                  className="max-sm:hidden"
                  color={!!event.is_available ? "lime" : "zinc"}
                >
                  {!!event.is_available ? "available" : "unavailable"}
                </Badge>
                <Dropdown>
                  <DropdownButton
                    plain
                    aria-label="More options"
                    className="bg-transparent"
                  >
                    <EllipsisVerticalIcon className="size-5" />
                  </DropdownButton>
                  <DropdownMenu anchor="bottom end">
                    <DropdownItem href={`subject/${event.subject_id}`}>
                      View
                    </DropdownItem>
                    <DropdownItem>Edit</DropdownItem>
                    <DropdownItem>Delete</DropdownItem>
                  </DropdownMenu>
                </Dropdown>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};
