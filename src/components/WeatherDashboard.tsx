import { useEffect, useMemo, useRef, useState } from "react";
import {
  CloudRain, Sun, Cloud, CloudSnow, CloudLightning, CloudFog, CloudDrizzle,
  Wind, Droplets, Thermometer, Sunrise, Sunset, MapPin, Search, LocateFixed,
  AlertTriangle, ShieldCheck, Sprout, Bug, Flame, Waves, Gauge, RefreshCw, Loader2,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { toast } from "@/hooks/use-toast";
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid,
} from "recharts";
import { useLanguage } from "@/contexts/LanguageContext";
import { pick, weatherI18n } from "@/lib/i18n-data";

// ---------- Types ----------
interface GeoLoc { name: string; lat: number; lon: number; admin?: string }
interface Weather {
  current: any;
  hourly: any;
  daily: any;
  timezone: string;
}
interface AirQ { aqi: number | null; pm25: number | null; pm10: number | null }

// ---------- Weather code -> icon (label resolved at render via i18n) ----------
type WCodeKey = "clear" | "partly" | "cloudy" | "fog" | "drizzle" | "rain" | "snow" | "thunder" | "default";
const wcodeMeta = (code: number): { key: WCodeKey; Icon: any; bg: string } => {
  if (code === 0) return { key: "clear", Icon: Sun, bg: "from-amber-300/40 via-orange-200/30 to-sky-200/30" };
  if ([1, 2].includes(code)) return { key: "partly", Icon: Cloud, bg: "from-sky-300/40 via-slate-200/30 to-slate-300/30" };
  if (code === 3) return { key: "cloudy", Icon: Cloud, bg: "from-slate-400/40 via-slate-300/30 to-slate-200/30" };
  if ([45, 48].includes(code)) return { key: "fog", Icon: CloudFog, bg: "from-slate-300/40 via-slate-200/30 to-slate-100/30" };
  if ([51, 53, 55, 56, 57].includes(code)) return { key: "drizzle", Icon: CloudDrizzle, bg: "from-sky-400/40 via-sky-300/30 to-slate-300/30" };
  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return { key: "rain", Icon: CloudRain, bg: "from-blue-500/40 via-sky-400/30 to-slate-400/30" };
  if ([71, 73, 75, 77, 85, 86].includes(code)) return { key: "snow", Icon: CloudSnow, bg: "from-sky-200/40 via-slate-100/30 to-white/30" };
  if ([95, 96, 99].includes(code)) return { key: "thunder", Icon: CloudLightning, bg: "from-indigo-600/40 via-slate-500/30 to-slate-400/30" };
  return { key: "default", Icon: Cloud, bg: "from-sky-300/40 via-slate-200/30 to-slate-300/30" };
};

// ---------- Severity helpers ----------
type Severity = "high" | "medium" | "safe" | "info";
const sevClasses: Record<Severity, string> = {
  high: "border-destructive/40 bg-destructive/10 text-destructive",
  medium: "border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300",
  safe: "border-primary/40 bg-primary/10 text-primary",
  info: "border-sky-500/40 bg-sky-500/10 text-sky-700 dark:text-sky-300",
};

