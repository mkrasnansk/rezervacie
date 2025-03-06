import { cn } from "@/utils/utils";
import * as Headless from "@headlessui/react";
import clsx from "clsx";
import { forwardRef } from "react";

export function InputGroup({ children, className }) {
  return (
    <span
      data-slot="control"
      className={cn(
        "relative flex items-center gap-1 bg-secondary-900/10 rounded-md border border-primary-100/10  p-1 px-2",
        className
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
    <span
      data-slot="control"
      className={clsx(
        className,
        "bg-secondary-900   px-3 rounded-lg py-2 border  border-secondary-800"
      )}
    >
      <Headless.Input
        ref={ref}
        {...props}
        className={
          cn(
            "text-base/6 text-secondary-200 placeholder:text-secondary-500",
            "focus:outline-hidden",
            className
          )
          // Date classes
        }
      />
    </span>
  );
});
