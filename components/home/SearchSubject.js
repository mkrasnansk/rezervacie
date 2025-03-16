"use client";
import React, { useRef, useState } from "react";
import { Select } from "../select";
import { Heading } from "../heading";
import { Input, InputGroup } from "../input";
import { MagnifyingGlassIcon } from "@heroicons/react/16/solid";
import { Button } from "../button";
import { Upload } from "../Upload";
import { handleSetSearchSubjects } from "@/store/features/search/subjectsSearchSlice";
import { useDispatch } from "react-redux";
import { useRouter } from "next/navigation";

export const SearchSubject = () => {
  // const { data, error, isLoading, mutate, isValidating } = useSWR(`/api/user/favorites`, fetcher, {
  // 	revalidateIfStale: false,
  // 	revalidateOnFocus: false,
  // 	revalidateOnReconnect: false,
  // });
  const router = useRouter();

  const dispatch = useDispatch();
  const search = useRef();
  const [info, setInfo] = useState();
  const [error, setError] = useState();

  function handleSuccess(result, widget) {
    setInfo(result?.info);
    setError(null);
    widget.close({
      quiet: true,
    });
  }
  const handleGoCreatePage = () => {
    router.push("/subject/create");
  };

  function handleError(error, _widget) {
    setInfo(null);
    setError(error);
  }
  const handleSearching = (e) => {
    clearTimeout(search.current);
    search.current = setTimeout(() => {
      fetch(`/api/search/subjects`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ search: e.target.value }),
      })
        .then((res) => res.json())
        .then((data) => {
          dispatch(handleSetSearchSubjects(data));
        });
    }, 1000);
  };

  return (
    <>
      <Heading>Subject</Heading>
      <div className="mt-4 flex  flex-col md:flex-row gap-4 justify-between ">
        <div className="flex flex-col md:flex-row gap-4">
          <div>
            <InputGroup>
              <MagnifyingGlassIcon className="size-5 text-brand-500" />
              <Input
                name="search"
                onChange={handleSearching}
                placeholder="Search subjects&hellip;"
                ref={search}
                className="bg-transparent  border-none py-0"
              />
            </InputGroup>
          </div>
          {/* <div>
            <Select
              name="sort_by"
              className="w-36 py-[9px] bg-secondary-950/10 border  border-secondary-800 text-base/6 text-secondary-200 placeholder:text-secondary-500"
            >
              <option value="name">Sort by name</option>
              <option value="date">Sort by date</option>
              <option value="status">Sort by status</option>
            </Select>
          </div> */}
        </div>
        <div className="flex ">
          <Button onClick={handleGoCreatePage}>Create subject</Button>
        </div>
      </div>
    </>
  );
};
