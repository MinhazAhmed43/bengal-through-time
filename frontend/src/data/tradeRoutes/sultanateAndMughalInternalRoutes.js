export const sultanateAndMughalInternalRoutes = [
  // ================== C. SULTANATE BENGAL (1204 – 1576 CE) ==================
  {
    id: "SU-01",
    name: "সপ্তগ্রাম ও চট্টগ্রাম → চীন (মিং রাজবংশীয় ট্রেজার ফ্লিট নেটওয়ার্ক)",
    routeType: "maritime",
    historicalPeriod: "sultanate",
    periodLabel: "১৪০৫ – ১৪৩৩ খ্রিস্টাব্দ (Sultanate)",
    startYear: 1405,
    endYear: 1433,
    earliestEvidenceYear: 1405,
    peakActivityStart: 1412,
    peakActivityEnd: 1433,
    lastKnownEvidenceYear: 1433,
    datePrecision: "Exact",
    dateNotes: "সুলতান গিয়াসউদ্দিন আজম শাহ ও জালালউদ্দিন মুহাম্মদ শাহের আমলে অ্যাডমিরাল ঝেং হে ও মা হুয়ানের বাংলা আগমন।",
    directOrNetwork: "Direct Diplomatic & Maritime Trade",
    origin: { name: "চট্টগ্রাম ও সপ্তগ্রাম বন্দর", country: "বাংলাদেশ / ভারত", latitude: 22.3569, longitude: 91.7832 },
    destination: { name: "নানজিং ও ক্যান্টন (মিং চীন)", country: "চীন", latitude: 23.1291, longitude: 113.2644 },
    stops: [
      { name: "চট্টগ্রাম বন্দর", latitude: 22.3569, longitude: 91.7832, role: "মিং নৌবহরের অবতরণ বন্দর", source: "src-bay-of-bengal" },
      { name: "মালাক্কা প্রণালী", latitude: 2.1896, longitude: 102.2501, role: "মধ্যবর্তী সরবরাহ ঘাঁটি", source: "src-bay-of-bengal" },
      { name: "ক্যান্টন ও নানজিং", latitude: 23.1291, longitude: 113.2644, role: "মিং সাম্রাজ্যের বন্দর", source: "src-bay-of-bengal" }
    ],
    waypoints: [[22.3569, 91.7832], [8.0000, 94.0000], [2.1896, 102.2501], [14.0000, 112.0000], [23.1291, 113.2644]],
    commodities: ["বাংলার মসলিন ও সুতিবস্ত্র", "চীনা রেশম ও চীনামাটির বাসন (Porcelain)", "রৌপ্য ও স্বর্ণ"],
    tradingPowers: ["স্বাধীন বাংলা সালতানাত", "মিং রাজবংশ (চীন)"],
    transportMethod: "মিং ট্রেজার ফ্লিট ও সমুদ্রগামী জাহাজ",
    historicalBackground:
      "পঞ্চদশ শতাব্দীর শুরুতে চীনা অ্যাডমিরাল ঝেং হে-র নৌবহর ও দোভাষী মা হুয়ান চট্টগ্রাম হয়ে সোনারগাঁও ও পান্ডুয়ায় যান। সুলতান গিয়াসউদ্দিন আজম শাহ চীনা সম্রাটের কাছে দূত ও উপহার (জিরাফসহ) পাঠিয়েছিলেন।",
    historicalSignificance:
      "সুলতানি বাংলা ও মিং চীনের মধ্যে সরাসরি রাষ্ট্রীয় ও বাণিজ্যিক সম্পর্কের অনন্য নিদর্শন।",
    navigationInformation: {
      sailingSeason: "শীতকালীন উত্তর-পূর্ব মৌসুমি বায়ুতে যাত্রা",
      hazards: "দক্ষিণ চীন সাগরের টাইফুন।"
    },
    evidenceLevel: "high",
    geometryType: "documented-corridor",
    uncertaintyNote: "মা হুয়ানের 'ইয়িং-ইয়াই শেং-লান' গ্রন্থে সুনির্দিষ্টভাবে লিপিবদ্ধ।",
    sources: ["src-bay-of-bengal"]
  },
  {
    id: "SU-02",
    name: "সপ্তগ্রাম ও চট্টগ্রাম → সুমাত্রা (পাসাই ও আচেহ)",
    routeType: "maritime",
    historicalPeriod: "sultanate",
    periodLabel: "১৩৪০ – ১৫৫০ খ্রিস্টাব্দ (Sultanate)",
    startYear: 1340,
    endYear: 1550,
    earliestEvidenceYear: 1346,
    peakActivityStart: 1400,
    peakActivityEnd: 1520,
    lastKnownEvidenceYear: 1550,
    datePrecision: "Approximate",
    dateNotes: "১৩৪৬ সালে ইবনে বতুতা সোনারগাঁও থেকে জাভা-সুমাত্রাগামী জাহাজে চড়েছিলেন।",
    directOrNetwork: "Direct Maritime Route",
    origin: { name: "চট্টগ্রাম ও সপ্তগ্রাম", country: "বাংলাদেশ / ভারত", latitude: 22.3569, longitude: 91.7832 },
    destination: { name: "পাসাই ও আচেহ (উত্তর সুমাত্রা)", country: "ইন্দোনেশিয়া", latitude: 5.5483, longitude: 95.3238 },
    stops: [
      { name: "চট্টগ্রাম", latitude: 22.3569, longitude: 91.7832, role: "রপ্তানি বন্দর", source: "src-bay-of-bengal" },
      { name: "পাসাই ও আচেহ", latitude: 5.5483, longitude: 95.3238, role: "সুমাত্রার মুসলিম সালতানাত বন্দর", source: "src-bay-of-bengal" }
    ],
    waypoints: [[22.3569, 91.7832], [13.0000, 93.0000], [5.5483, 95.3238]],
    commodities: ["বাংলার বস্ত্র ও চাল", "সুমাত্রার গোলমরিচ, কর্পূর ও স্বর্ণ (আমদানি)"],
    tradingPowers: ["বাংলা সালতানাত", "সামুদ্রা পাসাই ও আচেহ সালতানাত"],
    transportMethod: "সমুদ্রগামী বাণিজ্য জাহাজ",
    historicalBackground:
      "সুলতানি আমলে উত্তর সুমাত্রার পাসাই ও আচেহ বন্দরের সাথে বাংলার অত্যন্ত ঘনিষ্ঠ বাণিজ্যিক সম্পর্ক ছিল।",
    historicalSignificance:
      "বঙ্গোপসাগরের দুই তীরের মুসলিম সালতানাতগুলোর বাণিজ্যিক সংযোগ।",
    navigationInformation: {
      sailingSeason: "ডিসেম্বর – মার্চ",
      hazards: "আন্দামান সাগরের ঝড়।"
    },
    evidenceLevel: "high",
    geometryType: "documented-corridor",
    uncertaintyNote: "ইবনে বতুতা ও তমে পিরেসের বিবরণে প্রমাণিত।",
    sources: ["src-bay-of-bengal"]
  },
  {
    id: "SU-03",
    name: "সপ্তগ্রাম ও চট্টগ্রাম → মালদ্বীপ (চাল ও কড়ি মুদ্রা বাণিজ্য)",
    routeType: "maritime",
    historicalPeriod: "sultanate",
    periodLabel: "১৩০০ – ১৫৭৬ খ্রিস্টাব্দ (Sultanate)",
    startYear: 1300,
    endYear: 1576,
    earliestEvidenceYear: 1344,
    peakActivityStart: 1350,
    peakActivityEnd: 1550,
    lastKnownEvidenceYear: 1576,
    datePrecision: "Century-level",
    dateNotes: "ইবনে বতুতার বর্ণনায় মালদ্বীপের প্রধান আমদানি ছিল বাংলার চাল এবং বাংলার প্রধান আমদানি ছিল মালদ্বীপের কড়ি।",
    directOrNetwork: "Direct Maritime Route",
    origin: { name: "চট্টগ্রাম ও সপ্তগ্রাম", country: "বাংলাদেশ / ভারত", latitude: 22.3569, longitude: 91.7832 },
    destination: { name: "মালে (মালদ্বীপ)", country: "মালদ্বীপ", latitude: 4.1755, longitude: 73.5093 },
    stops: [
      { name: "চট্টগ্রাম", latitude: 22.3569, longitude: 91.7832, role: "চাল রপ্তানি বন্দর", source: "src-bay-of-bengal" },
      { name: "মালে (মালদ্বীপ)", latitude: 4.1755, longitude: 73.5093, role: "কড়ি (Cowries) সংগ্রহ কেন্দ্র", source: "src-bay-of-bengal" }
    ],
    waypoints: [[22.3569, 91.7832], [12.0000, 84.0000], [6.9271, 79.8612], [4.1755, 73.5093]],
    commodities: ["বাংলার চাল ও সুতিবস্ত্র", "মালদ্বীপের কড়ি মুদ্রা (Cowrie Shells)"],
    tradingPowers: ["বাংলা সালতানাত", "মালদ্বীপ সালতানাত"],
    transportMethod: "সমুদ্রগামী বাণিজ্য জাহাজ",
    historicalBackground:
      "সুলতানি ও মুঘল বাংলায় সাধারণ মানুষের দৈনন্দিন কেনাকাটার ক্ষুদ্র মুদ্রা ছিল কড়ি, যা পুরোপুরি মালদ্বীপ থেকে এই সমুদ্রপথে আমদানি হতো।",
    historicalSignificance:
      "বাংলার মুদ্রা অর্থনীতি ও খাদ্য রপ্তানির অপরিহার্য স্তম্ভ।",
    navigationInformation: {
      sailingSeason: "ডিসেম্বর – মার্চ",
      hazards: "মালদ্বীপের প্রবাল প্রাচীর।"
    },
    evidenceLevel: "high",
    geometryType: "documented-corridor",
    uncertaintyNote: "প্রামাণ্য বাণিজ্য রুট।",
    sources: ["src-bay-of-bengal"]
  },
  {
    id: "SU-05",
    name: "চট্টগ্রাম → মধ্যপ্রাচ্য (হরমোজ ও এডেন লোহিত সাগর নেটওয়ার্ক)",
    routeType: "maritime",
    historicalPeriod: "sultanate",
    periodLabel: "১৩৩৮ – ১৫৫০ খ্রিস্টাব্দ (Sultanate)",
    startYear: 1338,
    endYear: 1550,
    earliestEvidenceYear: 1338,
    peakActivityStart: 1400,
    peakActivityEnd: 1515,
    lastKnownEvidenceYear: 1550,
    datePrecision: "Approximate",
    dateNotes: "আরব ও পারস্য বণিকদের মাধ্যমে মসলিন ও চিনি রপ্তানি এবং আরবীয় ঘোড়া আমদানি।",
    directOrNetwork: "Maritime Trade Network",
    origin: { name: "চট্টগ্রাম বন্দর", country: "বাংলাদেশ", latitude: 22.3569, longitude: 91.7832 },
    destination: { name: "হরমোজ ও এডেন", country: "ইরান / ইয়েমেন", latitude: 12.7855, longitude: 45.0187 },
    stops: [
      { name: "চট্টগ্রাম", latitude: 22.3569, longitude: 91.7832, role: "রপ্তানি বন্দর", source: "src-bay-of-bengal" },
      { name: "কালিকট (মালাবার)", latitude: 11.2588, longitude: 75.7804, role: "মধ্যবর্তী বাণিজ্য বন্দর", source: "src-bay-of-bengal" },
      { name: "হরমোজ ও এডেন", latitude: 12.7855, longitude: 45.0187, role: "মধ্যপ্রাচ্য প্রবেশদ্বার", source: "src-bay-of-bengal" }
    ],
    waypoints: [[22.3569, 91.7832], [11.2588, 75.7804], [27.0000, 56.4000], [12.7855, 45.0187]],
    commodities: ["ঢাকাই ও সোনারগাঁও মসলিন", "চিনি", "আরবীয় যুদ্ধাশ্ব ও রৌপ্য (আমদানি)"],
    tradingPowers: ["বাংলা সালতানাত", "আরব ও পারস্য বণিক"],
    transportMethod: "সমুদ্রগামী ধো (Dhow)",
    historicalBackground:
      "সুলতানি আমলে মক্কা ও মদিনার সাথে বাংলার সুলতানদের ঘনিষ্ঠ সম্পর্ক ছিল; সুলতান গিয়াসউদ্দিন আজম শাহ মক্কা ও মদিনায় মাদ্রাসা নির্মাণের অর্থ এই পথেই পাঠিয়েছিলেন।",
    historicalSignificance:
      "মধ্যপ্রাচ্যের বাজারে বাংলার মসলিনের খ্যাতি প্রতিষ্ঠা।",
    navigationInformation: {
      sailingSeason: "ডিসেম্বর – ফেব্রুয়ারি",
      hazards: "আরব সাগরের ঝড়।"
    },
    evidenceLevel: "high",
    geometryType: "historically-supported-corridor",
    uncertaintyNote: "প্রামাণ্য বাণিজ্য নেটওয়ার্ক।",
    sources: ["src-bay-of-bengal"]
  },
  {
    id: "SU-08",
    name: "সোনারগাঁও ↔ চট্টগ্রাম অভ্যন্তরীণ-উপকূলীয় বাণিজ্য অক্ষ",
    routeType: "riverine",
    historicalPeriod: "sultanate",
    periodLabel: "১৩৩৮ – ১৫৭৬ খ্রিস্টাব্দ (Sultanate)",
    startYear: 1338,
    endYear: 1576,
    earliestEvidenceYear: 1338,
    peakActivityStart: 1338,
    peakActivityEnd: 1576,
    lastKnownEvidenceYear: 1576,
    datePrecision: "Exact",
    dateNotes: "১৩৩৮ সালে ফখরুদ্দিন মুবারক শাহ সোনারগাঁও ও চট্টগ্রাম জয় করে দুটি শহরকে বাণিজ্যিকভাবে যুক্ত করেন।",
    directOrNetwork: "Direct Riverine & Coastal Route",
    origin: { name: "সোনারগাঁও (নারায়ণগঞ্জ)", country: "বাংলাদেশ", latitude: 23.6465, longitude: 90.5989 },
    destination: { name: "চট্টগ্রাম বন্দর", country: "বাংলাদেশ", latitude: 22.3569, longitude: 91.7832 },
    stops: [
      { name: "সোনারগাঁও", latitude: 23.6465, longitude: 90.5989, role: "সুলতানি রাজধানী ও মসলিন কেন্দ্র", source: "src-bay-of-bengal" },
      { name: "মেঘনা মোহনা ও সন্দ্বীপ", latitude: 22.4800, longitude: 91.4500, role: "নদী-সমুদ্র সংযোগ", source: "src-bay-of-bengal" },
      { name: "চট্টগ্রাম", latitude: 22.3569, longitude: 91.7832, role: "সমুদ্রবন্দর", source: "src-bay-of-bengal" }
    ],
    waypoints: [[23.6465, 90.5989], [23.2000, 90.6500], [22.4800, 91.4500], [22.3569, 91.7832]],
    commodities: ["সোনারগাঁও মসলিন", "চাল", "লবণ", "আমদানিকৃত বিদেশি পণ্য"],
    tradingPowers: ["স্বাধীন বাংলা সালতানাত"],
    transportMethod: "নদী ও উপকূলীয় নৌযান",
    historicalBackground:
      "সোনারগাঁওয়ে উৎপাদিত বিশ্বখ্যাত মসলিন মেঘনা নদী বেয়ে চট্টগ্রাম বন্দরে যেত এবং সেখান থেকে বিদেশে রপ্তানি হতো।",
    historicalSignificance:
      "পূর্ব বাংলার অর্থনৈতিক সমৃদ্ধির মূল চালিকাশক্তি।",
    navigationInformation: {
      sailingSeason: "অক্টোবর – এপ্রিল (শান্ত মেঘনা মোহনা)",
      hazards: "বর্ষায় মেঘনা মোহনার উত্তাল ঢেউ।"
    },
    evidenceLevel: "high",
    geometryType: "documented-corridor",
    uncertaintyNote: "প্রামাণ্য বাণিজ্য রুট।",
    sources: ["src-bay-of-bengal"]
  },
  {
    id: "SU-09",
    name: "সোনারগাঁও → গৌড় ও পান্ডুয়া (গঙ্গা-ব্রহ্মপুত্র অভ্যন্তরীণ নদীপথ)",
    routeType: "riverine",
    historicalPeriod: "sultanate",
    periodLabel: "১৩৩৮ – ১৫৭৬ খ্রিস্টাব্দ (Sultanate)",
    startYear: 1338,
    endYear: 1576,
    earliestEvidenceYear: 1338,
    peakActivityStart: 1352,
    peakActivityEnd: 1565,
    lastKnownEvidenceYear: 1576,
    datePrecision: "Exact",
    dateNotes: "শামসুদ্দিন ইলিয়াস শাহ সমগ্র বাংলা একত্রিত করার পর দুই অঞ্চলের রাজধানীর মধ্যে প্রধান যোগাযোগ পথ।",
    directOrNetwork: "Direct Riverine Route",
    origin: { name: "সোনারগাঁও", country: "বাংলাদেশ", latitude: 23.6465, longitude: 90.5989 },
    destination: { name: "গৌড় ও পান্ডুয়া (মালদহ)", country: "ভারত (পশ্চিমবঙ্গ)", latitude: 24.8600, longitude: 88.1400 },
    stops: [
      { name: "সোনারগাঁও", latitude: 23.6465, longitude: 90.5989, role: "পূর্ব বাংলার কেন্দ্র", source: "src-bay-of-bengal" },
      { name: "গৌড় ও পান্ডুয়া", latitude: 24.8600, longitude: 88.1400, role: "সালতানাতের রাজধানী", source: "src-bay-of-bengal" }
    ],
    waypoints: [[23.6465, 90.5989], [23.8500, 89.7500], [24.8600, 88.1400]],
    commodities: ["মসলিন", "রেশম", "চাল ও রাজস্ব"],
    tradingPowers: ["ইলিয়াস শাহী ও হুসেন শাহী সালতানাত"],
    transportMethod: "নদী নৌকা ও সুলতানি নৌবহর",
    historicalBackground:
      "পদ্মা ও মহানন্দা নদীপথে পূর্ব বাংলার সোনারগাঁওয়ের সাথে উত্তরবঙ্গের গৌড় ও পান্ডুয়ার নিরবচ্ছিন্ন বাণিজ্য চলত।",
    historicalSignificance: "অখণ্ড বাংলার অভ্যন্তরীণ বাজার সংযোগ।",
    navigationInformation: {
      sailingSeason: "সারা বছর",
      hazards: "বর্ষাকালীন স্রোত।"
    },
    evidenceLevel: "high",
    geometryType: "documented-corridor",
    uncertaintyNote: "প্রামাণ্য নদীপথ।",
    sources: ["src-bay-of-bengal"]
  },

  // ================== D1. MUGHAL BENGAL — INTERNAL RIVERINE (1576 – 1757 CE) ==================
  {
    id: "MU-01",
    name: "ঢাকা (জাহাঙ্গীরনগর) ↔ হুগলি অভ্যন্তরীণ নদীপথ",
    routeType: "riverine",
    historicalPeriod: "mughal_bengal",
    periodLabel: "১৬১০ – ১৭৫৭ খ্রিস্টাব্দ (Mughal)",
    startYear: 1610,
    endYear: 1757,
    earliestEvidenceYear: 1610,
    peakActivityStart: 1640,
    peakActivityEnd: 1757,
    lastKnownEvidenceYear: 1757,
    datePrecision: "Exact",
    dateNotes: "১৬১০ সালে ঢাকা রাজধানী হওয়ার পর হুগলি বন্দরের সাথে প্রধান রপ্তানি করিডোর।",
    directOrNetwork: "Direct Riverine Route",
    origin: { name: "জাহাঙ্গীরনগর (ঢাকা)", country: "বাংলাদেশ", latitude: 23.7104, longitude: 90.4074 },
    destination: { name: "হুগলি বন্দর", country: "ভারত (পশ্চিমবঙ্গ)", latitude: 22.8950, longitude: 88.3950 },
    stops: [
      { name: "ঢাকা (বুড়িগঙ্গা)", latitude: 23.7104, longitude: 90.4074, role: "রাজধানী ও মসলিন কেন্দ্র", source: "src-pitt-transport" },
      { name: "পদ্মা ও জলঙ্গী সংযোগ", latitude: 23.8500, longitude: 89.2000, role: "নদীপথ করিডোর", source: "src-pitt-transport" },
      { name: "হুগলি বন্দর", latitude: 22.8950, longitude: 88.3950, role: "আন্তর্জাতিক সমুদ্রবন্দর", source: "src-hugli-17th" }
    ],
    waypoints: [[23.7104, 90.4074], [23.8500, 89.2000], [23.4000, 88.3700], [22.8950, 88.3950]],
    commodities: ["ঢাকাই মসলিন", "সূক্ষ্ম সুতিবস্ত্র", "চাল ও ঘি"],
    tradingPowers: ["মুঘল প্রশাসন", "ভারতীয়, আর্মেনীয় ও ইউরোপীয় বণিক"],
    transportMethod: "বজরা ও পাতাম নৌকা",
    historicalBackground:
      "ঢাকায় উৎপাদিত মসলিন বুড়িগঙ্গা, ধলেশ্বরী, পদ্মা ও জলঙ্গী-ভাগীরথী নদীপথে হুগলি বন্দরে পৌঁছাত।",
    historicalSignificance: "মুঘল বাংলার দুই অর্থনৈতিক রাজধানীর সংযোগ।",
    navigationInformation: {
      sailingSeason: "বর্ষায় জলঙ্গী দিয়ে সরাসরি এবং শীতে সুন্দরবন হয়ে ঘুরপথ",
      hazards: "নদীর চরা ও শুল্ক চৌকি।"
    },
    evidenceLevel: "high",
    geometryType: "documented-corridor",
    uncertaintyNote: "প্রামাণ্য নদীপথ।",
    sources: ["src-pitt-transport", "src-hugli-17th"]
  },
  {
    id: "MU-02",
    name: "ঢাকা ↔ চট্টগ্রাম (শায়েস্তা খাঁ পরবর্তী নিরাপদ উপকূলীয় রুট)",
    routeType: "riverine",
    historicalPeriod: "mughal_bengal",
    periodLabel: "১৬৬৬ – ১৭৫৭ খ্রিস্টাব্দ (Mughal)",
    startYear: 1666,
    endYear: 1757,
    earliestEvidenceYear: 1666,
    peakActivityStart: 1670,
    peakActivityEnd: 1757,
    lastKnownEvidenceYear: 1757,
    datePrecision: "Exact",
    dateNotes: "১৬৬৬ সালে সুবাহদার শায়েস্তা খাঁর চট্টগ্রাম বিজয় ও মগ-পর্তুগিজ জলদস্যু দমনের পর এই পথ নিরাপদ হয়।",
    directOrNetwork: "Direct Riverine & Coastal Route",
    origin: { name: "জাহাঙ্গীরনগর (ঢাকা)", country: "বাংলাদেশ", latitude: 23.7104, longitude: 90.4074 },
    destination: { name: "চট্টগ্রাম (ইসলামাবাদ)", country: "বাংলাদেশ", latitude: 22.3569, longitude: 91.7832 },
    stops: [
      { name: "ঢাকা", latitude: 23.7104, longitude: 90.4074, role: "রাজধানী", source: "src-pitt-transport" },
      { name: "সন্দ্বীপ", latitude: 22.4800, longitude: 91.4500, role: "লবণ ও জাহাজ নির্মাণ কেন্দ্র", source: "src-hugli-17th" },
      { name: "চট্টগ্রাম (ইসলামাবাদ)", latitude: 22.3569, longitude: 91.7832, role: "পূর্বাঞ্চলীয় বন্দর", source: "src-hugli-17th" }
    ],
    waypoints: [[23.7104, 90.4074], [23.1000, 90.7000], [22.4800, 91.4500], [22.3569, 91.7832]],
    commodities: ["লবণ", "জাহাজ নির্মাণের কাঠ", "চাল ও বস্ত্র"],
    tradingPowers: ["মুঘল সাম্রাজ্য"],
    transportMethod: "মুঘল নৌবহর (নওয়ারা) ও বাণিজ্য নৌকা",
    historicalBackground:
      "চট্টগ্রাম জয়ের পর শায়েস্তা খাঁ এর নাম রাখেন 'ইসলামাবাদ' এবং সন্দ্বীপের লবণ ও চট্টগ্রামের জাহাজ নির্মাণ শিল্প ঢাকার সাথে যুক্ত হয়।",
    historicalSignificance: "উপকূলীয় নিরাপত্তার পর পূর্ব বাংলার বাণিজ্যের পুনরুজ্জীবন।",
    navigationInformation: {
      sailingSeason: "অক্টোবর – এপ্রিল",
      hazards: "মেঘনা মোহনার ঘূর্ণিঝড়।"
    },
    evidenceLevel: "high",
    geometryType: "documented-corridor",
    uncertaintyNote: "১৬৬৬ সালের পর থেকে সুনির্দিষ্ট।",
    sources: ["src-hugli-17th", "src-pitt-transport"]
  },
  {
    id: "MU-05",
    name: "হুগলি ↔ কাশিমবাজার ও মুর্শিদাবাদ (ভাগীরথী রেশম করিডোর)",
    routeType: "riverine",
    historicalPeriod: "mughal_bengal",
    periodLabel: "১৬৫০ – ১৭৫৭ খ্রিস্টাব্দ (Mughal)",
    startYear: 1650,
    endYear: 1757,
    earliestEvidenceYear: 1650,
    peakActivityStart: 1704,
    peakActivityEnd: 1757,
    lastKnownEvidenceYear: 1757,
    datePrecision: "Exact",
    dateNotes: "১৭০৪ সালে মুর্শিদকুলি খাঁ মুর্শিদাবাদে রাজধানী স্থানান্তরের পর বাংলার সবচেয়ে ব্যস্ত নদীপথ।",
    directOrNetwork: "Direct Riverine Route",
    origin: { name: "হুগলি বন্দর", country: "ভারত (পশ্চিমবঙ্গ)", latitude: 22.8950, longitude: 88.3950 },
    destination: { name: "কাশিমবাজার ও মুর্শিদাবাদ", country: "ভারত (পশ্চিমবঙ্গ)", latitude: 24.1759, longitude: 88.2802 },
    stops: [
      { name: "হুগলি", latitude: 22.8950, longitude: 88.3950, role: "বন্দর", source: "src-pitt-transport" },
      { name: "নবদ্বীপ ও কাটোয়া", latitude: 23.4000, longitude: 88.3700, role: "মধ্যবর্তী নদীবন্দর", source: "src-pitt-transport" },
      { name: "মুর্শিদাবাদ ও কাশিমবাজার", latitude: 24.1759, longitude: 88.2802, role: "নবাবী রাজধানী ও রেশম কেন্দ্র", source: "src-dutch-bengal" }
    ],
    waypoints: [[22.8950, 88.3950], [23.4000, 88.3700], [24.1759, 88.2802]],
    commodities: ["কাঁচা রেশম", "রেশম বস্ত্র", "রাজকীয় কোষাগার ও টাঁকশাল মুদ্রা"],
    tradingPowers: ["বাংলার নবাবগণ", "জগৎ শেঠ ব্যাংকিং হাউস", "ইউরোপীয় কোম্পানি"],
    transportMethod: "বজরা ও পাতাম",
    historicalBackground:
      "মুর্শিদাবাদ রাজধানী হওয়ার পর হুগলি ও কলকাতার সাথে ভাগীরথী নদীপথে প্রতিদিন শত শত বাণিজ্য নৌকা চলাচল করত।",
    historicalSignificance: "নবাবী বাংলার অর্থনীতির মূল প্রাণকেন্দ্র।",
    navigationInformation: {
      sailingSeason: "বর্ষায় সরাসরি ভাগীরথী দিয়ে",
      hazards: "গ্রীষ্মকালে নদীর নাব্যতা হ্রাস।"
    },
    evidenceLevel: "high",
    geometryType: "documented-corridor",
    uncertaintyNote: "প্রামাণ্য নদীপথ।",
    sources: ["src-pitt-transport", "src-dutch-bengal"]
  },
  {
    id: "MU-07",
    name: "পাটনা → রাজমহল → হুগলি (গঙ্গা-ভাগীরথী বাণিজ্য ধমনী)",
    routeType: "riverine",
    historicalPeriod: "mughal_bengal",
    periodLabel: "১৫৭৬ – ১৭৫৭ খ্রিস্টাব্দ (Mughal)",
    startYear: 1576,
    endYear: 1757,
    earliestEvidenceYear: 1576,
    peakActivityStart: 1620,
    peakActivityEnd: 1757,
    lastKnownEvidenceYear: 1757,
    datePrecision: "Exact",
    dateNotes: "উত্তর ভারত ও বিহারের সাথে বাংলার প্রধান জলপথ।",
    directOrNetwork: "Direct Riverine Corridor",
    origin: { name: "পাটনা (আজিমাবাদ)", country: "ভারত (বিহার)", latitude: 25.5941, longitude: 85.1376 },
    destination: { name: "হুগলি বন্দর", country: "ভারত (পশ্চিমবঙ্গ)", latitude: 22.8950, longitude: 88.3950 },
    stops: [
      { name: "পাটনা", latitude: 25.5941, longitude: 85.1376, role: "শোরা ও আফিম সংগ্রহ কেন্দ্র", source: "src-pitt-transport" },
      { name: "রাজমহল", latitude: 25.0500, longitude: 87.8300, role: "বাংলার প্রবেশদ্বার ও টাঁকশাল শহর", source: "src-pitt-transport" },
      { name: "হুগলি", latitude: 22.8950, longitude: 88.3950, role: "রপ্তানি সমুদ্রবন্দর", source: "src-hugli-17th" }
    ],
    waypoints: [[25.5941, 85.1376], [25.0500, 87.8300], [24.1759, 88.2802], [22.8950, 88.3950]],
    commodities: ["শোরা (Saltpetre)", "আফিম", "নীল", "মসলিন"],
    tradingPowers: ["মুঘল সাম্রাজ্য", "আর্মেনীয়, ভারতীয় ও ইউরোপীয় বণিক"],
    transportMethod: "বৃহৎ পণ্যবাহী নদী নৌকা (Patelas)",
    historicalBackground:
      "বিহারের পাটনা থেকে শোরা ও উত্তর ভারতের পণ্য রাজমহল গিরিপথ ও গঙ্গা-ভাগীরথী নদী বেয়ে হুগলিতে আসত।",
    historicalSignificance: "উত্তর ভারত ও বঙ্গোপসাগরের প্রধান বাণিজ্যিক সংযোগ।",
    navigationInformation: {
      sailingSeason: "বর্ষায় দ্রুতগতির স্রোতে নিম্নগামী যাত্রা",
      hazards: "রাজমহলের পাহাড়ি বাঁকের প্রবল স্রোত।"
    },
    evidenceLevel: "high",
    geometryType: "documented-corridor",
    uncertaintyNote: "প্রামাণ্য নদীপথ।",
    sources: ["src-pitt-transport", "src-hugli-17th"]
  }
];