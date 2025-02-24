"use client";
import { Divider } from "../divider";
import { Heading, Subheading } from "../heading";
import { Text } from "../text";
import { Input } from "../input";
import { Textarea } from "../textarea";
import { Button } from "../button";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { cn } from "@/utils/utils";
import { Select } from "../select";
import { NextLink } from "../NextLink";
import { ChevronLeftIcon } from "@heroicons/react/16/solid";

export const EventCreate = ({ id }) => {
  const router = useRouter();
  const [errorState, setErrorState] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const data = new FormData(event.target);
    const formData = Object.fromEntries(data.entries());

    const requiredFields = [
      "name",
      "description",
      "start_time",
      "capacity",
      "performer",
      "available",
    ];
    for (const field of requiredFields) {
      if (!formData[field]) {
        setErrorState(`Please fill out the ${field} field.`);
        return;
      } else {
        setErrorState("OK");
      }
    }
    fetch(`/api/event/create`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ ...formData, id: id }),
    });
    router.push(`/events/${id}`);
  };

  return (
    <div className=" ">
      <div className="max-lg:hidden">
        <NextLink
          href={`/events/${id}`}
          className="inline-flex items-center gap-2 text-sm/6 text-zinc-500 dark:text-zinc-400"
        >
          <ChevronLeftIcon className="size-4 fill-zinc-400 dark:fill-zinc-500" />
          Events
        </NextLink>
      </div>
      <form
        method="post"
        onSubmit={handleSubmit}
        className="mx-auto max-w-4xl mt-4 "
      >
        <Heading>Create new event</Heading>
        <Divider className="my-10 mt-6" />

        <section className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
          <div className="space-y-1">
            <Subheading>Event Name</Subheading>
            <Text>This will be displayed on your public profile.</Text>
          </div>
          <div>
            <Input aria-label="Event Name" name="name" />
          </div>
        </section>

        <Divider className="my-10" soft />

        <section className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
          <div className="space-y-1">
            <Subheading>Event Description</Subheading>
            <Text>
              This will be displayed on your public profile. Maximum 240
              characters.
            </Text>
          </div>
          <div>
            <Textarea aria-label="Event Description" name="description" />
          </div>
        </section>

        <Divider className="my-10" soft />

        <section className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
          <div className="space-y-1">
            <Subheading>Start Time</Subheading>
            <Text>Specify the start time of the event.</Text>
          </div>
          <div className="space-y-4">
            <Input
              type="datetime-local"
              aria-label="Start Time"
              name="start_time"
            />
            {/* <CheckboxField>
                    <Checkbox name="email_is_public" defaultChecked />
                    <Label>Show email on public profile</Label>
                  </CheckboxField> */}
          </div>
        </section>

        <Divider className="my-10" soft />

        <section className="grid gap-x-8 gap-y-6 sm:grid-cols-2 w-full">
          <div className="space-y-1">
            <Subheading>Capacity</Subheading>
            <Text>Specify the capacity of the event.</Text>
          </div>
          <div>
            <Input
              className="w-[400px]"
              aria-label="Capacity"
              name="capacity"
              type="number"
            />
          </div>
        </section>

        <Divider className="my-10" soft />
        <section className="grid gap-x-8 gap-y-6 sm:grid-cols-2 w-full">
          <div className="space-y-1">
            <Subheading>Performer</Subheading>
            <Text>Specify the performer of the event.</Text>
          </div>
          <div>
            <Input
              className="w-[400px]"
              aria-label="Performer"
              name="performer"
            />
          </div>
        </section>

        <Divider className="my-10" soft />

        <section className="grid gap-x-8 gap-y-6 sm:grid-cols-2 w-full">
          <div className="space-y-1">
            <Subheading>Available</Subheading>
            <Text>Specify the availability of the event.</Text>
          </div>
          <div>
            <Select
              className="w-[230px]"
              aria-label="Available"
              name="available"
              defaultValue="1"
            >
              <optgroup className="bg-secondary-950 hover:bg-secondary-300 ">
                <option
                  className="bg-secondary-950  hover:bg-secondary-300"
                  value="1"
                >
                  Open
                </option>
                <option
                  className="bg-secondary-950  hover:bg-secondary-300"
                  value="0"
                >
                  Closed
                </option>
              </optgroup>
            </Select>
          </div>
        </section>

        <Divider className="my-10" soft />
        <div className="flex justify-end gap-4 items-center">
          <span
            className={cn(
              errorState === "OK" ? "text-green-500" : "text-red-500"
            )}
          >
            {errorState}
          </span>{" "}
          <Button type="button" onClick={() => router.push(`/events/${id}`)}>
            Close
          </Button>
          <Button type="submit">Create event</Button>
        </div>
      </form>
    </div>
  );
};
