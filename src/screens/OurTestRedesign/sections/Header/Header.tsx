import React from "react";
import { Button } from "../../../../components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../../components/ui/select";
import { Moon, Sun, Menu, X } from "lucide-react";
import { Separator } from "../../../../components/ui/separator";

function ThemeToggle() {
  const [isDark, setIsDark] = React.useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    const saved = localStorage.getItem("theme");
    if (saved) return saved === "dark";
    return window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false;
  });

  React.useEffect(() => {
    const r = document.documentElement;
    if (isDark) {
      r.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      r.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);

  return (
    <button
      type="button"
      aria-label="Toggle dark mode"
      onClick={() => setIsDark((v) => !v)}
      className="relative inline-flex h-6 w-12 items-center rounded-full bg-gray-200 hover:opacity-90 transition-colors dark:bg-[#1f2937]"
    >
      <span
        className={[
          "absolute left-0.5 inline-flex h-[22px] w-[22px] transform items-center justify-center rounded-full transition-transform",
          isDark
            ? "translate-x-[26px] bg-[#ff8d16] text-white ring-1 ring-black/40"
            : "translate-x-0 bg-[#ff8d16] text-white ring-1 ring-black/10",
        ].join(" ")}
      >
        {isDark ? <Moon className="size-3.5" /> : <Sun className="size-3.5" />}
      </span>
    </button>
  );
}

const navigationItems = [
  { label: "Home" },
  { label: "Pricing" },
  { label: "Why us" },
];

export const Header = () => {
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const panelRef = React.useRef<HTMLDivElement | null>(null);

  const navigateTo = React.useCallback((label: string) => {
    const map: Record<string, string> = {
      Home: "home",
      Pricing: "pricing",
      "Why us": "features",
    };
    const id = map[label];
    if (typeof window === "undefined") return;
    if (!id) return;
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    } else if (label === "Home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    const onClick = (e: MouseEvent) => {
      if (!panelRef.current) return;
      if (!panelRef.current.contains(e.target as Node)) {
        setMobileOpen(false);
      }
    };
    if (mobileOpen) {
      document.addEventListener("keydown", onKey);
      document.addEventListener("mousedown", onClick);
    }
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [mobileOpen]);

  return (
    <header className="w-full bg-background">
      <div className="flex h-16 md:h-20 items-center justify-center">
        <div className="relative w-full max-w-[1280px] h-20 px-8">
          {/* Left: Logo */}
          <div className="absolute inset-y-0 left-8 flex items-center">
            {/* Light mode logo */}
            <img
              className="w-[177px] h-[48.27px] block dark:hidden"
              alt="EZCLASS"
              src="/logo-hd.png"
            />
            {/* Dark mode logo */}
            <img
              className="w-[177px] h-[48.27px] hidden dark:block"
              alt="EZCLASS"
              src="/logo-hd-dark.png"
            />
          </div>

          {/* Center: Menu */}
          <nav className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 hidden md:flex items-center">
            <ul className="pointer-events-auto flex items-center gap-8">
              {navigationItems.map((item) => (
                <li key={item.label}>
                  <button
                    className="font-bold text-base leading-6 whitespace-nowrap text-foreground hover:text-[#ff8d16] transition-colors"
                    onClick={() => navigateTo(item.label)}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Right: Toggle + Language + Auth */}
          <div className="absolute inset-y-0 right-8 flex items-center gap-4">
            <ThemeToggle />

            {/* Language pill */}
            <Select>
              <SelectTrigger className="hidden sm:inline-flex w-[140px] h-8 px-3 items-center justify-center gap-2 rounded-full border border-input bg-transparent text-sm leading-none">
                <SelectValue placeholder="Language" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="id">Bahasa Indonesia</SelectItem>
                <SelectItem value="fr">French</SelectItem>
              </SelectContent>
            </Select>

            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                className="hidden md:inline-flex h-8 px-3 rounded-full text-sm font-semibold text-foreground hover:bg-muted"
              >
                Login
              </Button>

              <Button className="h-8 px-4 rounded-full text-sm font-semibold bg-[#ff8d16] text-white border border-[#fb8c18] hover:bg-[#e67d14] transition-colors shadow-[0_0_0_1px_rgba(0,0,0,0.04)]">
                Start Test
              </Button>
            </div>

            {/* Mobile menu toggle */}
            <button
              type="button"
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              onClick={() => setMobileOpen((v) => !v)}
              className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-background text-foreground hover:bg-muted"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          {/* Mobile full-screen drawer */}
          {mobileOpen && (
            <div className="md:hidden fixed inset-0 z-50">
              <div className="absolute inset-0 bg-black/40" />
              <div
                id="mobile-menu"
                ref={panelRef}
                className="absolute inset-y-0 right-0 w-full bg-background text-foreground p-5 animate-fade-in"
                role="dialog"
                aria-modal="true"
              >
                <div className="flex items-center justify-between mb-4">
                  <img className="h-8 w-auto block dark:hidden" alt="EZCLASS" src="/logo-hd.png" />
                  <img className="h-8 w-auto hidden dark:block" alt="EZCLASS" src="/logo-hd-dark.png" />
                  <button
                    aria-label="Close menu"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border hover:bg-muted"
                    onClick={() => setMobileOpen(false)}
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
                <ul className="flex flex-col gap-1 mb-3">
                  {navigationItems.map((item) => (
                    <li key={item.label}>
                      <button
                        className="w-full text-left px-3 py-3 rounded-md text-lg font-semibold hover:bg-muted"
                        onClick={() => {
                          setMobileOpen(false);
                          navigateTo(item.label);
                        }}
                      >
                        {item.label}
                      </button>
                    </li>
                  ))}
                </ul>
                <Separator className="my-3" />
                <div className="space-y-3">
                <Select>
                  <SelectTrigger className="w-full h-10 px-3 items-center justify-between gap-2 rounded-md text-sm leading-none border border-input bg-transparent">
                    <SelectValue placeholder="Language" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en">English</SelectItem>
                    <SelectItem value="id">Bahasa Indonesia</SelectItem>
                    <SelectItem value="fr">French</SelectItem>
                  </SelectContent>
                </Select>
                  <div className="flex gap-3">
                    <Button
                      variant="ghost"
                      className="flex-1 h-11 rounded-md text-base font-semibold hover:bg-muted"
                      onClick={() => setMobileOpen(false)}
                    >
                      Login
                    </Button>
                    <Button
                      className="flex-1 h-11 rounded-md text-base font-semibold bg-[#ff8d16] text-white border border-[#fb8c18] hover:bg-[#e67d14]"
                      onClick={() => setMobileOpen(false)}
                    >
                      Start Test
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
