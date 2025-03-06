"use client";
import { Divider } from "../divider";
import { Heading, Subheading } from "../heading";
import { Text } from "../text";
import { Input } from "../input";
import { Textarea } from "../textarea";
import { Button } from "../button";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { cn } from "@/utils/utils";
import { Select } from "../select";
import dayjs from "dayjs";
import { NextLink } from "../NextLink";
import { ChevronLeftIcon } from "@heroicons/react/16/solid";
import { DescriptionFormFieldSection } from "../DescriptionFormFieldSection";
import { Checkbox, CheckboxField } from "../checkbox";
import { Label } from "../fieldset";
import { OpeningHours } from "./OpeningHours";

const days = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
];

export const EventEdit = ({ id, eventId, eventData, hours }) => {
  const router = useRouter();
  const [errorState, setErrorState] = useState("");
  const [useOpeningHours, setUseOpeningHours] = useState(
    !eventData.start_datetime
  );

  const handleSubmit = (event) => {
    event.preventDefault();
    const data = new FormData(event.target);
    const formData = Object.fromEntries(data.entries());

    if (!useOpeningHours) {
      const requiredFields = ["name", "description", "performer", "available"];
      requiredFields.push("start_time");

      for (const field of requiredFields) {
        if (!formData[field]) {
          setErrorState(`Please fill out the ${field} field.`);
          return;
        }
      }
    } else {
      const requiredFields = ["name", "description", "performer", "available"];
      for (const field of requiredFields) {
        if (!formData[field]) {
          setErrorState(`Please fill out the ${field} field.`);
          return;
        }
      }
    }

    fetch(`/api/event/edit`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...formData,
        id,
        eventId: eventId,
        useOpeningHours,
      }),
    });
    router.push(`/events/${id}`);
  };

  return (
    <div>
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
        <Heading>Edit event</Heading>
        <Divider className="my-10 mt-6" />

        <section className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
          <DescriptionFormFieldSection
            heading="Event Name"
            description="This will be displayed on your public profile."
          />

          <div>
            <Input
              aria-label="Event Name"
              name="name"
              defaultValue={eventData.title}
            />
          </div>
        </section>

        <Divider className="my-10" soft />

        <section className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
          <DescriptionFormFieldSection
            heading="Event Description"
            description="This will be displayed on your public profile. Maximum 240 characters."
          />
          <div>
            <Textarea
              aria-label="Event Description"
              name="description"
              defaultValue={eventData.description}
            />
          </div>
        </section>

        <Divider className="my-10" soft />

        <section className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
          <DescriptionFormFieldSection
            heading="Use Weekly Opening Hours"
            description="If checked, you'll define opening hours for each day. If not, you must specify a start time."
          />
          <div className="flex items-center space-x-3">
            <CheckboxField>
              <Checkbox
                id="useOpeningHours"
                className="stroke-lime-500 "
                name="useOpeningHours"
                defaultChecked={useOpeningHours}
                onChange={(e) => setUseOpeningHours(e)}
              />
              <Label htmlFor="useOpeningHours">Enable Weekly Hours</Label>
            </CheckboxField>
          </div>
        </section>

        <Divider className="my-10" soft />

        {/* Ak nepoužívame opening hours, zobrazíme start_time */}
        {!useOpeningHours && (
          <section className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
            <DescriptionFormFieldSection
              heading="Start Time"
              description="Specify the exact start time of the event."
            />
            <div className="space-y-4">
              <Input
                type="datetime-local"
                aria-label="Start Time"
                name="start_time"
                defaultValue={dayjs(eventData.start_datetime).format(
                  "YYYY-MM-DDTHH:mm"
                )}
              />
            </div>
          </section>
        )}

        {/* Ak používame opening hours, zobrazíme polia na jednotlivé dni */}
        {useOpeningHours && (
          <section className=" w-full mt-4">
            <OpeningHours
              data={
                hours &&
                days.map((day) => ({
                  open: hours[`${day}_is_open`]
                    ? hours[`${day}_open_time`]
                    : "",
                  close: hours[`${day}_is_open`]
                    ? hours[`${day}_close_time`]
                    : "",
                }))
              }
            />
          </section>
        )}
        <section className="grid gap-x-8 gap-y-6 sm:grid-cols-2 w-full mt-4">
          <DescriptionFormFieldSection
            heading="Time interval"
            description="Specify time range reservations."
          />

          <div>
            <Input
              className="w-[400px]"
              aria-label="Time interval"
              name="time_interval"
              type="number"
              defaultValue={hours?.time_interval_minutes ?? 60}
            />
          </div>
        </section>
        <Divider className="my-10" soft />

        <section className="grid gap-x-8 gap-y-6 sm:grid-cols-2 w-full">
          <DescriptionFormFieldSection
            heading="Capacity"
            description="Specify the capacity of the event."
          />

          <div>
            <Input
              className="w-[400px]"
              aria-label="Capacity"
              name="capacity"
              type="number"
              defaultValue={eventData.capacity}
            />
          </div>
        </section>

        <Divider className="my-10" soft />
        <section className="grid gap-x-8 gap-y-6 sm:grid-cols-2 w-full">
          <DescriptionFormFieldSection
            heading="Performer"
            description="Specify the performer of the event."
          />

          <div>
            <Input
              className="w-[400px]"
              aria-label="Performer"
              name="performer"
              defaultValue={eventData.performer}
            />
          </div>
        </section>

        <Divider className="my-10" soft />

        <section className="grid gap-x-8 gap-y-6 sm:grid-cols-2 w-full">
          <DescriptionFormFieldSection
            heading="Available"
            description="Specify the availability of the event."
          />

          <div>
            <Select
              className="w-[230px]"
              aria-label="Available"
              name="available"
              defaultValue={eventData.is_available ? "1" : "0"}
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
          <Button type="submit">Save event</Button>
        </div>
      </form>
    </div>
  );
};
