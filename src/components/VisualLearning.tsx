import { useEffect, useState } from "react";
import { Card } from "./ui/card";
import { Dialog, DialogContent } from "./ui/dialog";
import { Skeleton } from "./ui/skeleton";
import { ImageIcon, Sparkles } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const PEXELS_KEY = "pJ2e3akTdndrS6kaxityCpKNjks8xaRNW3cukET3MiTj2JJwT1qMS05v";

// Map non-English farming terms → English for better Pexels/YouTube results
const TERM_MAP: Record<string, string> = {
  // crops
  "टोमॅटो": "tomato", "टमाटर": "tomato",
  "कांदा": "onion", "प्याज": "onion",
  "बटाटा": "potato", "आलू": "potato",
  "गहू": "wheat", "गेहूं": "wheat",
  "तांदूळ": "rice", "धान": "rice", "भात": "rice",
  "ऊस": "sugarcane", "गन्ना": "sugarcane",
  "मका": "maize corn", "मक्का": "maize corn",
  "कापूस": "cotton", "कपास": "cotton",
  "सोयाबीन": "soybean",
  "मिरची": "chili pepper", "मिर्ची": "chili pepper", "मिर्च": "chili pepper",
  "वांगी": "brinjal eggplant", "बैंगन": "brinjal eggplant",
  "भेंडी": "okra",
  "द्राक्ष": "grapes", "अंगूर": "grapes",
  "आंबा": "mango", "आम": "mango",
  "केळी": "banana", "केला": "banana",
  "डाळिंब": "pomegranate", "अनार": "pomegranate",
  // issues
  "रोग": "crop disease", "बीमारी": "crop disease",
  "कीड": "pest insect", "कीट": "pest insect",
  "बुरशी": "fungus crop", "फफूंद": "fungus crop",
  "पिवळी पानं": "yellow leaves plant", "पीले पत्ते": "yellow leaves plant",
  "पाणी": "irrigation farm", "सिंचन": "irrigation farm", "सिंचाई": "irrigation farm",
  "ठिबक": "drip irrigation",
  "खत": "fertilizer farm", "उर्वरक": "fertilizer farm",
  "बियाणे": "seeds farming", "बीज": "seeds farming",
  "माती": "soil farming", "मिट्टी": "soil farming",
  "पाऊस": "rain farm", "बारिश": "rain farm",
  "कापणी": "harvest crop", "कटाई": "harvest crop",
  "पेरणी": "sowing seeds", "बुवाई": "sowing seeds",
};

interface PexelsPhoto {
  id: number;
  src: { medium: string; large: string; original: string };
  alt?: string;
  photographer: string;
}

function extractKeywords(text: string): string {
  if (!text) return "agriculture farming india";
  const tokens: string[] = [];
  for (const key of Object.keys(TERM_MAP)) {
    if (text.includes(key)) tokens.push(TERM_MAP[key]);
  }
  // also pick latin words (likely english crop / disease names from AI text)
  const latin = text.match(/[A-Za-z][A-Za-z-]{3,}/g) || [];
  const stop = new Set(["this","that","with","from","have","your","crop","plant","leaves","disease","farm","farming","agriculture","please","about"]);
  for (const w of latin.slice(0, 8)) {
    const lw = w.toLowerCase();
    if (!stop.has(lw)) tokens.push(lw);
  }
  const uniq = Array.from(new Set(tokens)).slice(0, 4);
  if (uniq.length === 0) return "agriculture farming crop india";
  return uniq.join(" ") + " farm";
}

const labels: Record<string, { title: string; subtitle: string; images: string; videos: string; openYT: string; photoBy: string; empty: string }> = {
  mr: { title: "दृश्य शेती मार्गदर्शक", subtitle: "AI उत्तरांशी संबंधित फोटो आणि व्हिडिओ", images: "संबंधित फोटो", videos: "शिकवणी व्हिडिओ", openYT: "YouTube वर पहा", photoBy: "फोटो:", empty: "विषयाबद्दल विचारा, इथे संबंधित दृश्य दिसतील." },
  hi: { title: "विज़ुअल खेती गाइड", subtitle: "AI उत्तर से जुड़ी तस्वीरें और वीडियो", images: "संबंधित तस्वीरें", videos: "ट्यूटोरियल वीडियो", openYT: "YouTube पर देखें", photoBy: "फोटो:", empty: "विषय पूछें, यहाँ संबंधित विज़ुअल दिखेंगे." },
  en: { title: "Visual Farming Guide", subtitle: "Photos and videos related to the AI answer", images: "Related photos", videos: "Tutorial videos", openYT: "Watch on YouTube", photoBy: "Photo:", empty: "Ask a question and related visuals will appear here." },
};

interface Props {
  query: string; // last assistant content or topic
}

const VisualLearning = ({ query }: Props) => {
  const { lang } = useLanguage();
  const L = labels[lang] || labels.en;
  const [photos, setPhotos] = useState<PexelsPhoto[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [keywords, setKeywords] = useState("");

  useEffect(() => {
    if (!query || query.trim().length < 4) return;
    const kw = extractKeywords(query);
    setKeywords(kw);
    let cancelled = false;
    setLoading(true);
    setError(false);
    fetch(`https://api.pexels.com/v1/search?query=${encodeURIComponent(kw)}&per_page=8&orientation=landscape`, {
      headers: { Authorization: PEXELS_KEY },
    })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((data) => {
        if (cancelled) return;
        setPhotos(data.photos || []);
      })
      .catch(() => !cancelled && setError(true))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [query]);

  if (!query) {
    return (
      <Card className="p-6 text-center text-muted-foreground text-sm border-dashed">
        <Sparkles className="h-8 w-8 mx-auto mb-2 text-primary/60" />
        {L.empty}
      </Card>
    );
  }

  return (
    <Card className="overflow-hidden shadow-xl animate-fade-in">
      <div className="p-4 sm:p-5 border-b bg-gradient-to-r from-primary/10 to-accent/10">
        <h3 className="text-lg sm:text-xl font-bold flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" />
          {L.title}
        </h3>
        <p className="text-xs sm:text-sm text-muted-foreground mt-1">{L.subtitle}</p>
      </div>

      <div className="p-4 sm:p-5 space-y-6">
        {/* Images */}
        <div>
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <ImageIcon className="h-4 w-4 text-primary" />
            {L.images}
          </h4>
          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="aspect-square rounded-lg" />
              ))}
            </div>
          ) : error || photos.length === 0 ? (
            <p className="text-sm text-muted-foreground">—</p>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {photos.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPreview(p.src.large)}
                  className="group relative aspect-square overflow-hidden rounded-lg border bg-muted focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <img
                    src={p.src.medium}
                    alt={p.alt || keywords}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <p className="text-[10px] text-white truncate">{L.photoBy} {p.photographer}</p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <Dialog open={!!preview} onOpenChange={(o) => !o && setPreview(null)}>
        <DialogContent className="max-w-4xl p-2 bg-background">
          {preview && (
            <img src={preview} alt="preview" className="w-full h-auto rounded-md" />
          )}
        </DialogContent>
      </Dialog>
    </Card>
  );
};

export default VisualLearning;