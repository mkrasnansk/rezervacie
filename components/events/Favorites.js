"use client";
import { fetcher } from "@/utils/utils";
import useSWR from "swr";
import { FavoriteSubjects } from "./FavoriteSubjects";
import { Heading } from "../heading";
import { Divider } from "../divider";
import { FavoriteEvents } from "./FavoriteEvents";

export const Favorites = ({ events, subjects }) => {
  const { data, error, isLoading, mutate, isValidating } = useSWR(
    `/api/user/get/favorites`,
    fetcher
  );

  const handleUnsuscribe = (id) => {
    fetch("/api/user/delete/favoriteSubject", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(id),
    }).then((res) => {
      if (res.status === 200) {
        mutate();
      }
    });
  };

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error</div>;
  if (data.status) return <div>No data</div>;

  return (
    <div>
      <Heading>My Subjects</Heading>
      {!!data.subjects.length && (
        <FavoriteSubjects subjects={data.subjects} mutate={() => mutate()} />
      )}
      <Divider />
      <div className="mt-10">
        <Heading>My Events</Heading>
        {!!data.events.length && <FavoriteEvents events={data.events} />}
      </div>
    </div>
  );
};
