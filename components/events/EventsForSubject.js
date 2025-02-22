"use client";
import React from "react";
import { NextLink } from "../NextLink";
import { ChevronLeftIcon } from "@heroicons/react/24/outline";
import { Stat } from "../stat";
import { Button } from "../button";
import { Heading, Subheading } from "../heading";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../table";
import { Badge } from "../badge";

const events = [
  {
    id: 2,
    url: "/order/2",
    date: "2021-10-02",
    customer: {
      name: "Jane Smith",
    },
    amount: {
      usd: 150,
    },
  },
  {
    id: 3,
    url: "/order/3",
    date: "2021-10-03",
    customer: {
      name: "Alice Johnson",
    },
    amount: {
      usd: 200,
    },
  },
  {
    id: 4,
    url: "/order/4",
    date: "2021-10-04",
    customer: {
      name: "Bob Brown",
    },
    amount: {
      usd: 250,
    },
  },
  {
    id: 5,
    url: "/order/5",
    date: "2021-10-05",
    customer: {
      name: "Charlie Davis",
    },
    amount: {
      usd: 300,
    },
  },
  {
    id: 6,
    url: "/order/6",
    date: "2021-10-06",
    customer: {
      name: "Diana Evans",
    },
    amount: {
      usd: 350,
    },
  },
  {
    id: 7,
    url: "/order/7",
    date: "2021-10-07",
    customer: {
      name: "Eve Foster",
    },
    amount: {
      usd: 400,
    },
  },
  {
    id: 8,
    url: "/order/8",
    date: "2021-10-08",
    customer: {
      name: "Frank Green",
    },
    amount: {
      usd: 450,
    },
  },
  {
    id: 9,
    url: "/order/9",
    date: "2021-10-09",
    customer: {
      name: "Grace Harris",
    },
    amount: {
      usd: 500,
    },
  },
  {
    id: 10,
    url: "/order/10",
    date: "2021-10-10",
    customer: {
      name: "Hank Irving",
    },
    amount: {
      usd: 550,
    },
  },
];

export const EventsForSubject = ({ id }) => {
  const subject = {
    name: "Subject name",
    status: "Open",
    date: "Date",
    time: "Time",
    location: "Location",
    totalRevenue: "125",
    totalRevenueChange: "105",
    ticketsSold: "55",
    ticketsAvailable: "100",
    ticketsSoldChange: "20",
    pageViews: "10",
    pageViewsChange: "2",
    imgUrl: "Image URL",
  };
  if (!event) {
    notFound();
  }

  return (
    <>
      <div className="max-lg:hidden">
        <NextLink
          href="/events"
          className="inline-flex items-center gap-2 text-sm/6 text-zinc-500 dark:text-zinc-400"
        >
          <ChevronLeftIcon className="size-4 fill-zinc-400 dark:fill-zinc-500" />
          Events
        </NextLink>
      </div>
      <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-wrap items-center gap-6">
          <div className="w-32 shrink-0">
            <img
              className="aspect-3/2 rounded-lg shadow-sm"
              src={subject.imgUrl}
              alt=""
            />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <Heading>
                {subject.name} #{id}
              </Heading>
              <Badge color={subject.status === "Open" ? "lime" : "zinc"}>
                {subject.status}
              </Badge>
            </div>
            <div className="mt-2 text-sm/6 text-zinc-500">
              {subject.date} at {subject.time} <span aria-hidden="true">·</span>{" "}
              {subject.location}
            </div>
          </div>
        </div>
        <div className="flex gap-4">
          <Button outline>Edit</Button>
          <Button>View</Button>
        </div>
      </div>
      <div className="mt-8 grid gap-8 sm:grid-cols-3">
        <Stat
          title="Total revenue"
          value={subject.totalRevenue}
          change={subject.totalRevenueChange}
        />
        <Stat
          title="Tickets sold"
          value={`${subject.ticketsSold}/${subject.ticketsAvailable}`}
          change={subject.ticketsSoldChange}
        />
        <Stat
          title="Pageviews"
          value={subject.pageViews}
          change={subject.pageViewsChange}
        />
      </div>
      <Subheading className="mt-12">Recent orders</Subheading>
      <Table className="mt-4 [--gutter:--spacing(6)] lg:[--gutter:--spacing(10)]">
        <TableHead>
          <TableRow>
            <TableHeader>Order number</TableHeader>
            <TableHeader>Purchase date</TableHeader>
            <TableHeader>Customer</TableHeader>
            <TableHeader className="text-right">Amount</TableHeader>
          </TableRow>
        </TableHead>
        <TableBody>
          {events.map((event) => (
            <TableRow
              key={event.id}
              href={event.url}
              title={`Order #${event.id}`}
            >
              <TableCell>{event.id}</TableCell>
              <TableCell className="text-zinc-500">{event.date}</TableCell>
              <TableCell>{event.customer.name}</TableCell>
              <TableCell className="text-right">US{event.amount.usd}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </>
  );
};
