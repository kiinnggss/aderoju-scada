import { useState } from "react";
import { AlertTriangle, CheckCircle2, ShieldAlert, ShieldCheck, Zap } from "lucide-react";

type FaultTest = "normal" | "surge" | "earth" | "dropout";

const FAULTS: Record<
  FaultTest,
  {
    label: string;
    voltage: string;
    device: string;
    responseTime: string;
    status: "SAFE" | "PROTECTED";
    detail: string;
  }
> = {
  normal: {
    label: "Normal Grid (230V)",
    voltage: "230.4 V · 50.0 Hz",
    device: "All Breakers Closed · Earth < 1.5 Ω",
    responseTime: "CONTINUOUS",
    status: "SAFE",
    detail:
      "Clean sine wave across balanced phases with active voltage monitoring and verified copper earth pit.",
  },
  surge: {
    label: "Grid Surge (285V)",
    voltage: "285 V -> CLAMPED",
    device: "Class-II 40kA SPD + AVS Relay",
    responseTime: "< 25 ns clamp",
    status: "PROTECTED",
    detail:
      "Surge arrestor shunts transient spike to earth while the voltage guard isolates the AC input before inverter MOSFETs see stress.",
  },
  earth: {
    label: "Earth Leakage (30mA)",
    voltage: "0 V ISOLATED",
    device: "30mA RCBO Circuit Breaker",
    responseTime: "18 ms trip",
    status: "PROTECTED",
    detail:
      "Only the faulty branch circuit trips immediately, keeping the rest of the building energized and preventing electric shock.",
  },
  dropout: {
    label: "Utility Blackout",
    voltage: "230.0 V UPS LOCK",
    device: "Hybrid Inverter Static Transfer",
    responseTime: "10 ms transfer",
    status: "PROTECTED",
    detail:
      "Sub-cycle switchover keeps desktop PCs, routers, and medical laboratory analyzers running without rebooting.",
  },
};

export function ProtectionSimulator() {
  const [fault, setFault] = useState<FaultTest>("normal");
  const f = FAULTS[fault];

  return (
    <div className="rounded-2xl border border-slate-800 bg-[#0A0E14] overflow-hidden">
      <div className="border-b border-slate-800 px-6 py-4 flex flex-wrap items-center justify-between gap-4 bg-[#0D1219]">
        <div className="flex items-center gap-2.5">
          <ShieldAlert className="h-5 w-5 text-amber-400" />
          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-amber-400">
              Protection &amp; Safety Simulator
            </p>
            <h3 className="text-base sm:text-lg font-bold text-white">
              How my panels handle real Nigerian grid faults
            </h3>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(Object.keys(FAULTS) as FaultTest[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setFault(key)}
              className={`rounded-md px-3 py-1.5 font-mono text-[11px] transition cursor-pointer ${
                fault === key
                  ? key === "normal"
                    ? "bg-emerald-500 text-slate-950 font-semibold"
                    : "bg-amber-500 text-slate-950 font-semibold"
                  : "border border-slate-800 bg-slate-900 text-slate-300 hover:border-slate-600"
              }`}
            >
              {FAULTS[key].label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-6 grid md:grid-cols-12 gap-6 items-center">
        <div className="md:col-span-4 rounded-xl border border-slate-800 bg-[#05070A] p-4 font-mono">
          <div className="flex items-center justify-between text-[10px] text-slate-400 mb-2">
            <span>LINE TELEMETRY</span>
            <span
              className={`inline-flex items-center gap-1 font-semibold ${
                fault === "normal" ? "text-emerald-400" : "text-amber-400"
              }`}
            >
              {fault === "normal" ? (
                <CheckCircle2 className="h-3 w-3" />
              ) : (
                <AlertTriangle className="h-3 w-3" />
              )}
              {f.status}
            </span>
          </div>
          <p className="text-xl font-bold text-white">{f.voltage}</p>
          <p className="text-xs text-emerald-400 mt-2 inline-flex items-center gap-1.5">
            <Zap className="h-3.5 w-3.5" />
            Response: {f.responseTime}
          </p>
        </div>

        <div className="md:col-span-8 space-y-2">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-amber-300">
            <ShieldCheck className="h-4 w-4 text-emerald-400" />
            <span>Active Gear: {f.device}</span>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed">{f.detail}</p>
        </div>
      </div>
    </div>
  );
}
