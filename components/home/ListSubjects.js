"use client";
import { handleSetSearchSubjects } from "@/store/features/search/subjectsSearchSlice";
import { handleSetActiveEditId } from "@/store/features/subject/subjectsStateSlice";
import { EllipsisVerticalIcon } from "@heroicons/react/16/solid";
import { CldImage as CldImageDefault } from "next-cloudinary";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Badge } from "../badge";
import { Divider } from "../divider";
import {
  Dropdown,
  DropdownButton,
  DropdownItem,
  DropdownMenu,
} from "../dropdown";
import { NextLink } from "../NextLink";
import useSWR from "swr";
import { fetcher } from "@/utils/utils";

export const ListSubjects = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const [events, setEvents] = useState([]);
  const [noData, setNoData] = useState(false);
  const searchListData = useSelector((state) => state.subjectsSearch.list);

  const {
    data: firstLoadData,
    error,
    isLoading,
    mutate,
    isValidating,
  } = useSWR(`/api/search/subjects/firstLoad`, fetcher);

  useEffect(() => {
    if (isLoading) return;
    if (searchListData.length) {
      setNoData(false);
      setEvents(searchListData);
    } else {
      setNoData(true);
      setEvents(firstLoadData);
    }
  }, [searchListData, isLoading]);

  const handleUpdate = (e) => {
    dispatch(handleSetActiveEditId(e));
    router.push(`/subject/edit`);
  };
  const handleSubscribe = (e) => {
    fetch("/api/user/add/favoriteSubject", {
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

  const handleDelete = (e) => {
    fetch("/api/subject/delete", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(e),
    }).then((res) => {
      if (res.status === 200) {
        dispatch(
          handleSetSearchSubjects(
            searchListData.filter((item) => item.subject_id !== e)
          )
        );
      }
    });
  };

  if (!events.length) return;

  return (
    <div>
      {noData && (
        <div className="flex mt-10 justify-center">
          <Badge className="max-sm:hidden" color={"orange"}>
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
                    href={`events/${event.subject_id}`}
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
                    <NextLink href={`events/${event.subject_id}`}>
                      {event.name}
                    </NextLink>
                  </div>
                  <div className="text-xs/6 text-secondary-500">
                    {event.address}
                    <span aria-hidden="true">·</span> {event.email}
                  </div>
                  <div className="text-xs/6 text-secondary-600">
                    {event.description}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Badge
                  className="max-sm:hidden"
                  color={!!event.is_available ? "lime" : "red"}
                >
                  {!!event.is_available ? "Open" : "Closed"}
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
                    <DropdownItem href={`events/${event.subject_id}`}>
                      View
                    </DropdownItem>
                    <DropdownItem
                      onClick={() => handleUpdate(event.subject_id)}
                    >
                      Edit
                    </DropdownItem>
                    <DropdownItem
                      onClick={() => handleDelete(event.subject_id)}
                    >
                      Delete
                    </DropdownItem>
                    <DropdownItem
                      onClick={() => handleSubscribe(event.subject_id)}
                    >
                      Subscribe
                    </DropdownItem>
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
