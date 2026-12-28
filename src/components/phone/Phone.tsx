"use client";

import { useEffect, useRef, useState, type ComponentType } from "react";
import { APP_ICONS } from "@/components/appIcons";
import type { ScreenId } from "@/types";
import DramaScreen from "./DramaScreen";
import HomeScreen from "./HomeScreen";
import RadioScreen from "./RadioScreen";
import RecorderScreen from "./RecorderScreen";
import UnmixScreen from "./UnmixScreen";

const SCREENS: { id: ScreenId; label: string; Screen: ComponentType }[] = [
  { id: "home", label: "Home", Screen: HomeScreen },
  { id: "dramaflicks", label: "DramaFlicks", Screen: DramaScreen },
  { id: "radio", label: "Radio FM", Screen: RadioScreen },
  { id: "unmix", label: "unMix", Screen: UnmixScreen },
  { id: "recorder", label: "Screen Recorder", Screen: RecorderScreen },
];

export default function Phone() {
  const [active, setActive] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const settle = useRef<number>(undefined);

  useEffect(() => () => window.clearTimeout(settle.current), []);

  const open = (index: number) => {
    const el = track.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: index * el.clientWidth, behavior: reduced ? "auto" : "smooth" });
    setActive(index);
  };

  // Swiping: wait for the scroll to come to rest before switching.
  const handleScroll = () => {
    window.clearTimeout(settle.current);
    settle.current = window.setTimeout(() => {
      const el = track.current;
      if (el) setActive(Math.round(el.scrollLeft / el.clientWidth));
    }, 120);
  };

  return (
    <div
      role="group"
      aria-label="Phone showing apps Yatin has worked on"
      className="flex flex-col-reverse items-center justify-center gap-6 lg:flex-row-reverse"
    >
      <div className="w-full max-w-[17rem] rounded-[2.5rem] border-4 border-[#6E6F9B] bg-neutral-950 p-1.5">
        <div
          ref={track}
          onScroll={handleScroll}
          className="no-scrollbar flex aspect-[9/18] snap-x snap-mandatory overflow-x-auto overflow-y-hidden rounded-[1.9rem]"
        >
          {SCREENS.map(({ id, label, Screen }, index) => (
            <div
              key={id}
              data-palette={id}
              role="group"
              aria-label={label}
              inert={index !== active}
              className="h-full w-full shrink-0 snap-center snap-always overflow-hidden bg-screen text-ink"
            >
              <Screen />
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-1.5 sm:gap-3 lg:flex-col">
        {SCREENS.map(({ id, label }, index) => {
          const Icon = APP_ICONS[id];
          return (
          <button
            key={id}
            type="button"
            data-palette={id}
            onClick={() => open(index)}
            aria-label={`Show ${label}`}
            aria-pressed={index === active}
            title={label}
            className="grid h-11 w-11 place-items-center rounded-xl border-2 border-neutral-800 text-2xl text-accent transition hover:scale-110 aria-pressed:border-accent sm:h-12 sm:w-12"
          >
            <Icon aria-hidden />
          </button>
          );
        })}
      </div>
    </div>
  );
}
