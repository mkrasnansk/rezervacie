import { cn } from "@/utils/utils";
import * as Headless from "@headlessui/react";
import { forwardRef } from "react";
import { Listbox, ListboxOption } from "./listbox";

export const Select = forwardRef(function Select(
  { className, multiple, ...props },
  ref
) {
  return (
    <div
      data-slot="control"
      className={cn(
        "relative bg-secondary-900   px-3 rounded-lg py-1.5 border  border-secondary-800 ",
        className
      )}
    >
      <Headless.Select
        ref={ref}
        multiple={multiple}
        {...props}
        className={cn(
          "text-base/6 w-full text-secondary-200 bg-transparent placeholder:text-secondary-500",
          " appearance-none ",
          
        )}
      />
      {!multiple && (
        <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2">
          <svg
            className="size-5 stroke-secondary-500 group-has-data-disabled:stroke-secondary-600 sm:size-4  forced-colors:stroke-[CanvasText]"
            viewBox="0 0 16 16"
            aria-hidden="true"
            fill="none"
          >
            <path
              d="M5.75 10.75L8 13L10.25 10.75"
              strokeWidth={1.5}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M10.25 5.25L8 3L5.75 5.25"
              strokeWidth={1.5}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      )}
    </div>
  );
});
