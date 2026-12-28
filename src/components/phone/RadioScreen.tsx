import { useState } from "react";
import ScreenTitle from "./ScreenTitle";

const MIN = 88;
const MAX = 108;
const TICKS = Array.from({ length: (MAX - MIN) * 2 + 1 }, (_, i) => MIN + i / 2);
/** Degrees the dial turns per MHz. */
const SPREAD = 9;

export default function RadioScreen() {
  const [frequency, setFrequency] = useState(98.5);

  return (
    <div className="flex h-full flex-col px-5 pb-6 pt-7">
      <ScreenTitle name="Radio FM" note="Radio and podcasts in the car." />
      <div className="relative -mx-5 my-3 min-h-0 flex-1 overflow-hidden">
        <svg aria-hidden viewBox="0 0 300 370" className="absolute inset-0 h-full w-full overflow-visible">
          <circle cx="150" cy="190" r="172" className="fill-panel" />
          <g
            className="transition-transform duration-300"
            style={{
              transform: `rotate(${(MIN - frequency) * SPREAD}deg)`,
              transformOrigin: "150px 190px",
            }}
          >
            {TICKS.map((mhz) => (
              <line
                key={mhz}
                x1="150"
                x2="150"
                y1="30"
                y2={Number.isInteger(mhz) ? 58 : 44}
                transform={`rotate(${(mhz - MIN) * SPREAD} 150 190)`}
                strokeWidth="4"
                strokeLinecap="round"
                className="stroke-muted"
              />
            ))}
          </g>
          <line x1="150" x2="150" y1="22" y2="78" strokeWidth="8" strokeLinecap="round" className="stroke-accent" />
        </svg>
        <p className="absolute inset-x-0 top-[42%] text-center">
          <span className="text-5xl font-light tabular-nums tracking-tight">{frequency.toFixed(1)}</span>
          <span className="mt-1 block text-sm text-muted">MHz</span>
        </p>
      </div>
      <label className="text-sm font-medium">
        Tune
        <input
          type="range"
          className="slider"
          min={MIN}
          max={MAX}
          step={0.1}
          value={frequency}
          onChange={(e) => setFrequency(e.target.valueAsNumber)}
        />
      </label>
    </div>
  );
}
