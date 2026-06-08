import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Cloud, Sun, CloudRain, Snowflake } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { pick, seasonCrops } from "@/lib/i18n-data";

const seasonMeta = {
  spring: { labelKey: "season.spring", icon: Cloud, color: "text-green-500" },
  summer: { labelKey: "season.summer", icon: Sun, color: "text-yellow-500" },
  fall:   { labelKey: "season.fall",   icon: CloudRain, color: "text-orange-500" },
  winter: { labelKey: "season.winter", icon: Snowflake, color: "text-blue-500" },
} as const;

const SeasonCalendar = () => {
  const { t, lang } = useLanguage();
  const crops = pick(lang, seasonCrops);
  return (
    <Card className="p-5 sm:p-6">
      <h3 className="text-xl sm:text-2xl font-bold mb-6 leading-tight">{t("season.title")}</h3>
      <Tabs defaultValue="spring" className="w-full">
        <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 h-auto mb-6">
          {Object.entries(seasonMeta).map(([season, data]) => {
            const Icon = data.icon;
            return (
              <TabsTrigger key={season} value={season} className="flex items-center gap-2 py-2 text-xs sm:text-sm">
                <Icon className={`h-4 w-4 ${data.color}`} />
                <span>{t(data.labelKey)}</span>
              </TabsTrigger>
            );
          })}
        </TabsList>
        
        {(Object.keys(seasonMeta) as Array<keyof typeof seasonMeta>).map((season) => (
          <TabsContent key={season} value={season} className="space-y-3">
            {crops[season].map((crop, index) => (
              <div
                key={index}
                className="flex items-start sm:items-center justify-between gap-3 p-4 rounded-lg border bg-card hover:bg-accent/5 transition-all animate-fade-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="min-w-0">
                  <h4 className="font-semibold text-base sm:text-lg leading-tight">{crop.name}</h4>
                  <Badge variant="secondary" className="mt-1">
                    {crop.type}
                  </Badge>
                </div>
                <div className="text-right shrink-0 max-w-[48%]">
                  <p className="text-xs sm:text-sm text-muted-foreground">{t("season.bestSowing")}</p>
                  <p className="font-semibold text-primary text-sm sm:text-base leading-snug">{crop.months}</p>
                </div>
              </div>
            ))}
          </TabsContent>
        ))}
      </Tabs>
    </Card>
  );
};

export default SeasonCalendar;
