import { useState } from "react";
import { Sprout, Menu, X } from "lucide-react";
import LanguageSwitcher from "./LanguageSwitcher";
import { useLanguage } from "@/contexts/LanguageContext";

const SiteNav = () => {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const links = [
    { href: "#disease", label: t("nav.disease") },
    { href: "#calendar", label: t("nav.calendar") },
    { href: "#features", label: t("nav.features") },
    { href: "#weather", label: t("nav.weather") },
    { href: "#chat", label: t("nav.chat") },
  ];
  return (
    <header className="sticky top-0 z-50 bg-background/85 backdrop-blur border-b border-border/60">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3">
        <a href="#top" className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-primary/10">
            <Sprout className="h-6 w-6 text-primary" />
          </div>
          <span className="font-extrabold text-base sm:text-lg tracking-tight">Sinhfarmadvise</span>
        </a>
        <nav className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="px-3 py-2 rounded-md text-sm font-medium text-foreground/80 hover:text-primary hover:bg-primary/5 transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <button
            type="button"
            className="md:hidden p-2 rounded-md hover:bg-muted"
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="md:hidden border-t border-border/60 bg-background animate-fade-in">
          <div className="px-4 py-2 flex flex-col">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-3 text-base font-medium text-foreground/90 border-b border-border/40 last:border-0"
              >
                {l.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};

export default SiteNav;