import { useEffect, useRef, useState } from "react";

function requested() {
  try {
    return (
      !location.hash &&
      !matchMedia("(prefers-reduced-motion: reduce)").matches &&
      !sessionStorage.getItem("inkrit-seen")
    );
  } catch {
    return false;
  }
}

// Schedule only the remaining portion of the sting. A suspended context
// is closed without queuing sounds that might play on a later interaction.
function score(context: AudioContext, elapsed: number) {
  const master = context.createGain();
  master.gain.value = 0.42;
  master.connect(context.destination);
  function tone(
    start: number,
    duration: number,
    from: number,
    to: number,
    volume: number,
    attack: number,
    type: OscillatorType = "sine",
  ) {
    const offset = Math.max(0, elapsed - start);
    if (offset >= duration) return;
    const at = context.currentTime + Math.max(0, start - elapsed);
    const end = at + duration - offset;
    const osc = context.createOscillator();
    const envelope = context.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(
      from * Math.pow(to / from, offset / duration),
      at,
    );
    osc.frequency.exponentialRampToValueAtTime(to, end);
    envelope.gain.setValueAtTime(0.0001, at);
    envelope.gain.linearRampToValueAtTime(
      volume * (1 - offset / duration),
      Math.min(end, at + attack),
    );
    envelope.gain.exponentialRampToValueAtTime(0.0001, end);
    osc.connect(envelope).connect(master);
    osc.start(at);
    osc.stop(end);
  }
  tone(0, 3.8, 39, 31, 0.24, 1.2, "triangle");
  tone(0.45, 1.35, 73, 389, 0.083, 1.07);
  tone(0.62, 1.25, 116, 659, 0.028, 1.05, "triangle");
  tone(1.54, 1.85, 115, 26, 0.68, 0.016);
  for (const f of [212, 435, 707, 1115]) {
    tone(1.55, 2.21, f, f * 0.989, 0.043, 0.02);
    tone(1.85, 1.96, f, f, 0.013, 0.01);
  }
  tone(2.6, 1.17, 75, 39, 0.23, 0.035);
}

export function useIntro() {
  const [playing, setPlaying] = useState(requested);
  const [sound, setSound] = useState(() => {
    try {
      return localStorage.getItem("inkrit-sound") === "on";
    } catch {
      return false;
    }
  });
  const audio = useRef<AudioContext | null>(null);
  const started = useRef(performance.now());
  function stop() {
    const ctx = audio.current;
    audio.current = null;
    if (ctx && ctx.state !== "closed") void ctx.close().catch(() => {});
  }
  function enable(gesture: boolean) {
    if (!window.AudioContext) return;
    try {
      const ctx = new AudioContext();
      audio.current = ctx;
      const play = () => {
        if (audio.current !== ctx) return;
        if (ctx.state !== "running") {
          stop();
          setSound(false);
          return;
        }
        setSound(true);
        if (playing) score(ctx, (performance.now() - started.current) / 1000);
        else stop();
      };
      if (gesture) void ctx.resume().then(play).catch(stop);
      else play();
    } catch {
      stop();
      setSound(false);
    }
  }
  useEffect(() => {
    try {
      const preference = localStorage.getItem("inkrit-sound");
      if (playing && preference !== "off") enable(false);
    } catch {
      /* storage may be restricted */
    }
    if (!playing) return;
    try {
      sessionStorage.setItem("inkrit-seen", "1");
    } catch {
      /* private browsing */
    }
    const finish = () => {
      stop();
      setPlaying(false);
    };
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Tab") finish();
    };
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const timer = setTimeout(finish, 3850);
    addEventListener("keydown", key);
    addEventListener("hashchange", finish);
    document.addEventListener("visibilitychange", finish);
    media.addEventListener("change", finish);
    return () => {
      stop();
      clearTimeout(timer);
      removeEventListener("keydown", key);
      removeEventListener("hashchange", finish);
      document.removeEventListener("visibilitychange", finish);
      media.removeEventListener("change", finish);
    };
  }, [playing]);
  function toggle() {
    try {
      localStorage.setItem("inkrit-sound", sound ? "off" : "on");
    } catch {
      /* session only */
    }
    if (sound) {
      stop();
      setSound(false);
    } else if (playing) enable(true);
    else setSound(true);
  }
  return { playing, sound, toggle };
}
