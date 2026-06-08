import { Button } from "@/components/ui/button";
import { Camera, Leaf, FlaskConical, CalendarClock, BadgeCheck, ArrowRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import diseaseScan from "@/assets/disease-scan.jpg";

const DiseaseDetectionSection = ({ onCta }: { onCta: () => void }) => {
  const { t } = useLanguage();
  const bullets = [
    { icon: Leaf, text: t("disease.b1") },
    { icon: FlaskConical, text: t("disease.b2") },
    { icon: CalendarClock, text: t("disease.b3") },
    { icon: BadgeCheck, text: t("disease.b4") },
  ];
  return (
    <section id="disease" className="py-14 sm:py-20 px-4 bg-background">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-8 sm:gap-12 items-center">
        <div className="relative order-2 lg:order-1 animate-fade-in">
          <div className="absolute -inset-3 sm:-inset-6 bg-gradient-to-tr from-primary/30 to-accent/20 blur-2xl rounded-3xl" />
          <img
            src={diseaseScan}
            alt={t("disease.title")}
            loading="lazy"
            width={1280}
            height={960}
            className="relative rounded-2xl shadow-2xl w-full h-auto object-cover"
          />
          <div className="absolute -bottom-4 -right-4 sm:-bottom-6 sm:-right-6 bg-card rounded-2xl shadow-xl border border-border p-3 sm:p-4 flex items-center gap-3 max-w-[80%]">
            <div className="p-2 rounded-full bg-primary/10">
              <Camera className="h-5 w-5 text-primary" />
            </div>
            <div className="text-xs sm:text-sm">
              <div className="font-semibold text-foreground">AI Scan</div>
              <div className="text-muted-foreground">~3 sec</div>
            </div>
          </div>
        </div>

        <div className="order-1 lg:order-2 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs sm:text-sm font-semibold mb-4">
            <Camera className="h-4 w-4" /> {t("disease.badge")}
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight mb-4 text-foreground">
            {t("disease.title")}
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-6">
            {t("disease.subtitle")}
          </p>
          <ul className="space-y-3 mb-7">
            {bullets.map((b, i) => (
              <li key={i} className="flex items-start gap-3">
                <div className="mt-0.5 p-1.5 rounded-md bg-primary/10 shrink-0">
                  <b.icon className="h-4 w-4 text-primary" />
                </div>
                <span className="text-sm sm:text-base text-foreground/90">{b.text}</span>
              </li>
            ))}
          </ul>
          <Button size="lg" onClick={onCta} className="text-base sm:text-lg px-6 py-6 shadow-lg">
            <Camera className="mr-2 h-5 w-5" />
            {t("disease.cta")}
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default DiseaseDetectionSection;