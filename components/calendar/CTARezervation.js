"use client";
import React from "react";
import { Button } from "../button";
import { useSelector } from "react-redux";
import { Badge } from "../badge";

export const CTARezervation = () => {
  const choices = useSelector((state) => state.calendar.choices);
  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
      <div className="flex flex-col md:flex-row gap-8">
        <div>
          {!!choices.date ? (
            <div className="md:text-lg text-lime-500">{choices.date}</div>
          ) : (
            <Badge color="orange" className="md:text-base">
              Dátum nie je zvolený
            </Badge>
          )}
        </div>
        <div className="md:text-lg text-lime-500">
          {!!choices.time ? (
            <div>{choices.time}</div>
          ) : (
            <Badge color="orange" className="md:text-base">
              Čas nie je zvolený
            </Badge>
          )}
        </div>
      </div>
      <div>
        <Button>Rezervovať</Button>
      </div>
    </div>
  );
};
