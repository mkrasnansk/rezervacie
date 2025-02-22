"use client";
import React from "react";
import { Divider } from "../divider";
import { NextLink } from "../NextLink";
import { CldImage as CldImageDefault } from "next-cloudinary";
import { Badge } from "../badge";
import {
  Dropdown,
  DropdownButton,
  DropdownItem,
  DropdownMenu,
} from "../dropdown";
import { EllipsisVerticalIcon } from "@heroicons/react/24/outline";
import { revalidatePath } from "next/cache";
import useSWR from "swr";
import { fetcher } from "@/utils/utils";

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
console.log(data);

  return (
    <div>
      <ul className="mt-10">
        {data.subjects.map((subject, index) => (
          <li key={subject.subject_id}>
            <Divider soft={index > 0} />
            <div className="flex items-center justify-between">
              <div className="flex gap-6 py-6">
                <div className="w-32 shrink-0">
                  <NextLink
                    href={`events/${subject.subject_id}`}
                    aria-hidden="true"
                  >
                    {!!subject.subject_logo_path && (
                      <CldImageDefault
                        src={subject.subject_logo_path} // Use this sample image or upload your own via the Media Explorer
                        width="500" // Transform the image: auto-crop to square aspect_ratio
                        height="500"
                        alt={subject.subject_logo_path}
                        className="aspect-3/2 rounded-lg shadow-sm"
                        crop={{
                          type: "auto",
                          source: true,
                        }}
                      />
                    )}
                  </NextLink>
                </div>
                <div className="space-y-1.5">
                  <div className="text-base/6 font-semibold">
                    <NextLink href={`events/${subject.subject_id}`}>
                      {subject.subject_name}
                    </NextLink>
                  </div>
                  <div className="text-xs/6 text-secondary-500">
                    {subject.subject_address}
                    <span aria-hidden="true">·</span> {subject.email}
                  </div>
                  <div className="text-xs/6 text-secondary-600">
                    {subject.subject_description}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Badge
                  className="max-sm:hidden"
                  color={!!subject.subject_is_available ? "lime" : "red"}
                >
                  {!!subject.subject_is_available ? "Open" : "Closed"}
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
                    <DropdownItem href={`events/${subject.subject_id}`}>
                      View
                    </DropdownItem>
                    <DropdownItem
                      onClick={() => handleUnsuscribe(subject.subject_id)}
                    >
                      Unsuscribe
                    </DropdownItem>
                  </DropdownMenu>
                </Dropdown>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};
