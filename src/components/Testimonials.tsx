import { Card } from "@/components/ui/card";
import { Quote, Star, ShieldCheck, Lock, Clock } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const Testimonials = () => {
  const { t } = useLanguage();
  const items = [
    { name: t("trust.t1.name"), role: t("trust.t1.role"), quote: t("trust.t1.quote"), initial: t("trust.t1.name").charAt(0) },
    { name: t("trust.t2.name"), role: t("trust.t2.role"), quote: t("trust.t2.quote"), initial: t("trust.t2.name").charAt(0) },
    { name: t("trust.t3.name"), role: t("trust.t3.role"), quote: t("trust.t3.quote"), initial: t("trust.t3.name").charAt(0) },
  ];
  const badges = [
    { icon: ShieldCheck, text: t("trust.badge1") },
    { icon: Lock, text: t("trust.badge2") },
    { icon: Clock, text: t("trust.badge3") },
  ];
  return (
    <section className="py-14 sm:py-20 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10 sm:mb-12 animate-fade-in">
          <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight mb-3">{t("trust.title")}</h2>
          <p className="text-base sm:text-lg text-muted-foreground">{t("trust.subtitle")}</p>
        </div>
        <div className="grid md:grid-cols-3 gap-4 sm:gap-6 mb-10">
          {items.map((it, i) => (
            <Card key={i} className="p-5 sm:p-6 hover:shadow-xl transition-shadow animate-fade-in" style={{ animationDelay: `${i * 80}ms` }}>
              <Quote className="h-7 w-7 text-primary/40 mb-3" />
              <div className="flex gap-0.5 mb-3">
                {Array.from({ length: 5 }).map((_, k) => (
                  <Star key={k} className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                ))}
              </div>
              <p className="text-sm sm:text-base text-foreground/90 leading-relaxed mb-5">"{it.quote}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-primary-foreground font-bold">
                  {it.initial}
                </div>
                <div>
                  <div className="font-semibold text-sm sm:text-base leading-tight">{it.name}</div>
                  <div className="text-xs sm:text-sm text-muted-foreground leading-tight">{it.role}</div>
                </div>
              </div>
            </Card>
          ))}
        </div>
        <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
          {badges.map((b, i) => (
            <div key={i} className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-muted/60 border border-border/50 text-sm font-medium">
              <b.icon className="h-4 w-4 text-primary" />
              {b.text}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;