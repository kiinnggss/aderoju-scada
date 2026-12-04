import { useState } from "react";
import { BatteryCharging, Cpu, Home, Sun, UtilityPole } from "lucide-react";

type ScadaMode = "peak-solar" | "night-outage" | "hybrid-boost" | "float-full";

interface ModeSpec {
  label: string;
  pvKw: string;
  pvActive: boolean;
  gridKw: string;
  gridStatus: string;
  gridActive: boolean;
  battKw: string;
  battSoc: string;
  battVoltage: string;
  battDir: "charging" | "discharging" | "idle";
  loadKw: string;
  freq: string;
  note: string;
}

const MODES: Record<ScadaMode, ModeSpec> = {
  "peak-solar": {
    label: "Midday Solar Peak",
    pvKw: "5.8 kW",
    pvActive: true,
    gridKw: "0.0 kW",
    gridStatus: "STANDBY",
    gridActive: false,
    battKw: "+3.5 kW",
    battSoc: "84%",
    battVoltage: "53.4V",
    battDir: "charging",
    loadKw: "2.1 kW",
    freq: "50.0 Hz",
    note: "PV array carries full house load while recharging LiFePO4 bank at 65A.",
  },
  "night-outage": {
    label: "Grid Outage · Night AC",
    pvKw: "0.0 kW",
    pvActive: false,
    gridKw: "0.0 kW",
    gridStatus: "OFFLINE",
    gridActive: false,
    battKw: "-2.8 kW",
    battSoc: "62%",
    battVoltage: "51.8V",
    battDir: "discharging",
    loadKw: "2.6 kW",
    freq: "50.0 Hz",
    note: "Zero-dropout 10ms UPS transfer. Two 1.5 HP inverter ACs & freezer running silently on LiFePO4.",
  },
  "hybrid-boost": {
    label: "Cloudy + Heavy Load",
    pvKw: "1.6 kW",
    pvActive: true,
    gridKw: "2.1 kW",
    gridStatus: "BLENDING",
    gridActive: true,
    battKw: "0.0 kW",
    battSoc: "91%",
    battVoltage: "53.1V",
    battDir: "idle",
    loadKw: "3.5 kW",
    freq: "50.0 Hz",
    note: "Hybrid inverter blends rooftop solar with grid supply to protect battery reserve.",
  },
  "float-full": {
    label: "100% Full · Float",
    pvKw: "2.2 kW",
    pvActive: true,
    gridKw: "0.0 kW",
    gridStatus: "ISOLATED",
    gridActive: false,
    battKw: "0.0 kW",
    battSoc: "100%",
    battVoltage: "54.0V",
    battDir: "idle",
    loadKw: "2.1 kW",
    freq: "50.0 Hz",
    note: "Closed-loop BMS holds float voltage at 54.0V while PV matches live AC demand.",
  },
};