const WeatherDashboard = () => {
  const { lang } = useLanguage();
  const L = pick(lang, weatherI18n);
  const DEFAULT_LOC: GeoLoc = { name: L.defaultLocName, lat: 18.5204, lon: 73.8567, admin: L.defaultLocAdmin };
  const fmtTime = (iso: string) => new Date(iso).toLocaleTimeString(L.locale, { hour: "2-digit", minute: "2-digit", hour12: true });
  const dayName = (iso: string) => L.days[new Date(iso).getDay()];
  const wcodeInfo = (code: number) => { const m = wcodeMeta(code); return { ...m, label: L.wcode[m.key] }; };

  const [loc, setLoc] = useState<GeoLoc>(() => {
    try {
      const s = localStorage.getItem("farm.weather.loc");
      return s ? JSON.parse(s) : DEFAULT_LOC;
    } catch { return DEFAULT_LOC; }
  });
  const [weather, setWeather] = useState<Weather | null>(null);
  const [air, setAir] = useState<AirQ>({ aqi: null, pm25: null, pm10: null });
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [suggestions, setSuggestions] = useState<GeoLoc[]>([]);
  const [searching, setSearching] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const refreshTimer = useRef<number | null>(null);

  const fetchAll = async (l: GeoLoc) => {
    setLoading(true);
    try {
      const wUrl = `https://api.open-meteo.com/v1/forecast?latitude=${l.lat}&longitude=${l.lon}` +
        `&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,rain,weather_code,wind_speed_10m,wind_direction_10m,uv_index` +
        `&hourly=temperature_2m,precipitation_probability,precipitation,weather_code` +
        `&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,wind_speed_10m_max,uv_index_max,sunrise,sunset` +
        `&timezone=auto&forecast_days=7`;
      const aUrl = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${l.lat}&longitude=${l.lon}&current=european_aqi,pm2_5,pm10&timezone=auto`;
      const [wRes, aRes] = await Promise.all([fetch(wUrl), fetch(aUrl)]);
      if (!wRes.ok) throw new Error("weather");
      const wJson = await wRes.json();
      setWeather(wJson);
      try {
        const aJson = aRes.ok ? await aRes.json() : null;
        setAir({
          aqi: aJson?.current?.european_aqi ?? null,
          pm25: aJson?.current?.pm2_5 ?? null,
          pm10: aJson?.current?.pm10 ?? null,
        });
      } catch { /* aq optional */ }
      setLastUpdated(new Date());
      // cache for offline
      localStorage.setItem("farm.weather.cache", JSON.stringify({ loc: l, weather: wJson, ts: Date.now() }));
    } catch (e) {
      // try cache
      const c = localStorage.getItem("farm.weather.cache");
      if (c) {
        const parsed = JSON.parse(c);
        setWeather(parsed.weather);
        toast({ title: L.gps.offline, description: L.gps.offlineDesc });
      } else {
        toast({ title: L.gps.error, description: L.gps.errorDesc, variant: "destructive" });
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    localStorage.setItem("farm.weather.loc", JSON.stringify(loc));
    fetchAll(loc);
    if (refreshTimer.current) window.clearInterval(refreshTimer.current);
    refreshTimer.current = window.setInterval(() => fetchAll(loc), 10 * 60 * 1000);
    return () => { if (refreshTimer.current) window.clearInterval(refreshTimer.current); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loc.lat, loc.lon]);

  // ---------- Geocoding search ----------
  useEffect(() => {
    if (search.trim().length < 2) { setSuggestions([]); return; }
    setSearching(true);
    const t = setTimeout(async () => {
      try {
        const r = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(search)}&count=6&language=${lang}&format=json`);
        const j = await r.json();
        const items: GeoLoc[] = (j.results || []).map((x: any) => ({
          name: x.name, lat: x.latitude, lon: x.longitude,
          admin: [x.admin1, x.country].filter(Boolean).join(", "),
        }));
        setSuggestions(items);
      } catch { setSuggestions([]); }
      finally { setSearching(false); }
    }, 350);
    return () => clearTimeout(t);
  }, [search]);

  const detectGPS = () => {
    if (!navigator.geolocation) {
      toast({ title: L.gps.unavailable, description: L.gps.noSupport, variant: "destructive" });
      return;
    }
    toast({ title: L.gps.searchingLoc });
    navigator.geolocation.getCurrentPosition(async (pos) => {
      const { latitude, longitude } = pos.coords;
      try {
        const r = await fetch(`https://geocoding-api.open-meteo.com/v1/reverse?latitude=${latitude}&longitude=${longitude}&language=${lang}&format=json`);
        const j = await r.json();
        const first = j?.results?.[0];
        setLoc({
          name: first?.name || L.yourLocation,
          lat: latitude, lon: longitude,
          admin: first ? [first.admin1, first.country].filter(Boolean).join(", ") : "",
        });
      } catch {
        setLoc({ name: L.yourLocation, lat: latitude, lon: longitude });
      }
    }, () => {
      toast({ title: L.gps.notFound, description: L.gps.grant, variant: "destructive" });
    }, { enableHighAccuracy: true, timeout: 10000 });
  };

  // ---------- Derivations ----------
  const current = weather?.current;
  const wInfo = current ? wcodeInfo(current.weather_code) : wcodeInfo(0);
  const todayIdx = 0;
  const daily = weather?.daily;
  const sunrise = daily?.sunrise?.[todayIdx];
  const sunset = daily?.sunset?.[todayIdx];

  const hourlyChart = useMemo(() => {
    if (!weather?.hourly) return [];
    const now = Date.now();
    const times: string[] = weather.hourly.time;
    const temps: number[] = weather.hourly.temperature_2m;
    const probs: number[] = weather.hourly.precipitation_probability;
    const start = times.findIndex(t => new Date(t).getTime() >= now);
    const s = Math.max(0, start);
    return times.slice(s, s + 24).map((t, i) => ({
      time: new Date(t).toLocaleTimeString(L.locale, { hour: "2-digit", hour12: true }),
      temp: Math.round(temps[s + i]),
      rain: probs[s + i] ?? 0,
    }));
  }, [weather, L.locale]);

  // ---------- Smart alerts (localized) ----------
  const alerts = useMemo(() => {
    if (!weather) return [] as { sev: Severity; icon: any; title: string; desc: string }[];
    const a: { sev: Severity; icon: any; title: string; desc: string }[] = [];
    const c = weather.current;
    const d = weather.daily;
    const next24Rain = (weather.hourly.precipitation || []).slice(0, 24).reduce((s: number, v: number) => s + (v || 0), 0);
    const maxRainProb24 = Math.max(...(weather.hourly.precipitation_probability || []).slice(0, 24));
    const tMax = d.temperature_2m_max?.[0] ?? c.temperature_2m;
    const wMax = d.wind_speed_10m_max?.[0] ?? c.wind_speed_10m;
    const uv = d.uv_index_max?.[0] ?? c.uv_index ?? 0;
    const hum = c.relative_humidity_2m;
    const A = L.alerts;

    if (next24Rain >= 25 || maxRainProb24 >= 80) a.push({ sev: "high", icon: CloudRain, title: A.heavyRain.t, desc: A.heavyRain.d(Math.round(next24Rain)) });
    else if (maxRainProb24 >= 50) a.push({ sev: "medium", icon: CloudRain, title: A.rainLikely.t, desc: A.rainLikely.d(maxRainProb24) });
    else if (next24Rain < 1 && tMax > 32) a.push({ sev: "medium", icon: Droplets, title: A.dry.t, desc: A.dry.d });

    if (tMax >= 40) a.push({ sev: "high", icon: Flame, title: A.heatwave.t, desc: A.heatwave.d(Math.round(tMax)) });
    else if (tMax >= 36) a.push({ sev: "medium", icon: Thermometer, title: A.highTemp.t, desc: A.highTemp.d });

    if (hum >= 85 && tMax >= 25) a.push({ sev: "medium", icon: Bug, title: A.fungal.t, desc: A.fungal.d(hum) });
    if (hum >= 75 && tMax >= 28 && tMax <= 34) a.push({ sev: "info", icon: Bug, title: A.pest.t, desc: A.pest.d });

    if (wMax >= 50) a.push({ sev: "high", icon: Wind, title: A.strongWind.t, desc: A.strongWind.d(Math.round(wMax)) });
    else if (wMax >= 30) a.push({ sev: "medium", icon: Wind, title: A.fastWind.t, desc: A.fastWind.d });

    if (uv >= 8) a.push({ sev: "medium", icon: Sun, title: A.highUV.t, desc: A.highUV.d });
    if (next24Rain >= 75) a.push({ sev: "high", icon: Waves, title: A.flood.t, desc: A.flood.d });
    if (tMax >= 25 && next24Rain < 0.5 && hum < 30) a.push({ sev: "medium", icon: Droplets, title: A.drought.t, desc: A.drought.d });

    const codes: number[] = weather.hourly.weather_code?.slice(0, 24) || [];
    if (codes.some(c => [95, 96, 99].includes(c))) a.push({ sev: "high", icon: CloudLightning, title: A.thunder.t, desc: A.thunder.d });

    if (a.length === 0) a.push({ sev: "safe", icon: ShieldCheck, title: A.allSafe.t, desc: A.allSafe.d });
    return a;
  }, [weather, L]);

  // ---------- AI farming recommendations (rule-based, localized) ----------
  const recos = useMemo(() => {
    if (!weather) return [] as string[];
    const r: string[] = [];
    const c = weather.current;
    const hum = c.relative_humidity_2m;
    const wind = c.wind_speed_10m;
    const next24Rain = (weather.hourly.precipitation || []).slice(0, 24).reduce((s: number, v: number) => s + (v || 0), 0);
    const maxRainProb24 = Math.max(...(weather.hourly.precipitation_probability || []).slice(0, 24));
    const tMax = weather.daily.temperature_2m_max?.[0] ?? c.temperature_2m;
    const R = L.recos;

    if (maxRainProb24 >= 60 || next24Rain >= 5) {
      r.push(R.noIrrig);
      r.push(R.noSpray);
    } else {
      r.push(R.irrigOk);
    }
    if (wind < 15 && maxRainProb24 < 30) r.push(R.spray);
    if (hum >= 80) r.push(R.fungalWatch);
    if (tMax >= 36) r.push(R.extraWater);
    if (tMax < 18) r.push(R.coldSlow);
    if ((weather.daily.uv_index_max?.[0] ?? 0) >= 8) r.push(R.noonNoSpray);
    return r;
  }, [weather, L]);

  const aqiLabel = (v: number | null) => {
    if (v == null) return { txt: "—", cls: "" };
    if (v <= 20) return { txt: L.aqi.excellent, cls: "text-primary" };
    if (v <= 40) return { txt: L.aqi.good, cls: "text-primary" };
    if (v <= 60) return { txt: L.aqi.moderate, cls: "text-amber-600" };
    if (v <= 80) return { txt: L.aqi.poor, cls: "text-orange-600" };
    return { txt: L.aqi.veryPoor, cls: "text-destructive" };
  };

  return (
    <div className="space-y-6">
      {/* Header / location */}
      <Card className="overflow-hidden border-primary/20">
        <CardHeader className="pb-3">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-primary" />
              <div>
                <CardTitle className="text-lg sm:text-xl leading-tight">{loc.name}</CardTitle>
                {loc.admin && <p className="text-xs text-muted-foreground">{loc.admin}</p>}
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Button type="button" size="sm" variant="outline" onClick={detectGPS} className="gap-1">
                <LocateFixed className="h-4 w-4" /> GPS
              </Button>
              <Button type="button" size="sm" variant="outline" onClick={() => fetchAll(loc)} disabled={loading} className="gap-1">
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <RefreshCw className="h-4 w-4" />}
                {L.refresh}
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={L.searchPh}
              className="pl-9"
            />
            {(suggestions.length > 0 || searching) && (
              <div className="absolute z-30 mt-1 w-full rounded-md border bg-popover shadow-lg">
                {searching && <div className="p-3 text-sm text-muted-foreground flex items-center gap-2"><Loader2 className="h-3 w-3 animate-spin" /> {L.searching}</div>}
                {suggestions.map((s, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => { setLoc(s); setSearch(""); setSuggestions([]); }}
                    className="flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-sm hover:bg-accent"
                  >
                    <span className="font-medium">{s.name}</span>
                    <span className="text-xs text-muted-foreground">{s.admin}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
          {lastUpdated && (
            <p className="mt-2 text-xs text-muted-foreground">{L.updated}: {lastUpdated.toLocaleTimeString(L.locale)}</p>
          )}
        </CardContent>
      </Card>

      {/* Current weather hero */}
      <Card className={`relative overflow-hidden border-primary/20 bg-gradient-to-br ${wInfo.bg} backdrop-blur`}>
        <div className="absolute inset-0 -z-0 opacity-30">
          <div className="absolute -top-10 -right-10 h-48 w-48 rounded-full bg-white/40 blur-3xl animate-pulse" />
          <div className="absolute -bottom-12 -left-12 h-56 w-56 rounded-full bg-primary/30 blur-3xl animate-pulse" />
        </div>
        <CardContent className="relative z-10 p-5 sm:p-8">
          {!current ? (
            <div className="flex items-center justify-center py-10"><Loader2 className="h-6 w-6 animate-spin text-primary" /></div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 md:items-center">
              <div className="flex items-center gap-5">
                <div className="rounded-2xl bg-white/40 dark:bg-black/20 p-5 backdrop-blur-md shadow-lg animate-float">
                  <wInfo.Icon className="h-16 w-16 sm:h-20 sm:w-20 text-primary" />
                </div>
                <div>
                  <div className="text-5xl sm:text-6xl font-bold leading-none">{Math.round(current.temperature_2m)}°C</div>
                  <div className="mt-1 text-base sm:text-lg font-medium">{wInfo.label}</div>
                  <div className="text-xs sm:text-sm text-muted-foreground">{L.feelsLike}: {Math.round(current.apparent_temperature)}°C</div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <Stat icon={Droplets} label={L.humidity} value={`${current.relative_humidity_2m}%`} />
                <Stat icon={Wind} label={L.wind} value={`${Math.round(current.wind_speed_10m)} km/h`} />
                <Stat icon={Sun} label={L.uv} value={`${Math.round(current.uv_index ?? 0)}`} />
                <Stat icon={CloudRain} label={L.rainChance} value={`${weather?.hourly?.precipitation_probability?.[0] ?? 0}%`} />
                <Stat icon={Sunrise} label={L.sunrise} value={sunrise ? fmtTime(sunrise) : "—"} />
                <Stat icon={Sunset} label={L.sunset} value={sunset ? fmtTime(sunset) : "—"} />
                <Stat icon={Gauge} label={L.aq} value={aqiLabel(air.aqi).txt} valueClass={aqiLabel(air.aqi).cls} />
                <Stat icon={Thermometer} label={L.todayMaxMin} value={daily ? `${Math.round(daily.temperature_2m_max[0])}°/${Math.round(daily.temperature_2m_min[0])}°` : "—"} />
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Hourly chart */}
      {hourlyChart.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base sm:text-lg">{L.next24}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={hourlyChart} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="tempG" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.5} />
                      <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="rainG" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.5} />
                      <stop offset="100%" stopColor="#3b82f6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                  <XAxis dataKey="time" tick={{ fontSize: 11 }} interval={2} />
                  <YAxis yAxisId="t" tick={{ fontSize: 11 }} />
                  <YAxis yAxisId="r" orientation="right" hide domain={[0, 100]} />
                  <Tooltip
                    contentStyle={{ background: "hsl(var(--popover))", border: "1px solid hsl(var(--border))", borderRadius: 8, fontSize: 12 }}
                    formatter={(v: any, n: string) => [n === "temp" ? `${v}°C` : `${v}%`, n === "temp" ? L.temp : L.rain]}
                  />
                  <Area yAxisId="t" type="monotone" dataKey="temp" stroke="hsl(var(--primary))" fill="url(#tempG)" strokeWidth={2} />
                  <Area yAxisId="r" type="monotone" dataKey="rain" stroke="#3b82f6" fill="url(#rainG)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      )}

      {/* 7 day forecast */}
      {daily && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base sm:text-lg">{L.sevenDay}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 sm:gap-3">
              {daily.time.map((t: string, i: number) => {
                const info = wcodeInfo(daily.weather_code[i]);
                return (
                  <div key={t} className={`rounded-xl border bg-gradient-to-br ${info.bg} p-3 text-center transition-transform hover:scale-105`}>
                    <div className="text-xs font-medium text-muted-foreground">{i === 0 ? L.today : dayName(t)}</div>
                    <info.Icon className="mx-auto my-2 h-8 w-8 text-primary" />
                    <div className="text-sm font-semibold">{Math.round(daily.temperature_2m_max[i])}° / {Math.round(daily.temperature_2m_min[i])}°</div>
                    <div className="mt-1 text-[11px] text-sky-700 dark:text-sky-300 flex items-center justify-center gap-1">
                      <CloudRain className="h-3 w-3" /> {daily.precipitation_probability_max[i] ?? 0}%
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Alerts grid */}
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
              <AlertTriangle className="h-5 w-5 text-amber-500" />
              {L.alertsTitle}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {alerts.map((a, i) => (
              <div key={i} className={`flex gap-3 rounded-lg border p-3 ${sevClasses[a.sev]} animate-fade-in`}>
                <a.icon className="h-5 w-5 shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-semibold text-sm">{a.title}</p>
                    <Badge variant="outline" className="text-[10px]">
                      {L.sev[a.sev]}
                    </Badge>
                  </div>
                  <p className="text-xs sm:text-sm opacity-90 mt-1">{a.desc}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
              <Sprout className="h-5 w-5 text-primary" />
              {L.recosTitle}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {recos.length === 0 ? (
              <p className="text-sm text-muted-foreground">{L.recosLoading}</p>
            ) : (
              <ul className="space-y-2">
                {recos.map((r, i) => (
                  <li key={i} className="rounded-lg border bg-card/50 p-3 text-sm leading-relaxed animate-fade-in">{r}</li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

const Stat = ({ icon: Icon, label, value, valueClass = "" }: { icon: any; label: string; value: string; valueClass?: string }) => (
  <div className="flex items-center gap-2 rounded-xl bg-white/50 dark:bg-black/20 p-2.5 backdrop-blur-md border border-white/40">
    <Icon className="h-4 w-4 text-primary shrink-0" />
    <div className="min-w-0">
      <div className="text-[10px] sm:text-xs text-muted-foreground leading-tight">{label}</div>
      <div className={`text-sm font-semibold leading-tight ${valueClass}`}>{value}</div>
    </div>
  </div>
);

export default WeatherDashboard;