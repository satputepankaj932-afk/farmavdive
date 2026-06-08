import { Sprout, CloudRain, Bug, BookOpen, MessageCircle, TrendingUp, Camera, CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import FeatureCard from "@/components/FeatureCard";
import AIChat from "@/components/AIChat";
import DailyTips from "@/components/DailyTips";
import SeasonCalendar from "@/components/SeasonCalendar";
import FarmCalculator from "@/components/FarmCalculator";
import WeatherDashboard from "@/components/WeatherDashboard";
import SiteNav from "@/components/SiteNav";
import DiseaseDetectionSection from "@/components/DiseaseDetectionSection";
import AICalendarSection from "@/components/AICalendarSection";
import Reviews from "@/components/Reviews";
import { useLanguage } from "@/contexts/LanguageContext";
import { useRef } from "react";
import farmHero from "@/assets/farmer-hero.jpg";

const Index = () => {
  const chatRef = useRef<HTMLElement>(null);
  const { t } = useLanguage();

  const openConsultation = () => {
    chatRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const features = [
    {
      icon: Sprout,
      title: t("feature.crop.title"),
      description: t("feature.crop.desc"),
      gradient: true,
    },
    {
      icon: Bug,
      title: t("feature.pest.title"),
      description: t("feature.pest.desc"),
    },
    {
      icon: CloudRain,
      title: t("feature.weather.title"),
      description: t("feature.weather.desc"),
    },
    {
      icon: TrendingUp,
      title: t("feature.market.title"),
      description: t("feature.market.desc"),
    },
    {
      icon: BookOpen,
      title: t("feature.knowledge.title"),
      description: t("feature.knowledge.desc"),
    },
    {
      icon: MessageCircle,
      title: t("feature.assistant.title"),
      description: t("feature.assistant.desc"),
    },
  ];

  return (
    <div className="min-h-screen" id="top">
      <SiteNav />

      <main>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={farmHero}
            alt="Indian farmer using Sinhfarmadvise AI in a sugarcane and cotton field"
            width={1920}
            height={1080}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/30 dark:from-background/95 dark:via-background/85 dark:to-background/40" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 py-16 sm:py-24 lg:py-32 grid lg:grid-cols-2 gap-8 items-center">
          <div className="max-w-2xl animate-fade-in">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs sm:text-sm font-semibold mb-5 border border-primary/20">
              <Sprout className="h-4 w-4" /> {t("hero.badge")}
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-foreground mb-5 leading-[1.1] tracking-tight">
              {t("hero.title2")}
            </h1>
            <p className="text-lg sm:text-xl text-foreground/80 mb-6 leading-relaxed">
              {t("hero.subtitle2")}
            </p>
            <ul className="space-y-2.5 mb-8">
              {[t("hero.point1"), t("hero.point2"), t("hero.point3")].map((p, i) => (
                <li key={i} className="flex items-start gap-2.5 text-base sm:text-lg text-foreground/90">
                  <CheckCircle2 className="h-5 w-5 sm:h-6 sm:w-6 text-primary shrink-0 mt-0.5" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                size="lg"
                type="button"
                onClick={() => document.getElementById("disease")?.scrollIntoView({ behavior: "smooth" })}
                className="text-base sm:text-lg px-6 py-6 shadow-xl"
              >
                <Camera className="mr-2 h-5 w-5" />
                {t("hero.cta.primary")}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                type="button"
                variant="outline"
                onClick={openConsultation}
                className="text-base sm:text-lg px-6 py-6 bg-card/80 backdrop-blur"
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                {t("hero.cta.secondary")}
              </Button>
            </div>
          </div>
          <div className="hidden lg:block" aria-hidden />
        </div>
      </section>

      {/* AI Disease Detection */}
      <DiseaseDetectionSection onCta={openConsultation} />

      {/* AI Farming Calendar */}
      <AICalendarSection onCta={() => document.getElementById("season-calendar")?.scrollIntoView({ behavior: "smooth", block: "start" })} />

      {/* Features Section */}
      <section id="features" className="py-12 sm:py-20 px-4 bg-gradient-to-b from-background to-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10 sm:mb-16 animate-fade-in">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 leading-tight">
              {t("features.title")}
            </h2>
            <p className="text-base sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              {t("features.subtitle")}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-12">
            {features.map((feature, index) => (
              <div key={index} style={{ animationDelay: `${index * 100}ms` }}>
                <FeatureCard {...feature} />
              </div>
            ))}
          </div>

          {/* New Features Section */}
          <div className="mt-12 sm:mt-20 space-y-6 sm:space-y-8">
            <div className="animate-fade-in">
              <DailyTips />
            </div>

            <div className="grid lg:grid-cols-2 gap-6 sm:gap-8">
              <div id="season-calendar" className="animate-fade-in scroll-mt-20" style={{ animationDelay: "100ms" }}>
                <SeasonCalendar />
              </div>
              <div className="animate-fade-in" style={{ animationDelay: "200ms" }}>
                <FarmCalculator />
              </div>
            </div>

            <div className="animate-fade-in" id="weather">
              <div className="text-center mb-6 sm:mb-8">
                <h2 className="text-2xl sm:text-3xl font-bold leading-tight">{t("weather.section.title")}</h2>
                <p className="text-sm sm:text-base text-muted-foreground mt-2">{t("weather.section.subtitle")}</p>
              </div>
              <WeatherDashboard />
            </div>
          </div>
        </div>
      </section>

      {/* User Reviews */}
      <Reviews />

      {/* AI Chat Section */}
      <section id="chat" ref={chatRef} className="py-12 sm:py-20 px-3 sm:px-4 bg-gradient-to-b from-muted/30 to-background scroll-mt-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-8 sm:mb-12 animate-fade-in">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4 leading-tight">{t("chat.section.title")}</h2>
              <p className="text-base sm:text-xl text-muted-foreground">
                {t("chat.section.subtitle")}
              </p>
            </div>
            <AIChat />
          </div>
      </section>
      </main>

      {/* Footer */}
      <footer className="py-12 px-4 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sprout className="h-8 w-8" />
            <h3 className="text-2xl font-bold">{t("brand.name")}</h3>
          </div>
          <p className="text-primary-foreground/80 mb-6">
            {t("footer.tagline")}
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-sm text-primary-foreground/90">
            <a href="#" className="hover:text-primary-foreground transition-colors">{t("footer.about")}</a>
            <a href="#" className="hover:text-primary-foreground transition-colors">{t("footer.features")}</a>
            <a href="#" className="hover:text-primary-foreground transition-colors">{t("footer.help")}</a>
            <a href="#" className="hover:text-primary-foreground transition-colors">{t("footer.contact")}</a>
          </div>
          <p className="mt-6 text-xs text-primary-foreground/70">♥ {t("footer.copyright")}</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
