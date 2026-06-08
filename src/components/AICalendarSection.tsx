import { Button } from "@/components/ui/button";
import { Sprout, Droplets, FlaskRound, SprayCan, Wheat, CalendarDays, ArrowRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import calendarFarmer from "@/assets/calendar-farmer.jpg";

const AICalendarSection = ({ onCta }: { onCta: () => void }) => {
  const { t } = useLanguage();
  const items = [
    { icon: Sprout, t: t("aical.f1.t"), d: t("aical.f1.d"), color: "text-primary", bg: "bg-primary/10" },
    { icon: Droplets, t: t("aical.f2.t"), d: t("aical.f2.d"), color: "text-accent", bg: "bg-accent/10" },
    { icon: FlaskRound, t: t("aical.f3.t"), d: t("aical.f3.d"), color: "text-secondary", bg: "bg-secondary/10" },
    { icon: SprayCan, t: t("aical.f4.t"), d: t("aical.f4.d"), color: "text-primary", bg: "bg-primary/10" },
    { icon: Wheat, t: t("aical.f5.t"), d: t("aical.f5.d"), color: "text-secondary", bg: "bg-secondary/10" },
  ];
  return (
    <section id="calendar" className="py-14 sm:py-20 px-4 bg-gradient-to-b from-muted/40 to-background">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-8 sm:gap-12 items-center">
        <div className="animate-fade-in">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary/15 text-secondary text-xs sm:text-sm font-semibold mb-4">
            <CalendarDays className="h-4 w-4" /> {t("aical.badge")}
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight mb-4 text-foreground">
            {t("aical.title")}
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-6">
            {t("aical.subtitle")}
          </p>
          <div className="grid sm:grid-cols-2 gap-3 mb-7">
            {items.map((it, i) => (
              <div key={i} className="flex items-start gap-3 p-3 sm:p-4 rounded-xl border bg-card hover:shadow-md transition-shadow">
                <div className={`p-2.5 rounded-lg ${it.bg} shrink-0`}>
                  <it.icon className={`h-5 w-5 sm:h-6 sm:w-6 ${it.color}`} />
                </div>
                <div className="min-w-0">
                  <div className="font-semibold text-sm sm:text-base leading-tight">{it.t}</div>
                  <div className="text-xs sm:text-sm text-muted-foreground leading-snug mt-0.5">{it.d}</div>
                </div>
              </div>
            ))}
          </div>
          <Button size="lg" onClick={onCta} variant="default" className="text-base sm:text-lg px-6 py-6 shadow-lg">
            <CalendarDays className="mr-2 h-5 w-5" />
            {t("aical.cta")}
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>

        <div className="relative animate-fade-in">
          <div className="absolute -inset-3 sm:-inset-6 bg-gradient-to-br from-secondary/30 to-primary/20 blur-2xl rounded-3xl" />
          <img
            src={calendarFarmer}
            alt={t("aical.title")}
            loading="lazy"
            width={1280}
            height={960}
            className="relative rounded-2xl shadow-2xl w-full h-auto object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default AICalendarSection;