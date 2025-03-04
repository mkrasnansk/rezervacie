"use client";
import { fetcher } from "@/utils/utils";
import dayjs from "dayjs";
import { CldImage as CldImageDefault } from "next-cloudinary";
import { useRouter } from "next/navigation";
import useSWR from "swr";
import { Badge } from "../badge";
import { Button } from "../button";
import { Heading, Subheading } from "../heading";
import { Stat } from "../stat";
import { EventsTable } from "./EventsTable";
import { NoEvents } from "./NoEvents";
import { NextLink } from "../NextLink";
import { ChevronLeftIcon } from "@heroicons/react/16/solid";

export const EventsForSubject = ({ id, subject }) => {
  const router = useRouter();
  const {
    data: events,
    error,
    isLoading,
    mutate,
    isValidating,
  } = useSWR(`/api/subject/events/${id}`, fetcher);

  const handleCreateNew = () => {
    router.push(`/event/${id}/create`);
  };

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error</div>;
  console.log(events);

  return (
    <div>
      <div className="max-lg:hidden ">
        <NextLink
          href={`/events`}
          className="inline-flex items-center gap-2 text-sm/6 text-zinc-500 dark:text-zinc-400"
        >
          <ChevronLeftIcon className="size-4 fill-zinc-400 dark:fill-zinc-500" />
          Events
        </NextLink>
      </div>
      <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-wrap items-center gap-6">
          <div className="w-32 shrink-0">
            {!!subject.logo_path && (
              <CldImageDefault
                src={subject.logo_path} // Use this sample image or upload your own via the Media Explorer
                width="500" // Transform the image: auto-crop to square aspect_ratio
                height="500"
                alt={subject.logo_path}
                className="aspect-3/2 rounded-lg shadow-sm"
                crop={{
                  type: "auto",
                  source: true,
                }}
              />
            )}
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <Heading>{subject.name}</Heading>
              <Badge color={subject.is_available ? "lime" : "red"}>
                {subject.is_available ? "Open" : "Closed"}
              </Badge>
            </div>
            <div className="mt-2 text-sm/6 text-zinc-500">
              active from <span aria-hidden="true">:</span>{" "}
              {dayjs(subject.created_at).format("DD. MM. YYYY")}{" "}
              <span aria-hidden="true">·</span> {subject.address}
            </div>
          </div>
        </div>
        <div className="flex gap-4">
          {/* <Button outline>Edit</Button> */}
          <Button type="button" onClick={handleCreateNew}>
            Create new event
          </Button>
        </div>
      </div>
      <div className="mt-8 grid gap-8 sm:grid-cols-3">
        <Stat title="Total events" value={events.length} />
        <Stat
          title="Total Open events"
          value={events.filter((event) => event.is_available).length}
        />
        <Stat
          title="Today events"
          value={
            events.filter((event) =>
              dayjs(event.start_datetime).isSame(dayjs(), "day")
            ).length
          }
        />
      </div>
      <Subheading className="mt-12">Events</Subheading>
      {!events.length ? (
        <NoEvents />
      ) : (
        <EventsTable subjectId={id} events={events} mutate={() => mutate()} />
      )}
    </div>
  );
};
