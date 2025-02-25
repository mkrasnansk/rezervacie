"use client";
import React from "react";
import * as HIcons from "@heroicons/react/24/outline";
import * as HIconsSolid from "@heroicons/react/24/solid";
import { cn } from "@/utils/utils";

export const TheIcon = ({
  icon = "ExclamationCircleIcon",
  type = "outline",
  className,
}) => {
  const { ...icons } = type === "outline" ? HIcons : HIconsSolid;
  const TheIcon = icon && icons[icon];

  return <TheIcon className={cn("w-5 h-5", className)} aria-hidden="true" />;
};
