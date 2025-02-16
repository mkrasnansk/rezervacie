import React from "react";
import { Select } from "../select";
import { Heading } from "../heading";
import { Input, InputGroup } from "../input";
import { MagnifyingGlassIcon } from "@heroicons/react/16/solid";
import { Button } from "../button";

export const SearchSubject = () => {
  return (
    <div>
      <div className="flex  items-end justify-between gap-4 ">
        <div className=" w-full">
          <Heading>Subject</Heading>
          <div className="mt-4 flex justify-between gap-4">
            <div className="flex gap-4">
              <div className="flex-1">
                <InputGroup>
                  <MagnifyingGlassIcon className="size-5" />
                  <Input name="search" placeholder="Search subjects&hellip;" />
                </InputGroup>
              </div>
              <div>
                <Select name="sort_by">
                  <option value="name">Sort by name</option>
                  <option value="date">Sort by date</option>
                  <option value="status">Sort by status</option>
                </Select>
              </div>
            </div>
            <Button>Create subject</Button>
          </div>
        </div>
      </div>
    </div>
  );
};
