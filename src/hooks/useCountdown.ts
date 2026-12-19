import { useEffect, useState } from "react";
import { festival } from "../config/festival";

export function remaining(now: number) {
  const seconds = Math.max(
    0,
    Math.ceil((Date.parse(festival.start) - now) / 1000),
  );
  return {
    ended: now > Date.parse(festival.end),
    live: !seconds,
    units: [
      Math.floor(seconds / 86400),
      Math.floor(seconds / 3600) % 24,
      Math.floor(seconds / 60) % 60,
      seconds % 60,
    ],
  };
}

export function useCountdown() {
  const [time, setTime] = useState(() => remaining(Date.now()));
  useEffect(() => {
    let handle: number;
    function refresh() {
      window.clearTimeout(handle);
      if (document.hidden) return;
      const now = Date.now();
      setTime(remaining(now));
      handle = window.setTimeout(refresh, 1000 - (now % 1000));
    }
    refresh();
    document.addEventListener("visibilitychange", refresh);
    window.addEventListener("pageshow", refresh);
    return () => {
      window.clearTimeout(handle);
      document.removeEventListener("visibilitychange", refresh);
      window.removeEventListener("pageshow", refresh);
    };
  }, []);
  return time;
}
