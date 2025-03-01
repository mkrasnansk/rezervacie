"use client";
import React from "react";
import { Subheading } from "./heading";
import { Text } from "./text";

export const DescriptionFormFieldSection = ({ heading, description }) => {
  return (
    <div className="space-y-1">
      <Subheading>{heading}</Subheading>
      <Text>{description}</Text>
    </div>
  );
};
