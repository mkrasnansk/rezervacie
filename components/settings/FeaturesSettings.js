"use client";
import { Checkbox, CheckboxField } from "@/components/checkbox";
import { Label } from "@/components/fieldset";
import { Divider } from "@/components/divider";
import { Subheading } from "@/components/heading";
import { Text } from "@/components/text";

import { ThemeCheckbox } from "./ThemeCheckbox";

export const FeaturesSettings = () => {
  return (
    <div>
      <Divider className="my-10" soft />
      <section className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
        <div className="space-y-1">
          <Subheading>Dark mode</Subheading>
          <Text>
            Zapnutim tmaveho rezimu zmenite vzhled aplikace na tmavy rezim. Ak
            mate tvavy rezim aj ked je vypnuty, zmenite si nastavenia v
            prehliadaci.
          </Text>
        </div>
        <div className="space-y-4">
          <ThemeCheckbox />
        </div>
      </section>
      <Divider className="my-10" soft />
      <section className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
        <div className="space-y-1">
          <Subheading>Dark mode</Subheading>
          <Text>
            Zapnutim tmaveho rezimu zmenite vzhled aplikace na tmavy rezim. Ak
            mate tvavy rezim aj ked je vypnuty, zmenite si nastavenia v
            prehliadaci.
          </Text>
        </div>
        <div className="space-y-4">
          <ThemeCheckbox />
        </div>
      </section>
    </div>
  );
};
