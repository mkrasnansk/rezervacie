import { cn } from "@/utils/utils";
import { NextLink } from "./NextLink";

export function Text({ className, ...props }) {
  return (
    <p
      data-slot="text"
      {...props}
      className={cn(
        "text-base/6 text-secondary-700 sm:text-sm/6 dark:text-secondary-600",
        className
      )}
    />
  );
}

export function TextLink({ className, ...props }) {
  return (
    <NextLink
      {...props}
      className={cn(
        "text-zinc-950 underline decoration-zinc-950/50 data-hover:decoration-zinc-950 dark:text-white dark:decoration-white/50 dark:data-hover:decoration-white",
        className
      )}
    />
  );
}

export function Strong({ className, ...props }) {
  return (
    <strong
      {...props}
      className={cn("font-medium text-zinc-950 dark:text-white", className)}
    />
  );
}

export function Code({ className, ...props }) {
  return (
    <code
      {...props}
      className={cn(
        "rounded-sm border border-zinc-950/10 bg-zinc-950/[2.5%] px-0.5 text-sm font-medium text-zinc-950 sm:text-[0.8125rem] dark:border-white/20 dark:bg-white/5 dark:text-white",
        className
      )}
    />
  );
}
