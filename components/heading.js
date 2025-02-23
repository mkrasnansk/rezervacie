import { cn } from "@/utils/utils";

export function Heading({ className, level = 1, ...props }) {
  let Element = `h${level}`;

  return (
    <Element
      {...props}
      className={cn(
        "text-2xl/8 font-semibold text-secondary-100 sm:text-xl/8 ",
        className
      )}
    />
  );
}

export function Subheading({ className, level = 2, ...props }) {
  let Element = `h${level}`;

  return (
    <Element
      {...props}
      className={cn(
        "text-base/7 font-semibold text-secondary-100 sm:text-sm/6 ",
        className
      )}
    />
  );
}
