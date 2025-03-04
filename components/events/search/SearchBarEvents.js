"use client";
import React, { useRef, useState } from "react";
import { MagnifyingGlassIcon } from "@heroicons/react/16/solid";
import { useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import { Heading } from "@/components/heading";
import { Input, InputGroup } from "@/components/input";
import { handleSetSearchEvents } from "@/store/features/search/eventsSearchSlice";
import { Divider } from "@/components/divider";

export const SearchBarEvents = () => {
  // const { data, error, isLoading, mutate, isValidating } = useSWR(`/api/user/favorites`, fetcher, {
  // 	revalidateIfStale: false,
  // 	revalidateOnFocus: false,
  // 	revalidateOnReconnect: false,
  // });

  const dispatch = useDispatch();
  const search = useRef();
  const idSearch = useRef();

  const [searchVal, setSearchVal] = useState("");
  const [idVal, setIdVal] = useState("");

  const handleSearching = (e) => {
    setSearchVal(e.target.value);
    clearTimeout(search.current);
    search.current = setTimeout(() => {
      fetch(`/api/search/events`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id: null, search: e.target.value }),
      })
        .then((res) => res.json())
        .then((data) => {
          dispatch(handleSetSearchEvents(data));
          setIdVal("");
        });
    }, 1000);
  };
  const handleSearchingID = (e) => {
    setIdVal(e.target.value);
    clearTimeout(idSearch.current);
    idSearch.current = setTimeout(() => {
      fetch(`/api/search/events`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id: e.target.value, search: "" }),
      })
        .then((res) => res.json())
        .then((data) => {
          dispatch(handleSetSearchEvents(data));
          setSearchVal("");
        });
    }, 1000);
  };

  return (
    <>
      <Heading>Events searching</Heading>
      <div className="mt-4 flex  flex-col md:flex-row gap-4 justify-between ">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex flex-col md:flex-row items-center gap-4">
            <InputGroup>
              <MagnifyingGlassIcon className="size-5 text-brand-500" />
              <Input
                name="search"
                onChange={handleSearching}
                placeholder="Search event title&hellip;"
                ref={search}
                value={searchVal}
                className="bg-transparent  border-none py-0"
              />
            </InputGroup>
            <div>or</div>
            <InputGroup>
              <MagnifyingGlassIcon className="size-5 text-brand-500" />
              <Input
                name="search"
                onChange={handleSearchingID}
                placeholder="typing ID&hellip;"
                ref={idSearch}
                value={idVal}
                className="bg-transparent  border-none py-0"
              />
            </InputGroup>
          </div>
          {/* <div>
            <Select
              name="sort_by"
              className="mx-7 md:w-36 py-[9px] bg-secondary-900/10 rounded-md border border-primary-100/10 text-base/6 text-secondary-200 placeholder:text-secondary-500"
            >
              <option value="name">Sort by name</option>
              <option value="date">Sort by date</option>
              <option value="status">Sort by status</option>
            </Select>
          </div> */}
          <Divider />
        </div>
      </div>
    </>
  );
};
