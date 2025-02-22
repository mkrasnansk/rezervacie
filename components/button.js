import * as Headless from "@headlessui/react";
import { forwardRef } from "react";
import { NextLink } from "./NextLink";
import { cn } from "@/utils/utils";

export const Button = forwardRef(function Button(
  { color, outline, plain, className, children, ...props },
  ref
) {
  return "href" in props ? (
    <NextLink {...props} className={className} ref={ref}>
      <TouchTarget>{children}</TouchTarget>
    </NextLink>
  ) : (
    <Headless.Button
      {...props}
      className={cn(
        " cursor-pointer w-full md:w-fit py-[9px] px-2.5 rounded-md ",
        outline
          ? "border border-secondary-200 text-secondary-50"
          : "bg-secondary-200 text-secondary-950",
        className
      )}
      ref={ref}
    >
      <TouchTarget>{children}</TouchTarget>
    </Headless.Button>
  );
});

/**
 * Expand the hit area to at least 44×44px on touch devices
 */
export function TouchTarget({ children }) {
  return (
    <>
      <span
        className="absolute  top-1/2 left-1/2 size-[max(100%,2.75rem)] -translate-x-1/2 -translate-y-1/2 [@media(pointer:fine)]:hidden"
        aria-hidden="true"
      />
      {children}
    </>
  );
}
