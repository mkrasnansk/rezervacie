import * as Headless from "@headlessui/react";
import clsx from "clsx";
import { forwardRef, useState } from "react";
import { Text } from "./text";

export const Textarea = forwardRef(function Textarea(
  { className, resizable = true, defaultValue, maxLength = 240, ...props },
  ref
) {
  const [value, setValue] = useState(!!defaultValue ? defaultValue : "");
  return (
    <div>
      <div
        data-slot="control"
        className={clsx([
          className,
          // Basic layout
          "relative block w-full",
          // Background color + shadow applied to inset pseudo element, so shadow blends with border in light mode
          "before:absolute before:inset-px before:rounded-[calc(var(--radius-lg)-1px)] before:bg-secondary before:shadow-sm",
          // Background color is moved to control and shadow is removed in dark mode so hide `before` pseudo
          "dark:before:hidden",
          // Focus ring
          "after:pointer-events-none after:absolute after:inset-0 after:rounded-lg after:ring-transparent after:ring-inset ",
          // Disabled state
          "has-data-disabled:opacity-50 has-data-disabled:before:bg-secondary-950/5 has-data-disabled:before:shadow-none",
        ])}
      >
        <Headless.Textarea
          ref={ref}
          onChange={(e) =>
            setValue(e.target.value.length < maxLength ? e.target.value : value)
          }
          value={value}
          {...props}
          className={clsx([
            // Basic layout
            "relative block h-full w-full appearance-none rounded-lg px-[calc(--spacing(3.5)-1px)] py-[calc(--spacing(2.5)-1px)] sm:px-[calc(--spacing(3)-1px)] sm:py-[calc(--spacing(1.5)-1px)]",
            // Typography
            "text-base/6 text-secondary-50 placeholder:text-secondary-100 sm:text-sm/6 ",
            // Border
            "border border-secondary-800 data-hover:border-secondary-950/20 ",
            // Background color
            "bg-secondary-900  dark:bg-secondary/5",
            // Hide default focus styles
            "focus:outline-hidden",
            // Invalid state
            "data-invalid:border-red-500 data-invalid:data-hover:border-red-500 dark:data-invalid:border-red-600 dark:data-invalid:data-hover:border-red-600",
            // Disabled state
            "disabled:border-secondary-950/20 dark:disabled:border-white/15 dark:disabled:bg-white/[2.5%] dark:data-hover:disabled:border-white/15",
            // Resizable
            resizable ? "resize-y" : "resize-none",
          ])}
        />
      </div>
      <div className="text-end w-full ">
        <Text className="text-[8px]">
          {value.length} / {maxLength}
        </Text>
      </div>
    </div>
  );
});
