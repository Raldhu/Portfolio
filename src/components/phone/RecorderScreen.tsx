import { useEffect, useState } from "react";
import { TbPlayerRecordFilled, TbPlayerStopFilled } from "react-icons/tb";
import ScreenTitle from "./ScreenTitle";

const SOURCES = ["Device audio", "Microphone"];

export default function RecorderScreen() {
  const [source, setSource] = useState(SOURCES[0]);
  const [recording, setRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (!recording) return;
    const id = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [recording]);

  const toggle = () => {
    if (!recording) setSeconds(0);
    setRecording(!recording);
  };

  const clock = [Math.floor(seconds / 60), seconds % 60]
    .map((n) => String(n).padStart(2, "0"))
    .join(":");

  return (
    <div className="flex h-full flex-col px-5 pb-6 pt-7">
      <ScreenTitle name="Recorder" note="Records screen and sound." />
      <div className="grid min-h-0 flex-1 place-items-center">
        <div className="flex flex-col items-center gap-6">
          <p className="text-5xl font-thin tabular-nums tracking-tight">{clock}</p>
          <button
            type="button"
            onClick={toggle}
            aria-label={recording ? "Stop the demo recording" : "Start a demo recording"}
            className={`grid h-24 w-24 place-items-center bg-accent text-4xl text-onaccent transition-[border-radius] duration-300 ${recording ? "rounded-3xl" : "rounded-[3rem]"}`}
          >
            {recording ? <TbPlayerStopFilled aria-hidden /> : <TbPlayerRecordFilled aria-hidden />}
          </button>
        </div>
      </div>
      <div role="group" aria-label="Audio source" className="flex gap-1">
        {SOURCES.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={name === source}
            onClick={() => setSource(name)}
            className="min-h-11 flex-1 rounded-lg bg-panel px-1 text-sm font-medium transition-[border-radius,background-color] duration-300 aria-pressed:rounded-[1.375rem] aria-pressed:bg-accent aria-pressed:text-onaccent"
          >
            {name}
          </button>
        ))}
      </div>
    </div>
  );
}
