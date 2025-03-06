"use client";
import React from "react";
import { Button } from "../button";
import { Badge } from "../badge";

export const ServicesButtonList = ({ services }) => {
  return (
    <div className="flex flex-col gap-4">
      {services.map((service, index) => (
        <div
          key={service.name + index}
          className="flex items-center justify-between"
        >
          <Button
            type="button"
            className="flex gap-4 min-w-[150px] bg-transparent border border-secondary-900 text-secondary-300 text-xs/6 justify-between"
          >
            <div className="max-w-[100px] ">{service.name}</div>
            <Badge color="secondary">
              <div className="text-brand-500">{service.duration}</div>
            </Badge>
          </Button>
        </div>
      ))}
    </div>
  );
};
