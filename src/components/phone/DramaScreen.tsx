import { useState } from "react";
import { TbPlayerTrackNextFilled } from "react-icons/tb";
import ScreenTitle from "./ScreenTitle";

/** Abstract posters: moonrise, two people, an open door. */
const POSTERS = [
  <g key="moon">
    <rect width="100" height="150" className="fill-panel" />
    <circle cx="62" cy="52" r="26" className="fill-accent" />
    <path d="M0 112Q28 84 54 108T100 98V150H0Z" className="fill-strong" />
  </g>,
  <g key="pair">
    <rect width="100" height="150" className="fill-strong" />
    <circle cx="34" cy="70" r="15" className="fill-accent" />
    <path d="M8 150V118A26 26 0 0 1 60 118V150Z" className="fill-accent" />
    <circle cx="67" cy="58" r="15" className="fill-ink" />
    <path d="M41 150V106A26 26 0 0 1 93 106V150Z" className="fill-ink" />
  </g>,
  <g key="door">
    <rect width="100" height="150" className="fill-accent" />
    <path d="M32 126V56A18 18 0 0 1 68 56V126Z" className="fill-screen" />
    <path d="M32 126H68L92 150H8Z" className="fill-strong" />
    <circle cx="50" cy="88" r="6" className="fill-ink" />
    <path d="M42 126V106A8 8 0 0 1 58 106V126Z" className="fill-ink" />
  </g>,
];

/** Front, waiting on the right, leaving on the left. */
const SLOTS = [
  "z-20",
  "z-10 translate-x-[46%] rotate-[14deg] scale-[0.8]",
  "z-10 -translate-x-[46%] -rotate-[14deg] scale-[0.8]",
];

export default function DramaScreen() {
  const [front, setFront] = useState(0);
  const count = POSTERS.length;

  return (
    <div className="flex h-full flex-col px-5 pb-6 pt-7">
      <ScreenTitle name="DramaFlicks" note="Short dramas, made to swipe." />
      <div className="relative my-4 min-h-0 flex-1">
        {POSTERS.map((art, i) => (
          <svg
            key={i}
            aria-hidden
            viewBox="0 0 100 150"
            preserveAspectRatio="xMidYMid slice"
            className={`absolute inset-y-2 left-[14%] h-[calc(100%-1rem)] w-[72%] rounded-2xl transition-transform duration-500 ${SLOTS[(i - front + count) % count]}`}
          >
            {art}
          </svg>
        ))}
      </div>
      <button
        type="button"
        onClick={() => setFront((front + 1) % count)}
        className="flex min-h-11 items-center justify-center gap-2 rounded-full bg-accent text-sm font-semibold text-onaccent"
      >
        <TbPlayerTrackNextFilled aria-hidden />
        Next episode
      </button>
    </div>
  );
}
