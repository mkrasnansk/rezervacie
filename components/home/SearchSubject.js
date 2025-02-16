import React from "react";
import { Select } from "../select";
import { Heading } from "../heading";
import { Input, InputGroup } from "../input";
import { MagnifyingGlassIcon } from "@heroicons/react/16/solid";
import { Button } from "../button";

export const SearchSubject = () => {
  return (
    <>
      <Heading>Subject</Heading>
      <div className="mt-4 flex flex-row justify-between ">
        <div className="flex flex-row gap-4">
          <div>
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
        <div>
          <Button>Create subject</Button>
        </div>
      </div>
    </>
  );
};
