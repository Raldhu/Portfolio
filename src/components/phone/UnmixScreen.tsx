import { useState } from "react";
import ScreenTitle from "./ScreenTitle";

const BARS = Array.from({ length: 22 }, (_, i) => i);

const STEMS = [
  { name: "Vocals", level: (i: number) => Math.abs(Math.sin(i * 0.55) * Math.cos(i * 0.21)), fill: "bg-accent" },
  { name: "Instruments", level: (i: number) => 0.45 + 0.5 * Math.abs(Math.sin(i * 1.3)), fill: "bg-muted" },
];

function Stem({ name, level, fill }: (typeof STEMS)[number]) {
  const [volume, setVolume] = useState(80);
  return (
    <div className="flex min-h-0 flex-1 flex-col rounded-2xl bg-panel p-4 pb-1.5">
      <div aria-hidden className="flex min-h-0 flex-1 items-center justify-between">
        {BARS.map((i) => (
          <span
            key={i}
            className={`w-1 rounded-full transition-[height] duration-200 ${fill}`}
            style={{ height: `${Math.max(6, level(i) * volume).toFixed(1)}%` }}
          />
        ))}
      </div>
      <label className="mt-2 text-sm font-medium">
        {name}
        <input
          type="range"
          className="slider"
          min={0}
          max={100}
          value={volume}
          onChange={(e) => setVolume(e.target.valueAsNumber)}
        />
      </label>
    </div>
  );
}

export default function UnmixScreen() {
  return (
    <div className="flex h-full flex-col gap-3 px-4 pb-5 pt-7">
      <div className="mb-2 px-1">
        <ScreenTitle name="unMix" note="Splits songs on your phone." />
      </div>
      {STEMS.map((stem) => (
        <Stem key={stem.name} {...stem} />
      ))}
    </div>
  );
}
