import { useEffect, useRef, useState } from "react";
import { Users, ScanLine, Sprout, Languages } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const useCountUp = (target: number, duration = 1600) => {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLDivElement | null>(null);
  const started = useRef(false);
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const tick = (now: number) => {
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            setValue(Math.round(eased * target));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      });
    }, { threshold: 0.3 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [target, duration]);
  return { value, ref };
};

const StatItem = ({ icon: Icon, target, suffix, label }: { icon: any; target: number; suffix: string; label: string }) => {
  const { value, ref } = useCountUp(target);
  return (
    <div ref={ref} className="flex flex-col items-center text-center gap-2 p-4 sm:p-6 rounded-2xl bg-card/60 backdrop-blur border border-border/50 hover:border-primary/40 transition-colors">
      <div className="p-3 rounded-xl bg-primary/10">
        <Icon className="h-7 w-7 sm:h-8 sm:w-8 text-primary" />
      </div>
      <div className="text-2xl sm:text-4xl font-extrabold text-foreground tabular-nums">
        {value.toLocaleString("en-IN")}<span className="text-primary">{suffix}</span>
      </div>
      <div className="text-xs sm:text-sm text-muted-foreground font-medium">{label}</div>
    </div>
  );
};

const StatsCounter = () => {
  const { t } = useLanguage();
  return (
    <section className="py-10 sm:py-14 px-4 bg-gradient-to-b from-background to-muted/40">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-center text-xl sm:text-2xl font-bold mb-6 sm:mb-8 text-foreground/90">
          {t("stats.title")}
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          <StatItem icon={Users} target={50000} suffix="+" label={t("stats.farmers")} />
          <StatItem icon={ScanLine} target={120000} suffix="+" label={t("stats.scans")} />
          <StatItem icon={Sprout} target={85000} suffix="+" label={t("stats.crops")} />
          <StatItem icon={Languages} target={23} suffix="" label={t("stats.languages")} />
        </div>
      </div>
    </section>
  );
};

export default StatsCounter;