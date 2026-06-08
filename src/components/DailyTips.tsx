import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { ChevronLeft, ChevronRight, Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { pick, dailyTips } from "@/lib/i18n-data";

const DailyTips = () => {
  const [currentTip, setCurrentTip] = useState(0);
  const { t, lang } = useLanguage();
  const tips = pick(lang, dailyTips);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTip((prev) => (prev + 1) % tips.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const nextTip = () => setCurrentTip((prev) => (prev + 1) % tips.length);
  const prevTip = () => setCurrentTip((prev) => (prev - 1 + tips.length) % tips.length);

  return (
    <Card className="p-5 sm:p-8 bg-gradient-to-br from-accent/20 to-secondary/10 border-2 border-accent/30 shadow-xl">
      <div className="flex flex-col sm:flex-row items-start gap-4">
        <div className="p-3 bg-accent/20 rounded-full shrink-0">
          <Lightbulb className="h-6 w-6 text-accent" />
        </div>
        <div className="flex-1">
          <h3 className="text-xl sm:text-2xl font-bold mb-2 text-foreground leading-tight">{t("tips.title")}</h3>
          <div className="animate-fade-in" key={currentTip}>
            <h4 className="text-lg font-semibold text-primary mb-2 leading-tight">{tips[currentTip].title}</h4>
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">{tips[currentTip].tip}</p>
          </div>
        </div>
      </div>
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-6">
        <div className="flex gap-2">
          {tips.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentTip(index)}
              className={`h-2 rounded-full transition-all ${
                index === currentTip ? "w-8 bg-accent" : "w-2 bg-accent/30"
              }`}
              aria-label={`सल्ला ${index + 1} पाहा`}
            />
          ))}
        </div>
        <div className="flex gap-2 self-end sm:self-auto">
          <Button
            variant="ghost"
            size="icon"
            onClick={prevTip}
            className="hover:bg-accent/20"
            aria-label="मागील सल्ला"
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={nextTip}
            className="hover:bg-accent/20"
            aria-label="पुढील सल्ला"
          >
            <ChevronRight className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default DailyTips;