export function LiveScadaDiagram() {
  const [mode, setMode] = useState<ScadaMode>("peak-solar");
  const m = MODES[mode];

  return (
    <div className="rounded-2xl border border-slate-800 bg-[#0A0E14] overflow-hidden shadow-2xl">
      <div className="border-b border-slate-800 px-4 py-3 flex flex-wrap items-center justify-between gap-3 bg-[#0D1219]">
        <div className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-wider text-emerald-400">
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          LIVE HYBRID POWER-FLOW · {m.freq}
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(Object.keys(MODES) as ScadaMode[]).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setMode(k)}
              className={`rounded px-2.5 py-1 font-mono text-[10px] transition cursor-pointer ${
                mode === k
                  ? "bg-emerald-500 text-slate-950 font-semibold"
                  : "border border-slate-800 bg-slate-900/80 text-slate-400 hover:text-white"
              }`}
            >
              {MODES[k].label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-5 sm:p-6 scada-grid">
        <div className="relative mx-auto max-w-xl">
          {/* SVG Power-Flow Bus Lines */}
          <svg
            viewBox="0 0 560 280"
            className="w-full h-auto"
            aria-label="Live hybrid solar power flow schematic"
          >
            {/* PV -> Inverter */}
            <line x1="125" y1="68" x2="235" y2="128" stroke="#1E293B" strokeWidth="3" />
            {m.pvActive && (
              <line
                x1="125"
                y1="68"
                x2="235"
                y2="128"
                stroke="#F59E0B"
                strokeWidth="3"
                strokeDasharray="8 16"
                className="flow-forward"
              />
            )}

            {/* Grid -> Inverter */}
            <line x1="125" y1="212" x2="235" y2="152" stroke="#1E293B" strokeWidth="3" />
            {m.gridActive && (
              <line
                x1="125"
                y1="212"
                x2="235"
                y2="152"
                stroke="#38BDF8"
                strokeWidth="3"
                strokeDasharray="8 16"
                className="flow-forward"
              />
            )}

            {/* Inverter <-> Battery */}
            <line x1="325" y1="152" x2="435" y2="212" stroke="#1E293B" strokeWidth="3" />
            {m.battDir !== "idle" && (
              <line
                x1="325"
                y1="152"
                x2="435"
                y2="212"
                stroke={m.battDir === "charging" ? "#10B981" : "#F59E0B"}
                strokeWidth="3"
                strokeDasharray="8 16"
                className={m.battDir === "charging" ? "flow-forward" : "flow-reverse"}
              />
            )}

            {/* Inverter -> Critical Loads */}
            <line x1="325" y1="128" x2="435" y2="68" stroke="#1E293B" strokeWidth="3" />
            <line
              x1="325"
              y1="128"
              x2="435"
              y2="68"
              stroke="#10B981"
              strokeWidth="3"
              strokeDasharray="8 16"
              className="flow-forward"
            />
          </svg>

          {/* 5 Positioned Telemetry Nodes over SVG */}
          <div className="grid grid-cols-3 gap-3 -mt-[255px] sm:-mt-[272px] relative z-10 min-h-[245px]">
            {/* Left Column: PV + Grid */}
            <div className="flex flex-col justify-between gap-4">
              <div
                className={`rounded-xl border p-3 bg-[#090D12]/95 transition ${
                  m.pvActive ? "border-amber-500/60" : "border-slate-800"
                }`}
              >
                <div className="flex items-center gap-1.5 text-amber-400 font-mono text-[10px]">
                  <Sun className="h-3.5 w-3.5" />
                  PV ARRAY
                </div>
                <p className="font-mono text-base sm:text-lg font-bold text-white mt-1">
                  {m.pvKw}
                </p>
                <p className="font-mono text-[9.5px] text-slate-400">6.6 kWp MPPT</p>
              </div>

              <div
                className={`rounded-xl border p-3 bg-[#090D12]/95 transition ${
                  m.gridActive ? "border-sky-500/60" : "border-slate-800"
                }`}
              >
                <div className="flex items-center gap-1.5 text-sky-400 font-mono text-[10px]">
                  <UtilityPole className="h-3.5 w-3.5" />
                  GRID
                </div>
                <p className="font-mono text-base sm:text-lg font-bold text-white mt-1">
                  {m.gridKw}
                </p>
                <p className="font-mono text-[9.5px] text-slate-400">{m.gridStatus}</p>
              </div>
            </div>

            {/* Center Column: Hybrid Inverter */}
            <div className="flex items-center justify-center">
              <div className="w-full rounded-xl border border-emerald-500/60 bg-[#0B1218]/95 p-3.5 text-center shadow-[0_0_24px_rgba(16,185,129,0.14)]">
                <Cpu className="h-5 w-5 text-emerald-400 mx-auto mb-1" />
                <p className="font-mono text-[10px] uppercase text-emerald-400">
                  10 kVA Hybrid
                </p>
                <p className="font-mono text-xs font-bold text-white mt-0.5">230V AC</p>
                <p className="font-mono text-[9.5px] text-slate-400">{m.freq}</p>
              </div>
            </div>

            {/* Right Column: Loads + Battery */}
            <div className="flex flex-col justify-between gap-4">
              <div className="rounded-xl border border-emerald-500/50 p-3 bg-[#090D12]/95">
                <div className="flex items-center gap-1.5 text-emerald-400 font-mono text-[10px]">
                  <Home className="h-3.5 w-3.5" />
                  AC LOADS
                </div>
                <p className="font-mono text-base sm:text-lg font-bold text-white mt-1">
                  {m.loadKw}
                </p>
                <p className="font-mono text-[9.5px] text-slate-400">PROTECTED BUS</p>
              </div>

              <div
                className={`rounded-xl border p-3 bg-[#090D12]/95 transition ${
                  m.battDir === "charging"
                    ? "border-emerald-500/60"
                    : m.battDir === "discharging"
                      ? "border-amber-500/60"
                      : "border-slate-800"
                }`}
              >
                <div className="flex items-center justify-between text-emerald-400 font-mono text-[10px]">
                  <span className="inline-flex items-center gap-1">
                    <BatteryCharging className="h-3.5 w-3.5" />
                    LiFePO4
                  </span>
                  <span className="text-white font-semibold">{m.battSoc}</span>
                </div>
                <p className="font-mono text-base sm:text-lg font-bold text-white mt-1">
                  {m.battKw}
                </p>
                <p className="font-mono text-[9.5px] text-slate-400">
                  {m.battVoltage} · {m.battDir.toUpperCase()}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-5 rounded-lg border border-slate-800 bg-[#070A0F] px-3.5 py-2.5 font-mono text-[11px] text-slate-300">
          <span className="text-emerald-400 mr-2">STATUS:</span>
          {m.note}
        </div>
      </div>
    </div>
  );
}
