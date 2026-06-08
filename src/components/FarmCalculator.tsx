import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Calculator } from "lucide-react";
import { toast } from "sonner";
import { useLanguage } from "@/contexts/LanguageContext";
import { pick, cropLabels, calcUnits } from "@/lib/i18n-data";

const FarmCalculator = () => {
  const [landArea, setLandArea] = useState("");
  const [cropType, setCropType] = useState("wheat");
  const [results, setResults] = useState<{ seeds: number; fertilizer: number; water: number } | null>(null);
  const { t, lang } = useLanguage();
  const labels = pick(lang, cropLabels);
  const units = pick(lang, calcUnits);

  const seedRates: Record<string, number> = {
    wheat: 120, // kg per hectare
    rice: 40,
    corn: 25,
    soybeans: 80,
    cotton: 15,
  };

  const fertilizerRates: Record<string, number> = {
    wheat: 150, // kg per hectare
    rice: 200,
    corn: 180,
    soybeans: 100,
    cotton: 120,
  };

  const waterRates: Record<string, number> = {
    wheat: 450, // mm per season
    rice: 1200,
    corn: 500,
    soybeans: 450,
    cotton: 700,
  };

  const calculateRequirements = () => {
    const area = parseFloat(landArea);
    if (!area || area <= 0) {
      toast.error(t("calc.invalid"));
      return;
    }

    // 1 mm of water over 1 hectare = 10 m³ = 10,000 liters
    const seeds = +(seedRates[cropType] * area).toFixed(2);
    const fertilizer = +(fertilizerRates[cropType] * area).toFixed(2);
    const water = +(waterRates[cropType] * area * 10000).toFixed(0);

    setResults({ seeds, fertilizer, water });

    toast.success(t("calc.done"));
  };

  return (
    <Card className="p-5 sm:p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-primary/10 rounded-lg shrink-0">
          <Calculator className="h-6 w-6 text-primary" />
        </div>
        <h3 className="text-xl sm:text-2xl font-bold leading-tight">{t("calc.title")}</h3>
      </div>

      <div className="space-y-4 mb-6">
        <div>
          <Label htmlFor="landArea">{t("calc.area")}</Label>
          <Input
            id="landArea"
            type="number"
            placeholder={t("calc.areaPh")}
            value={landArea}
            onChange={(e) => setLandArea(e.target.value)}
            className="mt-1"
          />
        </div>

        <div>
          <Label htmlFor="cropType">{t("calc.crop")}</Label>
          <select
            id="cropType"
            value={cropType}
            onChange={(e) => setCropType(e.target.value)}
            className="w-full mt-1 px-3 py-2 border rounded-md bg-background"
          >
            {Object.entries(labels).map(([value, label]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        </div>

        <Button onClick={calculateRequirements} className="w-full">
          {t("calc.calc")}
        </Button>
      </div>

      {results && (
        <div className="space-y-3 animate-fade-in">
          <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
            <p className="text-sm text-muted-foreground">{t("calc.seeds")}</p>
            <p className="text-2xl font-bold text-primary">{results.seeds} {units.kg}</p>
          </div>

          <div className="p-4 rounded-lg bg-secondary/5 border border-secondary/20">
            <p className="text-sm text-muted-foreground">{t("calc.fert")}</p>
            <p className="text-2xl font-bold text-secondary">{results.fertilizer} {units.kg}</p>
          </div>

          <div className="p-4 rounded-lg bg-accent/5 border border-accent/20">
            <p className="text-sm text-muted-foreground">{t("calc.water")}</p>
            <p className="text-2xl font-bold text-accent">
              {results.water.toLocaleString()} {units.liters}
              <span className="block text-sm font-normal text-muted-foreground">
                ({(results.water / 1000).toLocaleString()} m³ • {units.season})
              </span>
            </p>
          </div>
        </div>
      )}
    </Card>
  );
};

export default FarmCalculator;
