import type { LangCode } from "@/contexts/LanguageContext";

// Pick the right language dictionary, falling back to English.
export function pick<T>(lang: LangCode, dict: { en: T; hi?: T; mr?: T }): T {
  if (lang === "hi" && dict.hi) return dict.hi;
  if (lang === "mr" && dict.mr) return dict.mr;
  return dict.en;
}

// ---------- FarmCalculator ----------
export const cropLabels = {
  en: { wheat: "Wheat", rice: "Rice", corn: "Maize", soybeans: "Soybean", cotton: "Cotton" },
  hi: { wheat: "गेहूँ", rice: "चावल", corn: "मक्का", soybeans: "सोयाबीन", cotton: "कपास" },
  mr: { wheat: "गहू", rice: "भात", corn: "मका", soybeans: "सोयाबीन", cotton: "कापूस" },
};

export const calcUnits = {
  en: { kg: "kg", liters: "liters", season: "for the whole season" },
  hi: { kg: "किलो", liters: "लीटर", season: "पूरे मौसम के लिए" },
  mr: { kg: "किलो", liters: "लिटर", season: "संपूर्ण हंगामासाठी" },
};

// ---------- DailyTips ----------
export const dailyTips = {
  en: [
    { title: "Water Management", tip: "Water crops early morning or evening to minimize evaporation and maximize absorption." },
    { title: "Soil Health", tip: "Use organic compost regularly to improve soil structure, water retention and nutrients." },
    { title: "Crop Rotation", tip: "Rotate crops each season to maintain soil nutrients and reduce pest pressure." },
    { title: "Pest Prevention", tip: "Encourage beneficial insects and use organic methods to manage harmful pests naturally." },
    { title: "Watch the Weather", tip: "Check forecasts regularly and plan major field work for favourable conditions." },
    { title: "Seed Selection", tip: "Choose disease-resistant seeds suited to your local climate for better yields." },
  ],
  hi: [
    { title: "जल प्रबंधन", tip: "वाष्पीकरण कम और सोखन ज़्यादा हो, इसके लिए फसलों को सुबह जल्दी या शाम को पानी दें।" },
    { title: "मिट्टी की सेहत", tip: "मिट्टी की संरचना, जल धारण और पोषण बढ़ाने के लिए नियमित जैविक खाद का प्रयोग करें।" },
    { title: "फसल चक्र", tip: "मिट्टी की उर्वरता बनाए रखने और कीटों को कम करने के लिए हर मौसम में फसल चक्र अपनाएँ।" },
    { title: "कीट रोकथाम", tip: "हानिकारक कीटों को कम करने के लिए लाभकारी कीटों और जैविक उपायों का उपयोग करें।" },
    { title: "मौसम पर ध्यान", tip: "मौसम पूर्वानुमान नियमित देखें और बड़े कृषि कार्य अनुकूल मौसम में ही करें।" },
    { title: "बीज चयन", tip: "बेहतर उत्पादन के लिए रोग-प्रतिरोधी और स्थानीय जलवायु के अनुकूल बीज चुनें।" },
  ],
  mr: [
    { title: "पाणी व्यवस्थापन", tip: "बाष्पीभवन कमी आणि शोषण जास्त होण्यासाठी पिकांना सकाळी लवकर किंवा संध्याकाळी पाणी द्या." },
    { title: "मातीचे आरोग्य", tip: "मातीची रचना, पाणी धरून ठेवण्याची क्षमता आणि पोषण वाढवण्यासाठी नियमित सेंद्रिय कंपोस्ट वापरा." },
    { title: "पीक फेरपालट", tip: "मातीतील पोषण टिकवण्यासाठी आणि कीड कमी करण्यासाठी प्रत्येक हंगामात पीक फेरपालट करा." },
    { title: "कीड प्रतिबंध", tip: "हानिकारक कीड नैसर्गिकरीत्या कमी करण्यासाठी उपयुक्त कीटक आणि सेंद्रिय उपायांचा वापर करा." },
    { title: "हवामान लक्षात ठेवा", tip: "हवामान अंदाज नियमित तपासा आणि मोठी शेतीकामे अनुकूल परिस्थितीतच नियोजित करा." },
    { title: "बियाणे निवड", tip: "चांगल्या उत्पादनासाठी रोगप्रतिकारक आणि स्थानिक हवामानाला योग्य बियाणे निवडा." },
  ],
};

