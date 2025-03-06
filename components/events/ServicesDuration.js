"use client";
import React, { useState } from "react";
import { Input } from "../input";
import { Button } from "../button";
import { PlusIcon } from "@heroicons/react/24/outline";

export const ServicesDuration = () => {
  const [services, setServices] = useState([]);

  const handleChangeService = (e, index) => {
    const { value } = e.target;
    const newServices = services.map((service, i) => {
      if (i === index) {
        return { ...service, name: value };
      }
      return service;
    });
    setServices(newServices);
    console.log(services);
  };
  const handleChangeDurationService = (e, index) => {
    const { value } = e.target;
    const newServices = services.map((service, i) => {
      if (i === index) {
        return { ...service, duration: value };
      }
      return service;
    });
    setServices(newServices);
  };

  return (
    <div className="flex flex-col gap-4 ">
      {services.map((service, index) => {
        return (
          <div key={index} className="flex gap-2 ">
            <div>
              <Input
                className=" h-9 max-w-[270px]"
                aria-label="service"
                name={`service-${index}`}
                type="text"
                value={service.name}
                onChange={(e) => handleChangeService(e, index)}
                placeholder="type name of service.."
              />
            </div>
            <div className="relative">
              <Input
                className=" h-9 w-[100px] appearance-none"
                aria-label="duration"
                name={`service-${index}-duration`}
                value={service.duration}
                type="number"
                onChange={(e) => handleChangeDurationService(e, index)}
              />
              <span className="absolute right-10 top-1/2 transform -translate-y-1/2 text-brand-600 ">
                min.
              </span>
            </div>
          </div>
        );
      })}
      <div className="flex justify-end mb-4">
        <Button
          className="flex gap-1 "
          onClick={() =>
            setServices([
              ...services,
              { name: "", duration: 60, indexServices: services.length },
            ])
          }
        >
          <PlusIcon className="size-5 text-brand-600" />
          <div>Add service</div>
        </Button>
      </div>
    </div>
  );
};
