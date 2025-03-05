"use client";
import React, { useState } from "react";
import { Input } from "../input";
import { Button } from "../button";
import { PlusIcon } from "@heroicons/react/24/outline";

export const ServicesDuration = () => {
  const [services, setServices] = useState([]);

  return (
    <div className="flex flex-col gap-4">
      {services.map((service, index) => {
        return (
          <div key={index} className="flex max-w-[500px] gap-2">
            <div className="max-w-[400px]">
              <Input
                className="w-[400px]"
                aria-label="service"
                name={`service-${index}`}
                type="text"
                placeholder="type name of service.."
              />
            </div>
            <div className="w-fit">
              <div className="relative">
                <Input
                  className="w-fit"
                  aria-label="duration"
                  name={`service-${index}-duration`}
                  type="number"
                  defaultValue={60}
                />
                <span className="absolute right-10 top-1/2 transform -translate-y-1/2">
                  min.
                </span>
              </div>
            </div>
          </div>
        );
      })}
      <Button
        className="flex gap-1"
        onClick={() =>
          setServices([...services, { indexServices: services.length }])
        }
      >
        <PlusIcon className="size-5 text-brand-600" />
        Add service
      </Button>
    </div>
  );
};
