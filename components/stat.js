import { cn } from "@/utils/utils";
import { Badge } from "./badge";
import { Divider } from "./divider";

export function Stat({ title, value }) {
  return (
    <div>
      <Divider />
      <div className="mt-6 text-lg/6 font-medium sm:text-sm/6 text-secondary-100">
        {title}
      </div>
      <div
        className={cn(
          "mt-3 text-3xl/8 font-semibold sm:text-2xl/8",
          value > 0 ? "text-lime-500" : "text-pink-500"
        )}
      >
        {value}
      </div>
    </div>
  );
}
