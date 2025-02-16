import * as Headless from "@headlessui/react";
import { forwardRef } from "react";
import Link from "next/link";

export const NextLink = forwardRef(function NLink(props, ref) {
  return (
    <Headless.DataInteractive>
      <Link {...props} ref={ref} />
    </Headless.DataInteractive>
  );
});
