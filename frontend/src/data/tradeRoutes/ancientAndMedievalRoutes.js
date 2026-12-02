export const ancientAndMedievalRoutes = [
  // ================== A. ANCIENT BENGAL (200 BCE – 700 CE) ==================
  {
    id: "AN-01",
    name: "তাম্রলিপ্ত → শ্রীলঙ্কা উপকূলীয় সামুদ্রিক রুট",
    routeType: "maritime",
    historicalPeriod: "ancient_bengal",
    periodLabel: "খ্রিস্টপূর্ব ২৫০ অব্দ – ৭০০ খ্রিস্টাব্দ (Ancient)",
    startYear: -250,
    endYear: 700,
    earliestEvidenceYear: -250,
    peakActivityStart: -200,
    peakActivityEnd: 550,
    lastKnownEvidenceYear: 700,
    datePrecision: "Century-level",
    dateNotes: "মৌর্য সম্রাট অশোকের দূত প্রেরণ থেকে চীনা পরিব্রাজক ফা-হিয়েনের (৫ম শতাব্দী) সমুদ্রযাত্রা পর্যন্ত প্রমাণিত।",
    directOrNetwork: "Direct Coastal Maritime",
    origin: { name: "তাম্রলিপ্ত (বর্তমান তমলুক)", country: "ভারত (প্রাচীন বাংলা)", latitude: 22.2950, longitude: 87.9200 },
    destination: { name: "মান্তাই ও অনুরাধাপুর বন্দর", country: "শ্রীলঙ্কা", latitude: 8.9500, longitude: 79.9000 },
    stops: [
      { name: "তাম্রলিপ্ত বন্দর", latitude: 22.2950, longitude: 87.9200, role: "প্রধান রপ্তানি সমুদ্রবন্দর", source: "src-kajh-tamralipta" },
      { name: "দন্তপুর / পালুর (কলিঙ্গ)", latitude: 19.2500, longitude: 84.9000, role: "উপকূলীয় বিরতি", source: "src-kajh-tamralipta" },
      { name: "অরিকামেডু (করমণ্ডল)", latitude: 11.9000, longitude: 79.8500, role: "দক্ষিণ ভারত ও রোমান বাণিজ্য সংযোগ", source: "src-bay-of-bengal" },
      { name: "মান্তাই বন্দর", latitude: 8.9500, longitude: 79.9000, role: "শ্রীলঙ্কার প্রধান বন্দর", source: "src-kajh-tamralipta" }
    ],
    waypoints: [[22.2950, 87.9200], [19.2500, 84.9000], [15.8000, 81.2000], [11.9000, 79.8500], [8.9500, 79.9000]],
    commodities: ["সূক্ষ্ম সুতিবস্ত্র", "হাতির দাঁত", "মুক্তা", "দারুচিনি", "রোমান স্বর্ণমুদ্রা (পরোক্ষ নেটওয়ার্ক)"],
    tradingPowers: ["মৌর্য সাম্রাজ্য", "গুপ্ত সাম্রাজ্য", "অনুরাধাপুর রাজ্য"],
    transportMethod: "মৌসুমি বায়ুচালিত কাঠের সমুদ্রগামী জাহাজ",
    historicalBackground:
      "মৌর্য আমল থেকে তাম্রলিপ্ত বন্দর দিয়ে ভারতের পূর্ব উপকূল ধরে শ্রীলঙ্কার সাথে নিয়মিত বাণিজ্য ও বৌদ্ধ সাংস্কৃতিক যোগাযোগ চলত। ফা-হিয়েন এই পথেই শ্রীলঙ্কায় যাত্রা করেন।",
    historicalSignificance:
      "সরাসরি রোমে না গিয়েও অরিকামেডু ও শ্রীলঙ্কার মধ্যবর্তী বন্দরের মাধ্যমে বাংলাকে ভারত মহাসাগরীয় ও ভূমধ্যসাগরীয় বাণিজ্য নেটওয়ার্কের সাথে যুক্ত করেছিল।",
    navigationInformation: {
      sailingSeason: "নভেম্বর – ফেব্রুয়ারি (উত্তর-পূর্ব মৌসুমি বায়ু)",
      hazards: "বঙ্গোপসাগরের ঘূর্ণিঝড় ও মান্নার উপসাগরের প্রবাল প্রাচীর।"
    },
    evidenceLevel: "high",
    geometryType: "approximate-corridor",
    uncertaintyNote: "উপকূলীয় নেভিগেশন করিডোরটি মৌসুমি বায়ু অনুযায়ী ঋতুভেদে সামান্য পরিবর্তিত হতো।",
    sources: ["src-kajh-tamralipta", "src-bay-of-bengal", "src-monsoon-nav"]
  },
  {
    id: "AN-02",
    name: "তাম্রলিপ্ত → দক্ষিণ-পূর্ব এশিয়া (সুবর্ণভূমি: সুমাত্রা ও জাভা নেটওয়ার্ক)",
    routeType: "maritime",
    historicalPeriod: "ancient_bengal",
    periodLabel: "খ্রিস্টপূর্ব ২০০ অব্দ – ৭০০ খ্রিস্টাব্দ (Ancient)",
    startYear: -200,
    endYear: 700,
    earliestEvidenceYear: -200,
    peakActivityStart: 100,
    peakActivityEnd: 650,
    lastKnownEvidenceYear: 700,
    datePrecision: "Century-level",
    dateNotes: "জাতক কাহিনী, অর্থশাস্ত্র এবং দক্ষিণ-পূর্ব এশিয়ায় প্রাপ্ত ব্রাহ্মী-খরোষ্ঠী লিপিযুক্ত প্রত্নতাত্ত্বিক নিদর্শন দ্বারা সমর্থিত।",
    directOrNetwork: "Intermediary Maritime Network",
    origin: { name: "তাম্রলিপ্ত বন্দর", country: "ভারত (প্রাচীন বাংলা)", latitude: 22.2950, longitude: 87.9200 },
    destination: { name: "পালেমবাং (সুমাত্রা) ও পশ্চিম জাভা", country: "ইন্দোনেশিয়া", latitude: -6.1500, longitude: 106.8000 },
    stops: [
      { name: "তাম্রলিপ্ত", latitude: 22.2950, longitude: 87.9200, role: "প্রস্থান বন্দর", source: "src-jati-sea" },
      { name: "নিকোবর দ্বীপপুঞ্জ জলপথ", latitude: 8.0000, longitude: 94.0000, role: "মিঠাপানি ও বিশ্রাম বিরতি", source: "src-unesco-silkroad" },
      { name: "কেদাহ (মালয় উপদ্বীপ)", latitude: 5.4000, longitude: 100.3000, role: "মধ্যবর্তী বাণিজ্য বন্দর", source: "src-jati-sea" },
      { name: "পালেমবাং ও পশ্চিম জাভা", latitude: -6.1500, longitude: 106.8000, role: "সুবর্ণভূমি বাণিজ্য কেন্দ্র", source: "src-unesco-silkroad" }
    ],
    waypoints: [[22.2950, 87.9200], [14.5000, 91.5000], [8.0000, 94.0000], [5.4000, 100.3000], [1.2500, 103.8000], [-2.9500, 104.7500], [-6.1500, 106.8000]],
    commodities: ["বাংলার সূক্ষ্ম বস্ত্র", "টিন ও স্বর্ণ", "কর্পূর ও লবঙ্গ", "মৃৎপাত্র (Rouletted Ware)"],
    tradingPowers: ["গুপ্ত সাম্রাজ্য", "স্থানীয় বণিক সংঘ", "প্রারম্ভিক শ্রীবিজয় কেন্দ্রসমূহ"],
    transportMethod: "মৌসুমি বায়ুচালিত সমুদ্রগামী বাণিজ্যিক পোত",
    historicalBackground:
      "দক্ষিণ-পূর্ব এশিয়া প্রাচীন বাংলায় 'সুবর্ণভূমি' নামে পরিচিত ছিল। সরাসরি বিরতিহীন সমুদ্রযাত্রার বদলে মালয় উপদ্বীপ ও মালাক্কা প্রণালীর মধ্যবর্তী বন্দরগুলোর মাধ্যমে সুমাত্রা ও জাভার সাথে বাণিজ্য চলত।",
    historicalSignificance:
      "দক্ষিণ-পূর্ব এশিয়ায় ভারতীয় ও বাংলার লিপি, স্থাপত্য, বৌদ্ধধর্ম এবং সামুদ্রিক বাণিজ্যের প্রসারে এই নেটওয়ার্ক মুখ্য ভূমিকা রাখে।",
    navigationInformation: {
      sailingSeason: "উত্তর-পূর্ব মৌসুমি বায়ুতে পূর্বদিকে যাত্রা এবং দক্ষিণ-পশ্চিম মৌসুমি বায়ুতে প্রত্যাবর্তন",
      hazards: "আন্দামান সাগরের ঝড় ও মালাক্কা প্রণালীর স্রোত।"
    },
    evidenceLevel: "medium",
    geometryType: "approximate-corridor",
    uncertaintyNote: "খোলা বঙ্গোপসাগর পাড়ি দেওয়ার সুনির্দিষ্ট পথ আনুমানিক করিডোর হিসেবে দেখানো হয়েছে।",
    sources: ["src-jati-sea", "src-unesco-silkroad", "src-monsoon-nav"]
  },
  {
    id: "AN-03",
    name: "তাম্রলিপ্ত → মালয় উপদ্বীপ (কেদাহ / বুজাং ভ্যালি)",
    routeType: "maritime",
    historicalPeriod: "ancient_bengal",
    periodLabel: "খ্রিস্টপূর্ব ১০০ অব্দ – ৭০০ খ্রিস্টাব্দ (Ancient)",
    startYear: -100,
    endYear: 700,
    earliestEvidenceYear: -100,
    peakActivityStart: 200,
    peakActivityEnd: 600,
    lastKnownEvidenceYear: 700,
    datePrecision: "Century-level",
    dateNotes: "কেদাহের বুজাং ভ্যালিতে প্রাপ্ত ৫ম শতাব্দীর নাবিক বুদ্ধগুপ্তের শিলালিপি দ্বারা সরাসরি প্রমাণিত।",
    directOrNetwork: "Direct Trans-Bay Maritime",
    origin: { name: "তাম্রলিপ্ত বন্দর (রক্তমৃত্তিকা সংযোগ)", country: "ভারত (প্রাচীন বাংলা)", latitude: 22.2950, longitude: 87.9200 },
    destination: { name: "কেদাহ (বুজাং ভ্যালি)", country: "মালয়েশিয়া", latitude: 5.4000, longitude: 100.3000 },
    stops: [
      { name: "তাম্রলিপ্ত", latitude: 22.2950, longitude: 87.9200, role: "প্রস্থান বন্দর", source: "src-unesco-silkroad" },
      { name: "কেদাহ বন্দর", latitude: 5.4000, longitude: 100.3000, role: "মালয় উপদ্বীপের প্রবেশদ্বার", source: "src-unesco-silkroad" }
    ],
    waypoints: [[22.2950, 87.9200], [13.0000, 93.0000], [5.4000, 100.3000]],
    commodities: ["টিন", "স্বর্ণ", "বাংলার বস্ত্র", "কাঁচের পুঁতি"],
    tradingPowers: ["বাঙালি সমুদ্র বণিক", "কেদাহ নগর-রাজ্য"],
    transportMethod: "সমুদ্রগামী পালতোলা জাহাজ",
    historicalBackground:
      "মালয়েশিয়ার কেদাহ অঞ্চলে প্রাপ্ত সংস্কৃত শিলালিপিতে বাংলার 'রক্তমৃত্তিকা' (কর্ণসুবর্ণ) থেকে আগত মহানাবিক বুদ্ধগুপ্তের নাম উল্লিখিত আছে, যা সরাসরি সমুদ্রযাত্রার অন্যতম শ্রেষ্ঠ প্রমাণ।",
    historicalSignificance:
      "প্রাচীন বাংলার নাবিকদের সরাসরি বঙ্গোপসাগর পাড়ি দিয়ে মালয় উপদ্বীপে পৌঁছানোর প্রত্যক্ষ শিলালিপিগত প্রমাণ।",
    navigationInformation: {
      sailingSeason: "ডিসেম্বর – মার্চ",
      hazards: "আন্দামান ও নিকোবর দ্বীপপুঞ্জের প্রবাল প্রাচীর।"
    },
    evidenceLevel: "high",
    geometryType: "historically-supported-corridor",
    uncertaintyNote: "শিলালিপি দ্বারা প্রমাণিত সংযোগ; মধ্যবর্তী সমুদ্রপথ আনুমানিক।",
    sources: ["src-unesco-silkroad", "src-jati-sea"]
  },
  {
    id: "AN-04",
    name: "তাম্রলিপ্ত → নিম্ন বার্মা / মিয়ানমার (থাতন ও মার্তবান উপকূল)",
    routeType: "maritime",
    historicalPeriod: "ancient_bengal",
    periodLabel: "১০০ – ৭০০ খ্রিস্টাব্দ (Ancient)",
    startYear: 100,
    endYear: 700,
    earliestEvidenceYear: 100,
    peakActivityStart: 250,
    peakActivityEnd: 650,
    lastKnownEvidenceYear: 700,
    datePrecision: "Century-level",
    dateNotes: "উত্তর-পূর্ব বঙ্গোপসাগরীয় উপকূল ধরে মন রাজ্য ও সুবর্ণভূমির সাথে বাণিজ্য।",
    directOrNetwork: "Coastal Maritime Route",
    origin: { name: "তাম্রলিপ্ত বন্দর", country: "ভারত (প্রাচীন বাংলা)", latitude: 22.2950, longitude: 87.9200 },
    destination: { name: "থাতন ও মার্তবান উপকূল", country: "মিয়ানমার", latitude: 16.9200, longitude: 97.3700 },
    stops: [
      { name: "তাম্রলিপ্ত", latitude: 22.2950, longitude: 87.9200, role: "প্রস্থান বন্দর", source: "src-bay-of-bengal" },
      { name: "থাতন (সুবর্ণভূমি)", latitude: 16.9200, longitude: 97.3700, role: "নিম্ন বার্মার বাণিজ্য বন্দর", source: "src-bay-of-bengal" }
    ],
    waypoints: [[22.2950, 87.9200], [20.5000, 92.5000], [16.9200, 97.3700]],
    commodities: ["বস্ত্র", "মৃৎপাত্র", "মূল্যবান পাথর ও ধাতু"],
    tradingPowers: ["গুপ্ত সাম্রাজ্য", "মন নগর-রাজ্যসমূহ"],
    transportMethod: "উপকূলীয় বাণিজ্য নৌযান",
    historicalBackground:
      "উত্তর বঙ্গোপসাগরের উপকূল ধরে বাংলা ও নিম্ন বার্মার মধ্যে বাণিজ্য ও থেরবাদ বৌদ্ধধর্মের আদান-প্রদান চলত।",
    historicalSignificance:
      "বাংলা ও মিয়ানমারের প্রাচীন উপকূলীয় যোগাযোগের ভিত্তি।",
    navigationInformation: {
      sailingSeason: "নভেম্বর – মার্চ",
      hazards: "আরাকান উপকূলের পাথুরে দ্বীপ।"
    },
    evidenceLevel: "medium",
    geometryType: "approximate-corridor",
    uncertaintyNote: "উপকূলীয় করিডোর আনুমানিক।",
    sources: ["src-bay-of-bengal"]
  },
  {
    id: "AN-06",
    name: "তাম্রলিপ্ত → গঙ্গা অববাহিকা অভ্যন্তরীণ বাণিজ্য (পাটলিপুত্র ও বারাণসী)",
    routeType: "riverine",
    historicalPeriod: "ancient_bengal",
    periodLabel: "খ্রিস্টপূর্ব ৩০০ অব্দ – ৭০০ খ্রিস্টাব্দ (Ancient)",
    startYear: -300,
    endYear: 700,
    earliestEvidenceYear: -300,
    peakActivityStart: -250,
    peakActivityEnd: 550,
    lastKnownEvidenceYear: 700,
    datePrecision: "Century-level",
    dateNotes: "মৌর্য ও গুপ্ত সাম্রাজ্যের রাজধানী পাটলিপুত্রের সাথে সমুদ্রবন্দর তাম্রলিপ্তের প্রধান সংযোগ।",
    directOrNetwork: "Direct Riverine Corridor",
    origin: { name: "তাম্রলিপ্ত বন্দর", country: "ভারত (প্রাচীন বাংলা)", latitude: 22.2950, longitude: 87.9200 },
    destination: { name: "পাটলিপুত্র (পাটনা) ও বারাণসী", country: "ভারত", latitude: 25.5941, longitude: 85.1376 },
    stops: [
      { name: "তাম্রলিপ্ত", latitude: 22.2950, longitude: 87.9200, role: "সমুদ্র ও নদী সংযোগ বন্দর", source: "src-kajh-tamralipta" },
      { name: "চম্পা (ভাগলপুর)", latitude: 25.2425, longitude: 86.9842, role: "অঙ্গ রাজ্যের নদীবন্দর", source: "src-kajh-tamralipta" },
      { name: "পাটলিপুত্র", latitude: 25.5941, longitude: 85.1376, role: "মৌর্য ও গুপ্ত রাজধানী", source: "src-kajh-tamralipta" }
    ],
    waypoints: [[22.2950, 87.9200], [24.1759, 88.2802], [25.2425, 86.9842], [25.5941, 85.1376]],
    commodities: ["সামুদ্রিক মুক্তা ও মসলা (উজানে)", "উত্তর ভারতীয় পণ্য ও ধাতু (ভাটিতে)"],
    tradingPowers: ["মৌর্য সাম্রাজ্য", "গুপ্ত সাম্রাজ্য"],
    transportMethod: "বৃহৎ নদী নৌকা",
    historicalBackground:
      "উত্তর ভারতের স্থলবেষ্টিত সাম্রাজ্যগুলোর সমুদ্রে পৌঁছানোর প্রধান দরজা ছিল তাম্রলিপ্ত, যা ভাগীরথী ও গঙ্গা নদীপথে পাটলিপুত্রের সাথে যুক্ত ছিল।",
    historicalSignificance:
      "বাংলাকে সমগ্র উত্তর ভারতের প্রধান সামুদ্রিক প্রবেশদ্বারে পরিণত করেছিল।",
    navigationInformation: {
      sailingSeason: "সারা বছর নদীপথে চলাচলযোগ্য",
      hazards: "বর্ষাকালীন প্রবল স্রোত।"
    },
    evidenceLevel: "high",
    geometryType: "historically-supported-corridor",
    uncertaintyNote: "প্রাচীন ভাগীরথী-গঙ্গার ঐতিহাসিক প্রবাহপথ অনুসারে।",
    sources: ["src-kajh-tamralipta"]
  },

  // ================== B. EARLY MEDIEVAL BENGAL (600 – 1200 CE) ==================
  {
    id: "EM-01",
    name: "বাংলা ব-দ্বীপ (সমন্দর / চট্টগ্রাম) → শ্রীলঙ্কা সামুদ্রিক রুট",
    routeType: "maritime",
    historicalPeriod: "early_medieval",
    periodLabel: "৭৫০ – ১১৫০ খ্রিস্টাব্দ (Early Medieval)",
    startYear: 750,
    endYear: 1150,
    earliestEvidenceYear: 750,
    peakActivityStart: 850,
    peakActivityEnd: 1100,
    lastKnownEvidenceYear: 1150,
    datePrecision: "Century-level",
    dateNotes: "তাম্রলিপ্তের পতনের পর পূর্ব বাংলার সমন্দর (চট্টগ্রাম) বন্দর থেকে উপকূলীয় বাণিজ্য।",
    directOrNetwork: "Coastal Maritime Route",
    origin: { name: "সমন্দর (চট্টগ্রাম বন্দর)", country: "বাংলাদেশ", latitude: 22.3569, longitude: 91.7832 },
    destination: { name: "মান্তাই ও ত্রিনকোমালি (শ্রীলঙ্কা)", country: "শ্রীলঙ্কা", latitude: 8.5874, longitude: 81.2152 },
    stops: [
      { name: "সমন্দর (চট্টগ্রাম)", latitude: 22.3569, longitude: 91.7832, role: "পাল-চন্দ্র যুগের প্রধান বন্দর", source: "src-bay-of-bengal" },
      { name: "ত্রিনকোমালি / মান্তাই", latitude: 8.5874, longitude: 81.2152, role: "শ্রীলঙ্কার বন্দর", source: "src-bay-of-bengal" }
    ],
    waypoints: [[22.3569, 91.7832], [16.0000, 84.0000], [8.5874, 81.2152]],
    commodities: ["বাংলার সূক্ষ্ম বস্ত্র", "চাল", "মুক্তা ও হাতির দাঁত (আমদানি)"],
    tradingPowers: ["পাল সাম্রাজ্য", "চন্দ্র রাজবংশ", "পোলোন্নারুয়া রাজ্য"],
    transportMethod: "সমুদ্রগামী বাণিজ্য জাহাজ",
    historicalBackground:
      "অষ্টম শতাব্দীর পর পলি জমে তাম্রলিপ্তের নাব্যতা কমে গেলে আরব ভূগোলবিদদের বর্ণিত 'সমন্দর' (চট্টগ্রাম) বন্দর বাংলার প্রধান আন্তর্জাতিক বন্দরে পরিণত হয়।",
    historicalSignificance:
      "পশ্চিম বাংলা থেকে পূর্ব বাংলায় (সমতট-হরিকেল) সামুদ্রিক বাণিজ্যের কেন্দ্র স্থানান্তর।",
    navigationInformation: {
      sailingSeason: "নভেম্বর – মার্চ",
      hazards: "বঙ্গোপসাগরের ঘূর্ণিঝড়।"
    },
    evidenceLevel: "medium",
    geometryType: "approximate-corridor",
    uncertaintyNote: "আরব ভূগোলবিদদের বিবরণভিত্তিক আনুমানিক করিডোর।",
    sources: ["src-bay-of-bengal"]
  },
  {
    id: "EM-02",
    name: "বাংলা ব-দ্বীপ → সুবর্ণদ্বীপ (সুমাত্রা ও জাভা) সামুদ্রিক রুট",
    routeType: "maritime",
    historicalPeriod: "early_medieval",
    periodLabel: "৭৫০ – ১১০০ খ্রিস্টাব্দ (Early Medieval)",
    startYear: 750,
    endYear: 1100,
    earliestEvidenceYear: 750,
    peakActivityStart: 800,
    peakActivityEnd: 1025,
    lastKnownEvidenceYear: 1100,
    datePrecision: "Century-level",
    dateNotes: "দেবপালের নালন্দা তাম্রশাসন (৯ম শতাব্দী) ও অতীশ দীপঙ্করের সুবর্ণদ্বীপ যাত্রা (১১শ শতাব্দী) দ্বারা প্রমাণিত।",
    directOrNetwork: "Direct & Cultural Maritime Route",
    origin: { name: "সমন্দর (চট্টগ্রাম) ও দেবপর্বত", country: "বাংলাদেশ", latitude: 22.3569, longitude: 91.7832 },
    destination: { name: "পালেমবাং (সুবর্ণদ্বীপ / সুমাত্রা)", country: "ইন্দোনেশিয়া", latitude: -2.9500, longitude: 104.7500 },
    stops: [
      { name: "সমন্দর (চট্টগ্রাম)", latitude: 22.3569, longitude: 91.7832, role: "প্রস্থান বন্দর", source: "src-unesco-silkroad" },
      { name: "কেদাহ বন্দর", latitude: 5.4000, longitude: 100.3000, role: "শ্রীবিজয় সাম্রাজ্যের বন্দর", source: "src-unesco-silkroad" },
      { name: "পালেমবাং (সুমাত্রা)", latitude: -2.9500, longitude: 104.7500, role: "সুবর্ণদ্বীপের রাজধানী", source: "src-unesco-silkroad" }
    ],
    waypoints: [[22.3569, 91.7832], [14.0000, 96.5000], [5.4000, 100.3000], [-2.9500, 104.7500]],
    commodities: ["সূক্ষ্ম বস্ত্র", "ব্রোঞ্জ মূর্তি ও পাণ্ডুলিপি (সাংস্কৃতিক বিনিময়)", "মসলা ও কর্পূর"],
    tradingPowers: ["পাল সাম্রাজ্য", "চন্দ্র রাজবংশ", "শৈলেন্দ্র ও শ্রীবিজয় রাজবংশ"],
    transportMethod: "সামুদ্রিক বাণিজ্য ও তীর্থযাত্রী জাহাজ",
    historicalBackground:
      "সুবর্ণদ্বীপের শৈলেন্দ্র রাজা বালপুত্রদেব নালন্দায় বিহার নির্মাণের জন্য পাল সম্রাট দেবপালের সাথে কূটনৈতিক ও বাণিজ্যিক সম্পর্ক গড়ে তুলেছিলেন। বাণিজ্যিক পণ্যের পাশাপাশি বৌদ্ধ পণ্ডিতরাও এই পথে যাতায়াত করতেন।",
    historicalSignificance:
      "বাণিজ্যিক ও বৌদ্ধ সাংস্কৃতিক বিনিময়ের মাধ্যমে বাংলা ও ইন্দোনেশিয়ার ঐতিহাসিক মেলবন্ধন।",
    navigationInformation: {
      sailingSeason: "নভেম্বর – মার্চ",
      hazards: "আন্দামান সাগরের ঝড়।"
    },
    evidenceLevel: "high",
    geometryType: "historically-supported-corridor",
    uncertaintyNote: "তাম্রশাসন ও জীবনীগ্রন্থে প্রমাণিত সংযোগ; সমুদ্র করিডোর আনুমানিক।",
    sources: ["src-unesco-silkroad", "src-bay-of-bengal"]
  },
  {
    id: "EM-05",
    name: "বাংলা (বিক্রমপুর ও রামাবতী) → গঙ্গা উপত্যকা → উত্তর ভারত নদীপথ",
    routeType: "riverine",
    historicalPeriod: "early_medieval",
    periodLabel: "৭৫০ – ১২০৪ খ্রিস্টাব্দ (Early Medieval)",
    startYear: 750,
    endYear: 1204,
    earliestEvidenceYear: 750,
    peakActivityStart: 800,
    peakActivityEnd: 1180,
    lastKnownEvidenceYear: 1204,
    datePrecision: "Century-level",
    dateNotes: "পাল ও সেন সাম্রাজ্যের রাজধানীগুলোর সাথে উত্তর ভারতের বাণিজ্যিক ও সামরিক নদীপথ।",
    directOrNetwork: "Direct Riverine Corridor",
    origin: { name: "বিক্রমপুর (মুন্সীগঞ্জ) ও রামাবতী (গৌড়)", country: "বাংলাদেশ / ভারত", latitude: 23.5333, longitude: 90.4667 },
    destination: { name: "নালন্দা, পাটনা ও কনৌজ", country: "ভারত", latitude: 25.5941, longitude: 85.1376 },
    stops: [
      { name: "বিক্রমপুর", latitude: 23.5333, longitude: 90.4667, role: "চন্দ্র ও সেন যুগের রাজধানী ও নদীবন্দর", source: "src-bay-of-bengal" },
      { name: "রামাবতী / গৌড়", latitude: 24.8600, longitude: 88.1400, role: "পাল সাম্রাজ্যের কেন্দ্র", source: "src-bay-of-bengal" },
      { name: "নালন্দা ও পাটলিপুত্র", latitude: 25.5941, longitude: 85.1376, role: "মগধ বাণিজ্য ও বিদ্যাপীঠ কেন্দ্র", source: "src-bay-of-bengal" }
    ],
    waypoints: [[23.5333, 90.4667], [24.8600, 88.1400], [25.5941, 85.1376]],
    commodities: ["বস্ত্র", "চাল", "তাম্র ও পাথরের ভাস্কর্য সামগ্রী"],
    tradingPowers: ["পাল সাম্রাজ্য", "সেন রাজবংশ"],
    transportMethod: "নদী নৌকা ও রণতরী",
    historicalBackground:
      "পদ্মা ও গঙ্গা নদীপথে পূর্ব বাংলার বিক্রমপুর থেকে উত্তরবঙ্গের গৌড় ও বিহারের মগধ অঞ্চলের মধ্যে নিয়মিত পণ্য ও সৈন্য চলাচল করত।",
    historicalSignificance:
      "পাল ও সেন সাম্রাজ্যের অভ্যন্তরীণ অর্থনৈতিক ঐক্যের মূল ভিত্তি।",
    navigationInformation: {
      sailingSeason: "সারা বছর চলাচলযোগ্য",
      hazards: "বর্ষাকালীন বন্যা।"
    },
    evidenceLevel: "high",
    geometryType: "historically-supported-corridor",
    uncertaintyNote: "প্রামাণ্য অভ্যন্তরীণ নদীপথ।",
    sources: ["src-bay-of-bengal"]
  },
  {
    id: "EM-06",
    name: "বাংলা ব-দ্বীপ → ব্রহ্মপুত্র উপত্যকা (কামরূপ / আসাম) নদীপথ",
    routeType: "riverine",
    historicalPeriod: "early_medieval",
    periodLabel: "৬০০ – ১২০০ খ্রিস্টাব্দ (Early Medieval)",
    startYear: 600,
    endYear: 1200,
    earliestEvidenceYear: 640,
    peakActivityStart: 700,
    peakActivityEnd: 1150,
    lastKnownEvidenceYear: 1200,
    datePrecision: "Century-level",
    dateNotes: "চীনা পরিব্রাজক হিউয়েন সাঙের (৬৪৩ খ্রি.) পুণ্ড্রবর্ধন থেকে কামরূপ যাত্রার বিবরণ দ্বারা সমর্থিত।",
    directOrNetwork: "Riverine & Overland Corridor",
    origin: { name: "পুণ্ড্রবর্ধন ও বিক্রমপুর", country: "বাংলাদেশ", latitude: 24.9611, longitude: 89.3428 },
    destination: { name: "প্রাগজ্যোতিষপুর / কামরূপ (গুয়াহাটি)", country: "ভারত (আসাম)", latitude: 26.1445, longitude: 91.7362 },
    stops: [
      { name: "পুণ্ড্রবর্ধন (মহাস্থানগড়)", latitude: 24.9611, longitude: 89.3428, role: "উত্তরবঙ্গের বাণিজ্য কেন্দ্র", source: "src-bay-of-bengal" },
      { name: "কামরূপ (গুয়াহাটি)", latitude: 26.1445, longitude: 91.7362, role: "ব্রহ্মপুত্র উপত্যকার রাজধানী", source: "src-bay-of-bengal" }
    ],
    waypoints: [[23.5333, 90.4667], [24.9611, 89.3428], [26.1445, 91.7362]],
    commodities: ["আসামের রেশম (মুগা ও এরি)", "কস্তুরী", "বাংলার লবণ ও বস্ত্র"],
    tradingPowers: ["পাল সাম্রাজ্য", "কামরূপ রাজবংশ"],
    transportMethod: "ব্রহ্মপুত্র নদী নৌকা",
    historicalBackground:
      "ব্রহ্মপুত্র নদ দিয়ে উত্তর-পূর্ব ভারতের আসাম ও কামরূপের সাথে বাংলার বাণিজ্যিক ও সাংস্কৃতিক যোগাযোগ ছিল।",
    historicalSignificance:
      "উত্তর-পূর্ব ভারতের সাথে বাংলার ঐতিহাসিক বাণিজ্য সেতু।",
    navigationInformation: {
      sailingSeason: "অক্টোবর – মে (শান্ত নদীপ্রবাহ)",
      hazards: "ব্রহ্মপুত্রের প্রবল স্রোত।"
    },
    evidenceLevel: "medium",
    geometryType: "approximate-corridor",
    uncertaintyNote: "পুরাতন ব্রহ্মপুত্রের ঐতিহাসিক প্রবাহপথ অনুসারে।",
    sources: ["src-bay-of-bengal"]
  }
];