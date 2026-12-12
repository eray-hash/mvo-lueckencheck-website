import { useEffect, useState } from "react";
import { STICHTAG } from "../config";

export interface Rest {
  past: boolean;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calc(): Rest {
  const ms = STICHTAG.getTime() - Date.now();
  if (ms <= 0) return { past: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  const s = Math.floor(ms / 1000);
  return {
    past: false,
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
  };
}

/** Restzeit bis zum Geltungsbeginn, sekündlich aktualisiert. */
export function useCountdown(): Rest {
  const [rest, setRest] = useState(calc);
  useEffect(() => {
    const t = window.setInterval(() => setRest(calc()), 1000);
    return () => window.clearInterval(t);
  }, []);
  return rest;
}

const pad = (n: number) => String(n).padStart(2, "0");
export const clock = (r: Rest) => `${pad(r.hours)}:${pad(r.minutes)}:${pad(r.seconds)}`;
