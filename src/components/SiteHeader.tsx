import { Link } from "@tanstack/react-router";
import { HeartPulse, Menu, PhoneCall, ScanLine, Siren, X } from "lucide-react";
import { useState } from "react";
import { AccountControl } from "./AccountControl";
import { ThemeToggle } from "./ThemeProvider";
import { Button } from "./ui/button";

// The list of pages shown in the navigation bar.
const navLinks = [
  { to: "/", label: "Home" },
  { to: "/sos", label: "SOS" },
  { to: "/location", label: "Location" },
  { to: "/nearby", label: "Nearby" },
  { to: "/medical", label: "Medical" },
  { to: "/contacts", label: "Contacts" },
  { to: "/dashboard", label: "My QR" },
  { to: "/rescuer", label: "Rescuer" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-card/90 text-foreground backdrop-blur-md">
      <div className="h-1 w-full hazard-stripe" aria-hidden="true" />
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4">
        <Link to="/" className="flex shrink-0 items-center gap-2.5 font-display text-lg font-bold">
          <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-emergency text-emergency-foreground shadow-[0_0_16px_oklch(0.6_0.24_25_/_0.4)]">
            <HeartPulse className="h-5 w-5" />
            <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-card bg-success" />
          </span>
          <span className="leading-none">
            <span className="block tracking-wide">
              LIFE <span className="text-emergency">LINK</span>
            </span>
            <span className="hidden text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground sm:block">
              Emergency Dispatch
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Main navigation">
          {navLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: true }}
              className="rounded-full px-2.5 py-2 text-sm font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground"
              activeProps={{ className: "bg-emergency/15 !text-emergency font-semibold" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden lg:block">
            <AccountControl />
          </div>
          <ThemeToggle />
          <Link
            to="/scan"
            className="flex items-center gap-1.5 rounded-full bg-emergency px-3 py-1.5 text-xs font-semibold text-emergency-foreground shadow-sm transition hover:opacity-90 lg:px-4 lg:py-2 lg:text-sm"
          >
            <ScanLine className="h-4 w-4" />
            <span className="hidden sm:inline">Scan Medical QR</span>
            <span className="sm:hidden">Scan QR</span>
          </Link>
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-border bg-card px-4 py-3 lg:hidden" aria-label="Mobile navigation">
          {navLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              activeOptions={{ exact: true }}
              className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
              activeProps={{ className: "bg-emergency/15 !text-emergency font-semibold" }}
            >
              {l.label}
            </Link>
          ))}
          <div className="mt-1 border-t border-border pt-2">
            <AccountControl />
          </div>
        </nav>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-border bg-card/70 py-10 text-center text-sm text-muted-foreground">
      <div className="mx-auto max-w-6xl px-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-emergency/30 bg-accent px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-accent-foreground">
          <Siren className="h-3.5 w-3.5 text-emergency" /> Emergency Response Prototype
        </div>
        <p className="mt-3 font-display text-base font-bold text-foreground">
          LIFE <span className="text-emergency">LINK</span>
        </p>
        <p className="mt-1">A first-year Design Thinking project · Educational prototype only.</p>
        <p className="mt-2 inline-flex items-center gap-1.5 font-medium text-foreground">
          <PhoneCall className="h-3.5 w-3.5 text-emergency" />
          In a real emergency, call your local emergency number (<span className="font-mono font-bold text-emergency">112</span> in India).
        </p>
      </div>
    </footer>
  );
}
