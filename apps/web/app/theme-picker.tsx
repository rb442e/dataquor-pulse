"use client";

import { Monitor, Moon, Sun } from "lucide-react";

const choices = { System: Monitor, Light: Sun, Dark: Moon };

export function ThemePicker({ initial }: { initial: keyof typeof choices }) {
  return (
    <fieldset className="flex">
      <legend className="sr-only">Color theme</legend>
      {Object.entries(choices).map(([theme, Icon]) => (
        <label
          key={theme}
          title={theme}
          className="relative grid place-items-center"
        >
          <input
            type="radio"
            name="theme"
            value={theme}
            aria-label={theme}
            defaultChecked={theme === initial}
            onChange={() => {
              document.cookie = `theme=${theme}; Path=/; Max-Age=31536000; SameSite=Lax`;
            }}
            className="absolute inset-0 size-full cursor-pointer opacity-0"
          />
          <Icon aria-hidden size={16} />
        </label>
      ))}
    </fieldset>
  );
}
