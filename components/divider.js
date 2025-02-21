import clsx from "clsx";

export function Divider({ soft = false, className, ...props }) {
  return (
    <hr
      role="presentation"
      {...props}
      className={clsx(
        "w-full border-t",
        soft && "border-secondary-50/5 ",
        !soft && "border-secondary-50/10 ",
        className
      )}
    />
  );
}
