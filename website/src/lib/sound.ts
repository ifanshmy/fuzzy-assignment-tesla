// Tiny Web Audio synth for UI sound effects. No audio files.
// The context is created on the first user gesture (browser autoplay rules).

type Listener = (on: boolean) => void;

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let enabled = true;
let lastSlide = 0;
const listeners = new Set<Listener>();

if (typeof window !== "undefined") {
  enabled = localStorage.getItem("fis-sound") !== "off";
}

function audio(): AudioContext | null {
  if (!enabled || typeof window === "undefined") return null;
  if (!ctx) {
    try {
      ctx = new AudioContext();
      master = ctx.createGain();
      master.gain.value = 0.5;
      master.connect(ctx.destination);
    } catch {
      return null;
    }
  }
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

function blip(freq: number, dur: number, type: OscillatorType, gain: number, glideTo?: number) {
  const ac = audio();
  if (!ac || !master) return;
  const t = ac.currentTime;
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  if (glideTo) osc.frequency.exponentialRampToValueAtTime(glideTo, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + 0.006);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(g).connect(master);
  osc.start(t);
  osc.stop(t + dur + 0.02);
}

export const sound = {
  get on() {
    return enabled;
  },
  set(on: boolean) {
    enabled = on;
    localStorage.setItem("fis-sound", on ? "on" : "off");
    if (on) blip(660, 0.12, "sine", 0.08, 990);
    listeners.forEach((l) => l(on));
  },
  subscribe(l: Listener) {
    listeners.add(l);
    return () => void listeners.delete(l);
  },
  /** soft tick on hover */
  hover() {
    blip(2200, 0.035, "sine", 0.025);
  },
  /** confirm click */
  click() {
    blip(520, 0.09, "triangle", 0.07, 360);
  },
  /** slider movement; pitch follows the steering angle (0-45 deg) */
  slide(angle: number) {
    const now = performance.now();
    if (now - lastSlide < 45) return;
    lastSlide = now;
    blip(220 + angle * 14, 0.05, "sine", 0.04);
  },
  /** short rising chord when the simulation is engaged */
  engage() {
    blip(392, 0.25, "sine", 0.05, 523);
    setTimeout(() => blip(523, 0.3, "sine", 0.04, 784), 70);
  },
  /** quiet letter tick for scrambling text */
  letter() {
    blip(1400 + Math.random() * 800, 0.02, "square", 0.008);
  },
};
