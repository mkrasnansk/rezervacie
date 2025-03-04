"use client";
import React, { useState } from "react";
import { OpeningHours } from "../events/OpeningHours";
import useSWR from "swr";
import { cn, fetcher } from "@/utils/utils";
import { Divider } from "../divider";
import { Button } from "../button";
import { useRouter } from "next/navigation";

export const ResetEventCallendar = ({ newId }) => {
  const router = useRouter();
  const [errorState, setErrorState] = useState("");

  const handleSubmit = (event) => {
    console.log("submit", newId, "newId");

    event.preventDefault();
    const data = new FormData(event.target);
    const formData = Object.fromEntries(data.entries());

    setErrorState("OK");

    fetch(`/api/event/callendar/insert`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ eventId: newId, ...formData }),
    })
      .then((e) => {
        router.push(`/`);
      })
      .catch((err) => {
        console.error("Error:", err);
        setErrorState("Error while creating event");
      });
  };

  return (
    <div>
      <form method="post" onSubmit={handleSubmit}>
        <div>
          <div className="mb-2">
            <OpeningHours />
          </div>
          <Divider className="my-10" soft />
          <div className="flex justify-end gap-4 items-center">
            <span
              className={cn(
                errorState === "OK" ? "text-green-500" : "text-red-500"
              )}
            >
              {errorState !== "OK" && errorState !== "" ? errorState : ""}
            </span>
            <Button type="submit">Save hours</Button>
          </div>
        </div>
      </form>
    </div>
  );
};
