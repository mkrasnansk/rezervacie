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
      {!!noData && (
        <>
          <div className="flex mt-10 justify-center">
            <Badge color={"secondary"}>No data found</Badge>
          </div>
          <Divider />
        </>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mt-10">
        {events.map((event, index) => (
          <div key={event.subject_id} className=" p-4 ">
            <div className="flex flex-col">
              <NextLink href={`events/${event.subject_id}`} aria-hidden="true">
                {!event.logo_path && (
                  <div className="w-full  bg-secondary-950 aspect-square rounded-lg shadow-sm"></div>
                )}
                {!!event.logo_path && (
                  <CldImageDefault
                    src={event.logo_path}
                    width="500"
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
              <div className="mt-4 space-y-1.5">
                <div className="text-lg font-semibold text-secondary-100">
                  <NextLink href={`events/${event.subject_id}`}>
                    {event.name}
                  </NextLink>
                </div>
                <div className="text-sm text-secondary-500">
                  {event.address}
                </div>
                <div className="text-sm text-secondary-500">{event.email}</div>
                <div className="text-sm text-secondary-600">
                  {event.description}
                </div>
              </div>
              <div className="mt-4 flex justify-between items-center">
                <Badge color={!!event.is_available ? "lime" : "red"}>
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
          </div>
        ))}
      </div>
    </div>
  );
};
