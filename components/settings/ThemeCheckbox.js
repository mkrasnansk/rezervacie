"use client";
import { useTheme } from "next-themes";
import React, { useState } from "react";
import { Checkbox, CheckboxField } from "@/components/checkbox";
import { Label } from "@/components/fieldset";

export const ThemeCheckbox = () => {
  const { setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(
    resolvedTheme === "light" ? true : false
  );

  const handleToggleTheme = (e) => {
    setMounted(!mounted);
    setTheme(mounted ? "dark" : "light");
  };

  return (
    <div>
      <CheckboxField>
        <Checkbox
          className="dark:stroke-lime-300 shadow rounded"
          name="available"
          onChange={handleToggleTheme}
          defaultChecked={mounted}
        />
        <Label>Enable dark mode</Label>
      </CheckboxField>
    </div>
  );
};
