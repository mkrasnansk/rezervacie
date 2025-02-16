import { cn } from "@/utils/utils";
import * as Headless from "@headlessui/react";
import { forwardRef } from "react";

export function InputGroup({ children }) {
  return (
    <span
      data-slot="control"
      className={cn(
        "relative flex items-center gap-1 bg-white/5 rounded-md border border-white/10 p-1 px-2"
      )}
    >
      {children}
    </span>
  );
}

const dateTypes = ["date", "datetime-local", "month", "time", "week"];

export const Input = forwardRef(function Input(
  { className, ...props },

  ref
) {
  return (
    <span data-slot="control" className={cn(className, "")}>
      <Headless.Input
        ref={ref}
        {...props}
        className={
          cn("bg-transparent", "focus:outline-hidden")
          // Date classes
        }
      />
    </span>
  );
});
