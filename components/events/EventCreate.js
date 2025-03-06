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
import { Checkbox, CheckboxField } from "../checkbox";
import { Label } from "@/components/fieldset";
import { OpeningHours } from "./OpeningHours";
import { DescriptionFormFieldSection } from "../DescriptionFormFieldSection";
import { ServicesDuration } from "./ServicesDuration";

export const EventCreate = ({ id }) => {
  const router = useRouter();
  const [errorState, setErrorState] = useState("");
  // Prepínač, či chceme vyplniť otváracie hodiny
  const [useOpeningHours, setUseOpeningHours] = useState(false);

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

    setErrorState("OK");

    console.log({ ...formData, id, useOpeningHours });


    // Posielame všetko do /api/event/create
    fetch(`/api/event/create`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ ...formData, id, useOpeningHours }),
    })
      .then((e) => {
        if (useOpeningHours) {
          return e.json();
        } else {
          // router.push(`/events/${id}`);
        }
      })
      .then((data) => {
        // router.push(`/event/${id}/opening-hours/${data.id}`);
      })
      .catch((err) => {
        console.error("Error:", err);
        setErrorState("Error while creating event");
      });
  };

  return (
    <div>
      <div className="max-lg:hidden">
        <NextLink
          href={`/events/${id}`}
          className="inline-flex items-center gap-2 text-sm/6 text-secondary-500 dark:text-secondary-400"
        >
          <ChevronLeftIcon className="size-4 fill-secondary-400 dark:fill-secondary-500" />
          Events
        </NextLink>
      </div>

      <form
        method="post"
        onSubmit={handleSubmit}
        className="mx-auto max-w-4xl mt-4"
      >
        <Heading>Create new event</Heading>
        <Divider className="my-10 mt-6" />

        <section className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
          <DescriptionFormFieldSection
            heading="Event Name"
            description="This will be displayed on your public profile."
          />
          <div>
            <Input aria-label="Event Name" name="name" />
          </div>
        </section>

        <Divider className="my-10" soft />

        <section className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
          <DescriptionFormFieldSection
            heading="Event Description"
            description="This will be displayed on your public profile. Maximum 240 characters."
          />
          <div>
            <Textarea aria-label="Event Description" name="description" />
          </div>
        </section>

        <Divider className="my-10" soft />

        {/* Prepínač "Use weekly opening hours" */}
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
              />
            </div>
          </section>
        )}

        {/* Ak používame opening hours, zobrazíme polia na jednotlivé dni */}
        {useOpeningHours && (
          <>
            <section className="grid gap-x-8 gap-y-6 sm:grid-cols-2 w-full">
              <DescriptionFormFieldSection
                heading="Service duration"
                description="Specifiy the services duration of the event."
              />
              <div>
                <ServicesDuration />
              </div>
            </section>
            <Divider className="my-10" soft />
            <div className="text-center text-lg text-secondary-500 dark:text-secondary-400 mb-8">
              Po vytvoreni eventu budete moct nastavit otvaracie hodiny
            </div>
          </>
        )}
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
              defaultValue="1"
            >
              <optgroup>
                <option value="1">Open</option>
                <option value="0">Closed</option>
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
            {errorState !== "OK" && errorState !== "" ? errorState : ""}
          </span>
          <Button type="button" onClick={() => router.push(`/events/${id}`)}>
            Close
          </Button>
          <Button type="submit">Create event</Button>
        </div>
      </form>
    </div>
  );
};
