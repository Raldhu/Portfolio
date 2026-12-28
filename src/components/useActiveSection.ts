import { useSyncExternalStore } from "react";

function subscribe(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  window.addEventListener("resize", onChange);
  return () => {
    window.removeEventListener("scroll", onChange);
    window.removeEventListener("resize", onChange);
  };
}

/** Id of the section being read: the last one whose top has passed 40% of the screen height. */
function getActive(ids: readonly string[]) {
  const { scrollHeight } = document.documentElement;
  // The last section is too short to ever get that high, so the end of the page counts as it.
  if (window.scrollY > 0 && window.scrollY + window.innerHeight >= scrollHeight - 2) {
    return ids[ids.length - 1];
  }
  const line = window.innerHeight * 0.4;
  let active = ids[0];
  for (const id of ids) {
    const section = document.getElementById(id);
    if (section && section.getBoundingClientRect().top <= line) active = id;
  }
  return active;
}

export function useActiveSection(ids: readonly string[]) {
  return useSyncExternalStore(
    subscribe,
    () => getActive(ids),
    () => ids[0],
  );
}
