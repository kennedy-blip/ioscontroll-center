import { useMemo, useState } from "react";

type ToggleKey = "airplane" | "cellular" | "wifi" | "bluetooth";

function Icon({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
      {children}
    </svg>
  );
}

const tracks = ["Airglow", "Night Transit", "Falling Static", "Harborline"];

export function App() {
  const [toggles, setToggles] = useState<Record<ToggleKey, boolean>>({
    airplane: false,
    cellular: true,
    wifi: true,
    bluetooth: true,
  });
  const [brightness, setBrightness] = useState(72);
  const [volume, setVolume] = useState(38);
  const [playing, setPlaying] = useState(true);
  const [trackIndex, setTrackIndex] = useState(0);
  const [expandedModule, setExpandedModule] = useState<string | null>(null);

  const currentTrack = tracks[trackIndex];

  const toggleButtonClass = (isOn: boolean, accent: string) =>
    `group flex h-16 w-16 items-center justify-center rounded-2xl border transition-all duration-300 ${
      isOn
        ? `${accent} border-white/60 text-white shadow-[0_10px_30px_rgba(40,80,120,0.35)]`
        : "border-white/30 bg-white/25 text-slate-100"
    }`;

  const sliderFill = useMemo(
    () => ({
      brightness: `${brightness}%`,
      volume: `${volume}%`,
    }),
    [brightness, volume]
  );

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_15%_15%,#f8d89d_0%,transparent_35%),radial-gradient(circle_at_85%_30%,#9fd3d5_0%,transparent_40%),radial-gradient(circle_at_50%_80%,#f6bcb1_0%,transparent_45%),linear-gradient(135deg,#27455a_0%,#1e3148_45%,#192534_100%)] px-4 py-10">
      <div className="pointer-events-none absolute -left-20 top-10 h-72 w-72 rounded-full bg-cyan-100/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-8 h-80 w-80 rounded-full bg-amber-200/20 blur-3xl" />

      <main className="cc-reveal relative w-full max-w-sm rounded-[2.1rem] border border-white/35 bg-white/15 p-4 text-white shadow-[0_18px_80px_rgba(8,18,32,0.5)] backdrop-blur-3xl">
        <div className="mb-4 flex items-center justify-between px-2 text-[11px] font-medium tracking-[0.16em] text-white/70 uppercase">
          <span>Control Center</span>
          <span>5G • 86%</span>
        </div>

        <section className="grid grid-cols-[1.15fr_0.85fr] gap-3">
          <div className="rounded-3xl border border-white/20 bg-black/20 p-3 cc-reveal" style={{ animationDelay: "60ms" }}>
            <div className="grid grid-cols-2 gap-2">
              <button onClick={() => setToggles((s) => ({ ...s, airplane: !s.airplane }))} className={toggleButtonClass(toggles.airplane, "bg-orange-400/85")}> 
                <Icon>
                  <path d="M10 14 4 20" />
                  <path d="M2 22l7-2 3-5 8-5a1 1 0 0 0 0-2l-8-5-3-5-7-2 6 6-1 4 3 3 4-1 6 6Z" />
                </Icon>
              </button>
              <button onClick={() => setToggles((s) => ({ ...s, cellular: !s.cellular }))} className={toggleButtonClass(toggles.cellular, "bg-emerald-400/80")}>
                <Icon>
                  <path d="M4 20v-3" />
                  <path d="M9 20v-6" />
                  <path d="M14 20v-9" />
                  <path d="M19 20V8" />
                </Icon>
              </button>
              <button onClick={() => setToggles((s) => ({ ...s, wifi: !s.wifi }))} className={toggleButtonClass(toggles.wifi, "bg-sky-500/85")}>
                <Icon>
                  <path d="M2 8a17 17 0 0 1 20 0" />
                  <path d="M5 12a12 12 0 0 1 14 0" />
                  <path d="M8.5 16a7 7 0 0 1 7 0" />
                  <circle cx="12" cy="19" r="1" fill="currentColor" stroke="none" />
                </Icon>
              </button>
              <button onClick={() => setToggles((s) => ({ ...s, bluetooth: !s.bluetooth }))} className={toggleButtonClass(toggles.bluetooth, "bg-blue-500/85")}>
                <Icon>
                  <path d="m8 7 8 10-4 3V4l4 3-8 10" />
                </Icon>
              </button>
            </div>
          </div>

          <article className="cc-reveal rounded-3xl border border-white/20 bg-black/30 p-3" style={{ animationDelay: "120ms" }}>
            <p className="text-[10px] tracking-[0.2em] text-white/60 uppercase">Now Playing</p>
            <div className="mt-2 flex items-center gap-3">
              <div className="h-12 w-12 rounded-xl bg-[conic-gradient(from_35deg,#f9b86f,#9fd4e1,#dca6a0,#f9b86f)] p-0.5">
                <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-slate-900/70 text-[9px] font-semibold">AL</div>
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">{currentTrack}</p>
                <p className="truncate text-xs text-white/60">Nocturne System</p>
              </div>
            </div>
            <div className="mt-3 flex items-center gap-2">
              <button
                onClick={() => setTrackIndex((i) => (i - 1 + tracks.length) % tracks.length)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 hover:bg-white/25"
              >
                <Icon>
                  <path d="m15 6-6 6 6 6" />
                </Icon>
              </button>
              <button
                onClick={() => setPlaying((p) => !p)}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-slate-800 hover:bg-white"
              >
                {playing ? (
                  <Icon>
                    <path d="M10 8v8" />
                    <path d="M14 8v8" />
                  </Icon>
                ) : (
                  <Icon>
                    <path d="m10 8 6 4-6 4Z" fill="currentColor" stroke="none" />
                  </Icon>
                )}
              </button>
              <button
                onClick={() => setTrackIndex((i) => (i + 1) % tracks.length)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 hover:bg-white/25"
              >
                <Icon>
                  <path d="m9 6 6 6-6 6" />
                </Icon>
              </button>
            </div>
          </article>
        </section>

        <section className="mt-3 grid grid-cols-2 gap-3">
          <div className="cc-reveal rounded-3xl border border-white/20 bg-black/25 px-4 py-3" style={{ animationDelay: "180ms" }}>
            <div className="mb-3 flex items-center justify-between text-xs text-white/70">
              <span>Brightness</span>
              <span>{brightness}%</span>
            </div>
            <input
              aria-label="Brightness"
              type="range"
              min={0}
              max={100}
              value={brightness}
              onChange={(e) => setBrightness(Number(e.target.value))}
              className="vertical-slider"
              style={{ ["--fill" as string]: sliderFill.brightness }}
            />
          </div>

          <div className="cc-reveal rounded-3xl border border-white/20 bg-black/25 px-4 py-3" style={{ animationDelay: "220ms" }}>
            <div className="mb-3 flex items-center justify-between text-xs text-white/70">
              <span>Volume</span>
              <span>{volume}%</span>
            </div>
            <input
              aria-label="Volume"
              type="range"
              min={0}
              max={100}
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              className="vertical-slider"
              style={{ ["--fill" as string]: sliderFill.volume }}
            />
          </div>
        </section>

        <section className="mt-3 grid grid-cols-2 gap-3">
          {[
            {
              id: "focus",
              title: "Focus",
              subtitle: "Work until 18:00",
              bg: "from-indigo-300/40 to-blue-500/30",
              detail: "Notifications silenced. Tap to change mode.",
            },
            {
              id: "mirror",
              title: "Screen Mirroring",
              subtitle: "Living Room TV",
              bg: "from-cyan-300/40 to-sky-500/30",
              detail: "Casting in 4K HDR. Swipe down to disconnect.",
            },
            {
              id: "timer",
              title: "Timer",
              subtitle: "11:42 remaining",
              bg: "from-amber-300/40 to-orange-500/30",
              detail: "Quick actions: +1 min, pause, or stop.",
            },
            {
              id: "camera",
              title: "Camera",
              subtitle: "Portrait ready",
              bg: "from-rose-300/40 to-pink-500/30",
              detail: "Launch camera with night tone profile.",
            },
          ].map((module, index) => {
            const expanded = expandedModule === module.id;
            return (
              <button
                key={module.id}
                onClick={() => setExpandedModule((current) => (current === module.id ? null : module.id))}
                className={`cc-reveal overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br ${module.bg} p-3 text-left transition-all duration-300 ${expanded ? "col-span-2" : ""}`}
                style={{ animationDelay: `${260 + index * 40}ms` }}
              >
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/70">{module.title}</p>
                <p className="mt-1 text-sm font-medium text-white">{module.subtitle}</p>
                <div className={`grid transition-all duration-300 ${expanded ? "mt-2 grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                  <p className="overflow-hidden text-xs text-white/75">{module.detail}</p>
                </div>
              </button>
            );
          })}
        </section>
      </main>
    </div>
  );
}
