import Image from "next/image";
import { useSyncExternalStore } from "react";
import photo from "@/assets/photo.jpeg";

const time = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Asia/Kolkata",
});

function subscribe(onChange: () => void) {
  const id = window.setInterval(onChange, 1000);
  return () => window.clearInterval(id);
}

export default function HomeScreen() {
  // Unknown while prerendering, so the clock fills in on the client.
  const now = useSyncExternalStore(
    subscribe,
    () => time.format(new Date()),
    () => "--:--",
  );

  return (
    <div className="flex h-full flex-col">
      <div className="relative min-h-0 flex-1 overflow-hidden rounded-b-3xl">
        <Image
          src={photo}
          alt="Yatin smiling in sunglasses, wearing an IIT Ropar T-shirt"
          fill
          preload
          sizes="272px"
          className="object-cover object-[20%_0%]"
        />
      </div>
      <div className="px-5 pb-6 pt-4">
        <p className="text-5xl font-thin tabular-nums tracking-tight">{now}</p>
        <p className="mt-1 text-sm text-muted">in Rewari, Haryana</p>
        <p className="mt-3 rounded-xl bg-panel px-3 py-2.5 text-sm leading-snug">
          Swipe or pick an icon to see the apps I&apos;ve worked on.
        </p>
      </div>
    </div>
  );
}
