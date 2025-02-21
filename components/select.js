import { cn } from "@/utils/utils";
import * as Headless from "@headlessui/react";
import { forwardRef } from "react";

export const Select = forwardRef(function Select(
  { className, multiple, ...props },
  ref
) {
  return (
    <div
      data-slot="control"
      className={cn(
        "relative flex items-center gap-1  rounded-md  ",
        "group relative block w-full",
        // Background color + shadow applied to inset pseudo element, so shadow blends with border in light mode
        "before:absolute before:inset-px before:rounded-[calc(var(--radius-lg)-1px)] before:bg-secondary before:shadow-sm",
        // Background color is moved to control and shadow is removed in dark mode so hide `before` pseudo
        "dark:before:hidden",
        // Focus ring
        "after:pointer-events-none after:absolute after:inset-0 after:rounded-lg after:ring-transparent after:ring-inset has-data-focus:after:ring-2 has-data-focus:after:ring-blue-500",
        // Disabled state
        "has-data-disabled:opacity-50 has-data-disabled:before:bg-secondary-300 has-data-disabled:before:shadow-none",
        className
      )}
    >
      <Headless.Select
        ref={ref}
        multiple={multiple}
        {...props}
        className={cn(
          "relative block w-full appearance-none rounded-md",
          // Horizontal padding
          multiple ? "px-2 sm:px-2" : "pr-2 pl-2 sm:pr-6 sm:pl-2",
          // Options (multi-select)
          "[&_optgroup]:font-semibold",
          // Typography
          "text-base/6 text-secondary-200 placeholder:text-secondary-500 sm:text-sm/6 ",
          // Background color
          "bg-secondary-900/10  p-[9px]",
          // Border
          "border data-hover:border-primary/20 border-primary-100/10 ",
          // Hide default focus styles
          "focus:outline-hidden",
          // Invalid state
          "data-invalid:border-red-500 data-invalid:data-hover:border-red-500 dark:data-invalid:border-red-600 dark:data-invalid:data-hover:border-red-600",
          // Disabled state
          "data-disabled:border-zinc-950/20 data-disabled:opacity-100  ",
          "[&_optgroup]:font-semibold"
        )}
      />
      {!multiple && (
        <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2">
          <svg
            className="size-5 stroke-zinc-500 group-has-data-disabled:stroke-zinc-600 sm:size-4  forced-colors:stroke-[CanvasText]"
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