// ---------- SeasonCalendar ----------
type Crop = { name: string; type: string; months: string };
type SeasonSet = { spring: Crop[]; summer: Crop[]; fall: Crop[]; winter: Crop[] };

export const seasonCrops: { en: SeasonSet; hi: SeasonSet; mr: SeasonSet } = {
  en: {
    spring: [
      { name: "Tomato", type: "Vegetable", months: "Mar-May" },
      { name: "Lettuce", type: "Leafy", months: "Mar-Apr" },
      { name: "Carrot", type: "Root", months: "Mar-May" },
      { name: "Pea", type: "Pulse", months: "Mar-Apr" },
      { name: "Spinach", type: "Leafy", months: "Mar-May" },
    ],
    summer: [
      { name: "Maize", type: "Grain", months: "Jun-Aug" },
      { name: "Chilli", type: "Vegetable", months: "Jun-Aug" },
      { name: "Cucumber", type: "Vegetable", months: "Jun-Jul" },
      { name: "Watermelon", type: "Fruit", months: "Jun-Aug" },
      { name: "Beans", type: "Pulse", months: "Jun-Aug" },
    ],
    fall: [
      { name: "Broccoli", type: "Vegetable", months: "Sep-Nov" },
      { name: "Cabbage", type: "Vegetable", months: "Sep-Oct" },
      { name: "Radish", type: "Root", months: "Sep-Nov" },
      { name: "Kale", type: "Leafy", months: "Sep-Nov" },
      { name: "Garlic", type: "Bulb", months: "Oct-Nov" },
    ],
    winter: [
      { name: "Wheat", type: "Grain", months: "Dec-Feb" },
      { name: "Onion", type: "Bulb", months: "Dec-Jan" },
      { name: "Brussels Sprout", type: "Vegetable", months: "Dec-Feb" },
      { name: "Leek", type: "Vegetable", months: "Dec-Feb" },
      { name: "Winter Lettuce", type: "Leafy", months: "Dec-Feb" },
    ],
  },
  hi: {
    spring: [
      { name: "टमाटर", type: "सब्ज़ी", months: "मार्च-मई" },
      { name: "लेट्यूस", type: "पत्तेदार", months: "मार्च-अप्रैल" },
      { name: "गाजर", type: "जड़", months: "मार्च-मई" },
      { name: "मटर", type: "दलहन", months: "मार्च-अप्रैल" },
      { name: "पालक", type: "पत्तेदार", months: "मार्च-मई" },
    ],
    summer: [
      { name: "मक्का", type: "अनाज", months: "जून-अगस्त" },
      { name: "मिर्च", type: "सब्ज़ी", months: "जून-अगस्त" },
      { name: "खीरा", type: "सब्ज़ी", months: "जून-जुलाई" },
      { name: "तरबूज़", type: "फल", months: "जून-अगस्त" },
      { name: "फलियाँ", type: "दलहन", months: "जून-अगस्त" },
    ],
    fall: [
      { name: "ब्रोकोली", type: "सब्ज़ी", months: "सितंबर-नवंबर" },
      { name: "पत्ता गोभी", type: "सब्ज़ी", months: "सितंबर-अक्टूबर" },
      { name: "मूली", type: "जड़", months: "सितंबर-नवंबर" },
      { name: "केल", type: "पत्तेदार", months: "सितंबर-नवंबर" },
      { name: "लहसुन", type: "कंद", months: "अक्टूबर-नवंबर" },
    ],
    winter: [
      { name: "गेहूँ", type: "अनाज", months: "दिसंबर-फरवरी" },
      { name: "प्याज़", type: "कंद", months: "दिसंबर-जनवरी" },
      { name: "ब्रसेल्स स्प्राउट", type: "सब्ज़ी", months: "दिसंबर-फरवरी" },
      { name: "लीक", type: "सब्ज़ी", months: "दिसंबर-फरवरी" },
      { name: "शीत लेट्यूस", type: "पत्तेदार", months: "दिसंबर-फरवरी" },
    ],
  },
  mr: {
    spring: [
      { name: "टोमॅटो", type: "भाजीपाला", months: "मार्च-मे" },
      { name: "लेट्यूस", type: "पालेभाजी", months: "मार्च-एप्रिल" },
      { name: "गाजर", type: "मुळभाजी", months: "मार्च-मे" },
      { name: "वाटाणा", type: "कडधान्य", months: "मार्च-एप्रिल" },
      { name: "पालक", type: "पालेभाजी", months: "मार्च-मे" },
    ],
    summer: [
      { name: "मका", type: "धान्य", months: "जून-ऑगस्ट" },
      { name: "मिरची", type: "भाजीपाला", months: "जून-ऑगस्ट" },
      { name: "काकडी", type: "भाजीपाला", months: "जून-जुलै" },
      { name: "कलिंगड", type: "फळपीक", months: "जून-ऑगस्ट" },
      { name: "शेंगा", type: "कडधान्य", months: "जून-ऑगस्ट" },
    ],
    fall: [
      { name: "ब्रोकोली", type: "भाजीपाला", months: "सप्टेंबर-नोव्हेंबर" },
      { name: "कोबी", type: "भाजीपाला", months: "सप्टेंबर-ऑक्टोबर" },
      { name: "मुळा", type: "मुळभाजी", months: "सप्टेंबर-नोव्हेंबर" },
      { name: "केल", type: "पालेभाजी", months: "सप्टेंबर-नोव्हेंबर" },
      { name: "लसूण", type: "कंदपीक", months: "ऑक्टोबर-नोव्हेंबर" },
    ],
    winter: [
      { name: "गहू", type: "धान्य", months: "डिसेंबर-फेब्रुवारी" },
      { name: "कांदा", type: "कंदपीक", months: "डिसेंबर-जानेवारी" },
      { name: "ब्रसल्स स्प्राउट", type: "भाजीपाला", months: "डिसेंबर-फेब्रुवारी" },
      { name: "लीक", type: "भाजीपाला", months: "डिसेंबर-फेब्रुवारी" },
      { name: "हिवाळी लेट्यूस", type: "पालेभाजी", months: "डिसेंबर-फेब्रुवारी" },
    ],
  },
};

