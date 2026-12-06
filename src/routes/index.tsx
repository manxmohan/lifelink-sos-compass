import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Activity,
  ArrowRight,
  HeartPulse,
  Hospital,
  MapPin,
  PhoneCall,
  QrCode,
  ShieldAlert,
  Siren,
  Users,
} from "lucide-react";
import { SosButton } from "@/components/SosButton";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Emergency Response Assistance — Life Link" },
      {
        name: "description",
        content:
          "Life Link reduces emergency response delays by sharing your location and medical info instantly.",
      },
      { property: "og:title", content: "Emergency Response Assistance — Life Link" },
      {
        property: "og:description",
        content:
          "Life Link reduces emergency response delays by sharing your location and medical info instantly.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

// Feature cards shown on the home page — each links to its own emergency module.
const features = [
  {
    to: "/sos",
    icon: ShieldAlert,
    tag: "PRIORITY 01 · SOS",
    title: "Emergency SOS",
    text: "One tap to trigger a 3-second countdown and alert responders and loved ones.",
  },
  {
    to: "/location",
    icon: MapPin,
    tag: "TELEMETRY · GPS",
    title: "Live Location",
    text: "Broadcast your exact GPS coordinates instantly without explaining directions.",
  },
  {
    to: "/nearby",
    icon: Hospital,
    tag: "DISPATCH · NEARBY",
    title: "Nearby Help",
    text: "Locate the closest hospitals, ambulances, police, and fire stations sorted by ETA.",
  },
  {
    to: "/medical",
    icon: HeartPulse,
    tag: "VITALS · PROFILE",
    title: "Medical Profile",
    text: "Blood group, critical allergies, medications, and conditions ready on screen.",
  },
  {
    to: "/contacts",
    icon: Users,
    tag: "ALERT · CONTACTS",
    title: "Emergency Contacts",
    text: "Notify your trusted circle automatically with one tap during an incident.",
  },
  {
    to: "/dashboard",
    icon: QrCode,
    tag: "RESPONDER · QR",
    title: "Medical QR Card",
    text: "Printable emergency QR ID so first responders access your vitals in seconds.",
  },
] as const;

function Home() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border bg-hero bg-emergency-grid text-foreground">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 md:grid-cols-2 md:py-24">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-emergency/35 bg-accent px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-accent-foreground">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emergency" />
              Emergency Dispatch Ready · Every second counts
            </span>

            <h1 className="mt-5 text-4xl font-bold leading-[1.08] tracking-tight md:text-6xl">
              Help that reaches you{" "}
              <span className="text-emergency underline decoration-emergency/30 decoration-4 underline-offset-8">
                faster.
              </span>
            </h1>

            <p className="mt-5 max-w-lg text-base text-muted-foreground md:text-lg">
              Life Link connects you to emergency assistance in one tap — sharing your live GPS
              location and vital medical profile so responders act without delay.
            </p>

            <div className="mt-6 grid max-w-lg grid-cols-3 gap-2.5 text-left">
              <div className="rounded-2xl border border-border bg-card/85 px-3 py-2.5 backdrop-blur-sm">
                <p className="font-mono text-xs font-bold text-emergency">112 / 911</p>
                <p className="text-[11px] text-muted-foreground">Emergency Line</p>
              </div>
              <div className="rounded-2xl border border-border bg-card/85 px-3 py-2.5 backdrop-blur-sm">
                <p className="font-mono text-xs font-bold text-success">1-TAP</p>
                <p className="text-[11px] text-muted-foreground">GPS + Medical ID</p>
              </div>
              <div className="rounded-2xl border border-border bg-card/85 px-3 py-2.5 backdrop-blur-sm">
                <p className="font-mono text-xs font-bold text-foreground">24 / 7</p>
                <p className="text-[11px] text-muted-foreground">Triage Ready</p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/sos"
                className="inline-flex items-center gap-2 rounded-full bg-emergency px-6 py-3 font-semibold text-emergency-foreground shadow-sm transition hover:opacity-90"
              >
                <Siren className="h-4 w-4" /> Try SOS demo
              </Link>
              <Link
                to="/nearby"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card/85 px-6 py-3 font-semibold text-foreground transition hover:border-emergency/50 hover:bg-accent"
              >
                <Hospital className="h-4 w-4 text-emergency" /> Find nearby help
              </Link>
            </div>
          </div>

          <div className="flex flex-col items-center">
            <div className="relative flex w-full max-w-sm flex-col items-center overflow-hidden rounded-3xl border border-emergency/30 bg-card/85 px-6 py-10 text-center shadow-card backdrop-blur-md">
              <div className="absolute inset-x-0 top-0 h-1.5 hazard-stripe" aria-hidden="true" />
              <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-muted/80 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
                <Activity className="h-3.5 w-3.5 text-emergency" /> SOS Emergency Beacon
              </div>
              <SosButton />
              <p className="mt-8 text-xs font-medium text-muted-foreground">
                Safe simulation · No real emergency alert is sent
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-emergency">
              Triage & Dispatch Modules
            </p>
            <h2 className="mt-1 text-3xl font-bold md:text-4xl">
              Everything you need in an emergency
            </h2>
            <p className="mt-2 text-muted-foreground">
              Designed to remove the critical delays that cost lives.
            </p>
          </div>
          <Link
            to="/scan"
            className="inline-flex items-center gap-2 rounded-full border border-emergency/40 bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground transition hover:bg-emergency hover:text-emergency-foreground"
          >
            Responder Mode: Scan QR <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <Link
              key={f.to}
              to={f.to}
              style={{ animationDelay: `${i * 70}ms` }}
              className="group relative animate-fade-up overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-card transition hover:-translate-y-1 hover:border-emergency/50"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent text-accent-foreground transition group-hover:bg-emergency group-hover:text-emergency-foreground">
                  <f.icon className="h-6 w-6" />
                </span>
                <span className="rounded-full border border-border bg-muted px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                  {f.tag}
                </span>
              </div>
              <h3 className="mt-5 flex items-center justify-between text-lg font-bold">
                <span>{f.title}</span>
                <ArrowRight className="h-4 w-4 text-muted-foreground transition group-hover:translate-x-1 group-hover:text-emergency" />
              </h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{f.text}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4">
        <div className="relative overflow-hidden rounded-3xl border border-emergency/35 bg-card p-8 shadow-card md:p-12">
          <div className="absolute inset-x-0 top-0 h-1.5 hazard-stripe" aria-hidden="true" />
          <div className="grid gap-8 md:grid-cols-3">
            {[
              ["8 min", "Average response delay we aim to cut"],
              ["1 tap", "To share live location & medical info"],
              ["24/7", "Instant access to nearby emergency facilities"],
            ].map(([n, t]) => (
              <div key={n} className="border-l-2 border-emergency/50 pl-4">
                <p className="font-display text-4xl font-bold text-emergency">{n}</p>
                <p className="mt-1 text-sm text-muted-foreground">{t}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
            <p className="flex items-center gap-2 text-sm font-medium text-foreground">
              <PhoneCall className="h-4 w-4 text-emergency" />
              In a life-threatening emergency, always dial your local emergency helpline (112) first.
            </p>
            <Link
              to="/rescuer"
              className="text-sm font-semibold text-emergency hover:underline"
            >
              Open Rescuer Dashboard →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
