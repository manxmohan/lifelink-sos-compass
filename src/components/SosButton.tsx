import { CheckCircle2, Loader2, MapPin, Radio, ShieldAlert, X } from "lucide-react";
import { useEffect, useState } from "react";
import { sampleLocation } from "@/lib/sample-data";
import { useContacts } from "@/lib/use-saved-data";

// Demo SOS button. Flow: idle -> countdown (3s, can cancel) -> sending -> sent.
// Nothing real is sent — it only shows a confirmation on screen.
type Stage = "idle" | "countdown" | "sending" | "sent";

export function SosButton({ size = "lg" }: { size?: "md" | "lg" }) {
  const [stage, setStage] = useState<Stage>("idle");
  const [count, setCount] = useState(3);
  const [emergencyContacts] = useContacts();

  useEffect(() => {
    if (stage === "countdown") {
      if (count === 0) {
        setStage("sending");
        return;
      }
      const t = setTimeout(() => setCount((c) => c - 1), 1000);
      return () => clearTimeout(t);
    }
    if (stage === "sending") {
      const t = setTimeout(() => setStage("sent"), 1500);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [stage, count]);

  const start = () => {
    setCount(3);
    setStage("countdown");
  };
  const reset = () => setStage("idle");
  const dim = size === "lg" ? "h-48 w-48 text-4xl" : "h-36 w-36 text-3xl";

  return (
    <>
      <div className="relative inline-grid place-items-center">
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute ${dim} animate-radar rounded-full border-2 border-emergency/50`}
        />
        <span
          aria-hidden="true"
          style={{ animationDelay: "0.9s" }}
          className={`pointer-events-none absolute ${dim} animate-radar rounded-full border border-emergency/35`}
        />
        <button
          type="button"
          onClick={start}
          className={`${dim} relative animate-sos rounded-full border-4 border-emergency-foreground/25 bg-emergency font-display font-bold text-emergency-foreground ring-8 ring-emergency/20 shadow-[0_0_40px_oklch(0.6_0.24_25_/_0.45)] transition hover:scale-105 active:scale-95`}
        >
          <span className="block tracking-wider">SOS</span>
          <span className="mt-0.5 block font-mono text-[11px] font-semibold uppercase tracking-widest opacity-90">
            Tap for demo
          </span>
        </button>
      </div>

      {stage !== "idle" && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-background/80 p-4 backdrop-blur-md">
          <div className="w-full max-w-md animate-fade-up overflow-hidden rounded-3xl border border-emergency/40 bg-card text-center text-card-foreground shadow-card">
            <div className="h-1.5 w-full hazard-stripe" aria-hidden="true" />
            <div className="p-8">
              {stage === "countdown" && (
                <>
                  <div className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-widest text-accent-foreground">
                    <ShieldAlert className="h-3.5 w-3.5 text-emergency" /> Sending alert in
                  </div>
                  <p className="my-5 font-display text-8xl font-bold text-emergency">{count}</p>
                  <p className="mb-5 text-xs text-muted-foreground">
                    Preparing GPS coordinates & emergency medical ID…
                  </p>
                  <button
                    type="button"
                    onClick={reset}
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-6 py-2.5 font-semibold text-secondary-foreground transition hover:bg-muted"
                  >
                    <X className="h-4 w-4" /> Cancel alert
                  </button>
                </>
              )}
              {stage === "sending" && (
                <>
                  <Loader2 className="mx-auto h-12 w-12 animate-spin text-emergency" />
                  <p className="mt-4 font-display text-xl font-semibold">
                    Transmitting location & medical profile…
                  </p>
                  <p className="mt-1 font-mono text-xs text-muted-foreground">
                    DISPATCH CHANNEL · SIMULATED
                  </p>
                </>
              )}
              {stage === "sent" && (
                <>
                  <CheckCircle2 className="mx-auto h-14 w-14 text-success" />
                  <h3 className="mt-3 text-2xl font-bold">Emergency alert sent (demo)</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    In a real system, your location and medical details would now reach responders
                    and your contacts.
                  </p>
                  <div className="mt-5 space-y-2 rounded-2xl border border-border bg-muted/70 p-4 text-left text-sm">
                    <p className="flex items-center gap-2 font-medium">
                      <MapPin className="h-4 w-4 shrink-0 text-emergency" /> {sampleLocation.label}
                    </p>
                    <p className="flex items-center gap-2">
                      <Radio className="h-4 w-4 shrink-0 text-success" />
                      Notified:{" "}
                      {emergencyContacts.slice(0, 2).map((c) => c.name).join(", ") || "Contacts"}
                    </p>
                    <p className="font-mono text-xs text-muted-foreground">
                      NEAREST AMBULANCE ETA: ~4 MIN
                    </p>
                  </div>
                  <p className="mt-4 text-xs text-muted-foreground">
                    No real alert was sent. This is an educational prototype.
                  </p>
                  <button
                    type="button"
                    onClick={reset}
                    className="mt-5 w-full rounded-full bg-primary py-3 font-semibold text-primary-foreground transition hover:opacity-90"
                  >
                    Close
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