// ---------- WeatherDashboard ----------
export const weatherI18n = {
  en: {
    locale: "en-IN",
    defaultLocName: "Pune", defaultLocAdmin: "Maharashtra", yourLocation: "Your Location",
    refresh: "Refresh", searchPh: "Search a village or city (e.g. Nashik, Solapur)",
    searching: "Searching...", updated: "Updated",
    feelsLike: "Feels like", humidity: "Humidity", wind: "Wind", uv: "UV index",
    rainChance: "Rain chance", sunrise: "Sunrise", sunset: "Sunset",
    aq: "Air quality", todayMaxMin: "Today max/min",
    next24: "Next 24 hours forecast", sevenDay: "7-day forecast", today: "Today",
    temp: "Temperature", rain: "Rain",
    alertsTitle: "Farm & disaster alerts", recosTitle: "Smart farm recommendations",
    recosLoading: "Preparing recommendations...",
    sev: { high: "High", medium: "Medium", safe: "Safe", info: "Info" },
    gps: { unavailable: "GPS unavailable", noSupport: "Your browser does not support location.",
      searchingLoc: "Detecting location...", notFound: "Location not found", grant: "Please grant location permission.",
      offline: "Showing offline data", offlineDesc: "Could not fetch fresh data.", error: "Error", errorDesc: "Could not fetch weather." },
    aqi: { excellent: "Excellent", good: "Good", moderate: "Moderate", poor: "Poor", veryPoor: "Very Poor" },
    wcode: {
      clear: "Clear sky", partly: "Partly cloudy", cloudy: "Cloudy", fog: "Fog",
      drizzle: "Light drizzle", rain: "Rain", snow: "Snow", thunder: "Thunderstorm", default: "Weather",
    },
    days: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    alerts: {
      heavyRain: { t: "Heavy rain alert", d: (mm: number) => `About ${mm} mm rain expected in next 24h. Prevent water-logging in the field.` },
      rainLikely: { t: "Rain likely", d: (p: number) => `Rain chance ${p}%. Avoid spraying.` },
      dry: { t: "Dry weather", d: "No rain — plan water use carefully." },
      heatwave: { t: "Heatwave", d: (m: number) => `Max temperature ${m}°C. Avoid afternoon work.` },
      highTemp: { t: "High temperature", d: "Keep livestock in shade and water crops well." },
      fungal: { t: "Fungal disease risk", d: (h: number) => `Humidity ${h}% — leaf & fruit spot disease may rise.` },
      pest: { t: "Pest outbreak possible", d: "Temperature & humidity favour pests — scout fields regularly." },
      strongWind: { t: "Strong wind alert", d: (w: number) => `Wind speed ${w} km/h — avoid spraying and support saplings.` },
      fastWind: { t: "Fast winds", d: "Not a good time for spraying." },
      highUV: { t: "High UV index", d: "Cover head and drink water when working in the field." },
      flood: { t: "Flood risk", d: "Excess rain may water-log fields — check drainage." },
      drought: { t: "Drought-like conditions", d: "Dry weather — use water sparingly." },
      thunder: { t: "Thunderstorm", d: "Avoid open ground to prevent lightning danger." },
      allSafe: { t: "All safe", d: "No active weather alerts." },
    },
    recos: {
      noIrrig: "💧 Rain expected — no need to irrigate today.",
      noSpray: "🚫 Avoid pesticide/fertilizer spraying — rain can wash it away.",
      irrigOk: "✅ Good day for irrigation — evening watering is best.",
      spray: "🌬️ Good spraying weather — pick 6–9 AM or 4–6 PM.",
      fungalWatch: "🍄 Fungal disease risk — scout crops regularly.",
      extraWater: "☀️ Give crops extra water and use mulching.",
      coldSlow: "🌡️ Cool weather slows growth — apply micro-nutrients as needed.",
      noonNoSpray: "🧴 Avoid spraying in midday sun.",
    },
  },
  hi: {
    locale: "hi-IN",
    defaultLocName: "पुणे", defaultLocAdmin: "महाराष्ट्र", yourLocation: "आपका स्थान",
    refresh: "रीफ्रेश", searchPh: "गाँव या शहर खोजें (जैसे: नाशिक, सोलापुर)",
    searching: "खोज रहे हैं...", updated: "अपडेट",
    feelsLike: "महसूस होता है", humidity: "नमी", wind: "हवा", uv: "UV सूचकांक",
    rainChance: "बारिश की संभावना", sunrise: "सूर्योदय", sunset: "सूर्यास्त",
    aq: "हवा गुणवत्ता", todayMaxMin: "आज अधिकतम/न्यूनतम",
    next24: "अगले 24 घंटों का पूर्वानुमान", sevenDay: "7 दिन का पूर्वानुमान", today: "आज",
    temp: "तापमान", rain: "बारिश",
    alertsTitle: "कृषि व आपदा अलर्ट", recosTitle: "कृषि के लिए स्मार्ट सिफारिशें",
    recosLoading: "सिफारिशें तैयार हो रही हैं...",
    sev: { high: "उच्च", medium: "मध्यम", safe: "सुरक्षित", info: "जानकारी" },
    gps: { unavailable: "GPS उपलब्ध नहीं", noSupport: "आपका ब्राउज़र स्थान सपोर्ट नहीं करता.",
      searchingLoc: "स्थान खोज रहे हैं...", notFound: "स्थान नहीं मिला", grant: "स्थान की अनुमति दें.",
      offline: "ऑफ़लाइन डेटा दिखाया", offlineDesc: "नया डेटा नहीं मिल सका.", error: "त्रुटि", errorDesc: "मौसम जानकारी नहीं मिली." },
    aqi: { excellent: "उत्तम", good: "अच्छी", moderate: "मध्यम", poor: "खराब", veryPoor: "बहुत खराब" },
    wcode: {
      clear: "साफ़ आसमान", partly: "आंशिक बादल", cloudy: "बादलयुक्त", fog: "कोहरा",
      drizzle: "हल्की बूँदाबाँदी", rain: "बारिश", snow: "बर्फबारी", thunder: "गरज के साथ तूफान", default: "मौसम",
    },
    days: ["रवि", "सोम", "मंगल", "बुध", "गुरु", "शुक्र", "शनि"],
    alerts: {
      heavyRain: { t: "भारी बारिश की चेतावनी", d: (mm: number) => `अगले 24 घंटों में लगभग ${mm} मि.मी. बारिश. खेत में पानी जमा न हो इसका ध्यान रखें.` },
      rainLikely: { t: "बारिश की संभावना", d: (p: number) => `बारिश की संभावना ${p}%. छिड़काव से बचें.` },
      dry: { t: "सूखा मौसम", d: "बारिश नहीं — पानी का उचित प्रबंधन करें." },
      heatwave: { t: "लू", d: (m: number) => `अधिकतम तापमान ${m}°C. दोपहर के काम टालें.` },
      highTemp: { t: "ऊँचा तापमान", d: "जानवरों को छाया में रखें और फसलों को पर्याप्त पानी दें." },
      fungal: { t: "फफूँद रोग का खतरा", d: (h: number) => `नमी ${h}% — पत्ती/फल पर धब्बों का प्रकोप बढ़ सकता है.` },
      pest: { t: "कीट प्रकोप संभव", d: "तापमान व नमी कीटों के अनुकूल — फसल का नियमित निरीक्षण करें." },
      strongWind: { t: "तेज़ हवा चेतावनी", d: (w: number) => `हवा की गति ${w} km/h — छिड़काव टालें व पौधों को सहारा दें.` },
      fastWind: { t: "तेज़ हवाएँ", d: "छिड़काव के लिए सही समय नहीं." },
      highUV: { t: "उच्च UV सूचकांक", d: "खेत में काम करते समय सिर ढकें और पानी पीते रहें." },
      flood: { t: "बाढ़ का खतरा", d: "अत्यधिक बारिश से खेत में पानी जमा हो सकता है — निकासी देखें." },
      drought: { t: "सूखे जैसी स्थिति", d: "मौसम सूखा — पानी बचाकर इस्तेमाल करें." },
      thunder: { t: "गरज के साथ तूफान", d: "बिजली के खतरे से बचने के लिए खुले मैदान में न जाएँ." },
      allSafe: { t: "सब सुरक्षित", d: "इस समय कोई मौसम चेतावनी नहीं." },
    },
    recos: {
      noIrrig: "💧 बारिश संभव — आज सिंचाई की ज़रूरत नहीं.",
      noSpray: "🚫 कीटनाशक/उर्वरक छिड़काव टालें — बारिश इसे बहा सकती है.",
      irrigOk: "✅ सिंचाई के लिए अच्छा दिन — शाम को पानी देना सर्वोत्तम.",
      spray: "🌬️ छिड़काव के लिए अनुकूल — सुबह 6–9 या शाम 4–6 चुनें.",
      fungalWatch: "🍄 फफूँद रोग का खतरा — फसलों का नियमित निरीक्षण करें.",
      extraWater: "☀️ फसलों को अतिरिक्त पानी दें व मल्चिंग करें.",
      coldSlow: "🌡️ ठंड से वृद्धि धीमी — आवश्यकतानुसार सूक्ष्म पोषण दें.",
      noonNoSpray: "🧴 दोपहरी धूप में छिड़काव टालें.",
    },
  },
  mr: {
    locale: "mr-IN",
    defaultLocName: "पुणे", defaultLocAdmin: "महाराष्ट्र", yourLocation: "तुमचे स्थान",
    refresh: "रिफ्रेश", searchPh: "गाव किंवा शहर शोधा (उदा: नाशिक, सोलापूर)",
    searching: "शोधत आहे...", updated: "अद्ययावत",
    feelsLike: "जाणवते", humidity: "आर्द्रता", wind: "वारा", uv: "UV निर्देशांक",
    rainChance: "पावसाची शक्यता", sunrise: "सूर्योदय", sunset: "सूर्यास्त",
    aq: "हवा गुणवत्ता", todayMaxMin: "आजचे कमाल/किमान",
    next24: "पुढील २४ तासांचा अंदाज", sevenDay: "७ दिवसांचा अंदाज", today: "आज",
    temp: "तापमान", rain: "पाऊस",
    alertsTitle: "शेती व आपत्ती इशारे", recosTitle: "शेतीसाठी स्मार्ट शिफारसी",
    recosLoading: "शिफारसी तयार होत आहेत...",
    sev: { high: "उच्च", medium: "मध्यम", safe: "सुरक्षित", info: "माहिती" },
    gps: { unavailable: "GPS उपलब्ध नाही", noSupport: "तुमचा ब्राउझर लोकेशन सपोर्ट करत नाही.",
      searchingLoc: "स्थान शोधत आहे...", notFound: "स्थान मिळाले नाही", grant: "लोकेशन परवानगी द्या.",
      offline: "ऑफलाइन माहिती दाखवली", offlineDesc: "नवीन डेटा मिळवण्यात अडचण आली.", error: "त्रुटी", errorDesc: "हवामान माहिती मिळवता आली नाही." },
    aqi: { excellent: "उत्तम", good: "चांगली", moderate: "मध्यम", poor: "खराब", veryPoor: "अत्यंत खराब" },
    wcode: {
      clear: "स्वच्छ आकाश", partly: "अंशतः ढगाळ", cloudy: "ढगाळ हवामान", fog: "धुके",
      drizzle: "हलकी रिमझिम", rain: "पाऊस", snow: "हिमवृष्टी", thunder: "मेघगर्जना व वादळ", default: "हवामान",
    },
    days: ["रवि", "सोम", "मंगळ", "बुध", "गुरु", "शुक्र", "शनि"],
    alerts: {
      heavyRain: { t: "मुसळधार पावसाचा इशारा", d: (mm: number) => `पुढील २४ तासांत अंदाजे ${mm} मि.मी. पाऊस. शेतात पाणी साचू नये यासाठी काळजी घ्या.` },
      rainLikely: { t: "पावसाची शक्यता", d: (p: number) => `पाऊस होण्याची शक्यता ${p}%. फवारणी टाळा.` },
      dry: { t: "कोरडे हवामान", d: "पाऊस नाही — पाण्याचे योग्य नियोजन करा." },
      heatwave: { t: "उष्णतेची लाट", d: (m: number) => `कमाल तापमान ${m}°C. दुपारच्या वेळी कामे टाळा.` },
      highTemp: { t: "जास्त तापमान", d: "जनावरांना सावलीत ठेवा व पिकांना पुरेसे पाणी द्या." },
      fungal: { t: "बुरशीजन्य रोगांचा धोका", d: (h: number) => `आर्द्रता ${h}% — फळ व पानावरील डागांचा प्रादुर्भाव वाढू शकतो.` },
      pest: { t: "किडींचा प्रादुर्भाव शक्य", d: "तापमान व आर्द्रता किडींसाठी अनुकूल — पीक नियमित निरीक्षण करा." },
      strongWind: { t: "जोरदार वाऱ्याचा इशारा", d: (w: number) => `वाऱ्याचा वेग ${w} km/h — फवारणी टाळा व आधार रोपांना द्या.` },
      fastWind: { t: "वेगवान वारा", d: "फवारणीसाठी योग्य वेळ नाही." },
      highUV: { t: "जास्त UV निर्देशांक", d: "शेतात काम करताना डोके झाका व पाणी प्या." },
      flood: { t: "पूरस्थितीचा धोका", d: "अत्याधिक पावसामुळे शेतात पाणी साचू शकते — निचरा तपासा." },
      drought: { t: "दुष्काळसदृश परिस्थिती", d: "हवामान कोरडे — पाण्याचा वापर काटकसरीने करा." },
      thunder: { t: "मेघगर्जनेसह वादळ", d: "विद्युत संकट टाळण्यासाठी मोकळ्या मैदानात जाऊ नका." },
      allSafe: { t: "सर्व सुरक्षित", d: "सध्या कोणताही हवामान इशारा नाही." },
    },
    recos: {
      noIrrig: "💧 पाऊस अपेक्षित — आज सिंचन करण्याची गरज नाही.",
      noSpray: "🚫 कीटकनाशक/खत फवारणी टाळा — पाऊस फवारणी धुऊन टाकू शकतो.",
      irrigOk: "✅ सिंचनासाठी योग्य दिवस — संध्याकाळी पाणी देणे सर्वोत्तम.",
      spray: "🌬️ फवारणीसाठी अनुकूल हवामान — सकाळी ६–९ किंवा संध्याकाळी ४–६ वेळ निवडा.",
      fungalWatch: "🍄 बुरशीजन्य रोगांचा धोका — पिकांचे नियमित निरीक्षण करा.",
      extraWater: "☀️ पिकांना अतिरिक्त पाणी द्या व मल्चिंगचा वापर करा.",
      coldSlow: "🌡️ थंडीमुळे पीक संथ वाढेल — आवश्यकतेनुसार सूक्ष्म पोषण द्या.",
      noonNoSpray: "🧴 दुपारच्या उन्हात फवारणी टाळा.",
    },
  },
};