// বাংলার ঐতিহাসিক চিত্রশালা ও আর্কাইভ (Phase 4 — Stage 6)
// প্রতিটি ছবির ধরন (Image Type), উৎস (Source) এবং লাইসেন্স স্পষ্টভাবে উল্লেখ করা হয়েছে
export const GALLERY_CATEGORIES = [
  { id: "all", label: "সব আর্কাইভ" },
  { id: "archaeology", label: "প্রত্নতাত্ত্বিক নিদর্শন" },
  { id: "architecture", label: "মধ্যযুগীয় ও মুঘল স্থাপত্য" },
  { id: "maps", label: "ঐতিহাসিক মানচিত্র" },
  { id: "textiles", label: "মসলিন ও কারুশিল্প" },
  { id: "colonial", label: "ঔপনিবেশিক ও আধুনিক" },
];

export const HISTORICAL_GALLERY = [
  {
    id: "gal-mahasthangarh",
    title: "পুণ্ড্রনগর (মহাস্থানগড়) প্রত্নতাত্ত্বিক দুর্গপ্রাচীর",
    category: "archaeology",
    imageType: "Modern photograph of a historical site",
    period: "খ্রিস্টপূর্ব ৩য় শতক – মধ্যযুগ",
    year: -250,
    locationName: "মহাস্থানগড়, বগুড়া (বাংলাদেশ)",
    coords: [24.961, 89.342],
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Mahasthangarh_citadel_wall.jpg/800px-Mahasthangarh_citadel_wall.jpg",
    description:
      "প্রাচীন পুণ্ড্রবর্ধন ভুক্তির রাজধানী পুণ্ড্রনগরের ইটনির্মিত প্রাচীন দুর্গপ্রাচীর ও প্রত্নতাত্ত্বিক ধ্বংসাবশেষ। এখান থেকে মৌর্য আমলের ব্রাহ্মী শিলালিপি আবিষ্কৃত হয়েছে।",
    source: "Wikimedia Commons / Bangladesh Department of Archaeology Archive",
    attribution: "Wikimedia Commons Contributors",
    license: "CC BY-SA 4.0",
    sourceIds: ["majumdar_1943", "banglapedia"],
  },
  {
    id: "gal-paharpur",
    title: "সোমপুর মহাবিহার (পাহাড়পুর বৌদ্ধ বিহার)",
    category: "archaeology",
    imageType: "Archaeological photograph",
    period: "পাল রাজবংশ (৮ম – ৯ম শতাব্দী CE)",
    year: 800,
    locationName: "বদলগাছী, নওগাঁ (বাংলাদেশ)",
    coords: [25.031, 88.976],
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Somapura_Mahavihara_Paharpur.jpg/800px-Somapura_Mahavihara_Paharpur.jpg",
    description:
      "পাল সম্রাট ধর্মপাল নির্মিত হিমালয়ের দক্ষিণে অন্যতম বৃহৎ বৌদ্ধ মহাবিহার ও ইউনেস্কো বিশ্ব ঐতিহ্যবাহী স্থান।",
    source: "Wikimedia Commons / UNESCO World Heritage Archive",
    attribution: "Wikimedia Commons Contributors",
    license: "CC BY-SA 3.0",
    sourceIds: ["majumdar_1943", "banglapedia"],
  },
  {
    id: "gal-adina-mosque",
    title: "আদিনা মসজিদ, হযরত পাণ্ডুয়া",
    category: "architecture",
    imageType: "Modern photograph of a historical site",
    period: "বাংলা সালতানাত (১৩৭৩ খ্রিস্টাব্দ)",
    year: 1373,
    locationName: "পাণ্ডুয়া, মালদহ (পশ্চিমবঙ্গ)",
    coords: [25.14, 88.16],
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Adina_Mosque_Pandua.jpg/800px-Adina_Mosque_Pandua.jpg",
    description:
      "ইলিয়াস শাহী বংশের দ্বিতীয় সুলতান সিকান্দার শাহ নির্মিত সুলতানি স্থাপত্যের অনন্য নিদর্শন, যা তৎকালীন উপমহাদেশের বৃহত্তম মসজিদ ছিল।",
    source: "Wikimedia Commons / ASI Monument Archive",
    attribution: "Wikimedia Commons Contributors",
    license: "CC BY-SA 4.0",
    sourceIds: ["eaton_1993", "sarkar_1948"],
  },
  {
    id: "gal-shat-gombuj",
    title: "ষাট গম্বুজ মসজিদ, বাগেরহাট (খলিফাতাবাদ)",
    category: "architecture",
    imageType: "Modern photograph of a historical site",
    period: "বাংলা সালতানাত (১৫শ শতাব্দী CE)",
    year: 1450,
    locationName: "বাগেরহাট (খুলনা বিভাগ, বাংলাদেশ)",
    coords: [22.674, 89.742],
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/Sixty_Dome_Mosque_Bagerhat.jpg/800px-Sixty_Dome_Mosque_Bagerhat.jpg",
    description:
      "খান জাহান আলী নির্মিত সুলতানি আমলের স্থাপত্য ও সুন্দরবন সংলগ্ন 'খলিফাতাবাদ' নগর সভ্যতার প্রধান নিদর্শন।",
    source: "Wikimedia Commons / UNESCO Heritage Collection",
    attribution: "Wikimedia Commons Contributors",
    license: "CC BY-SA 4.0",
    sourceIds: ["eaton_1993", "banglapedia"],
  },
  {
    id: "gal-rennell-map-1776",
    title: "জেমস রেনেলের বাংলার ঐতিহাসিক মানচিত্র (A Map of Bengal and Bahar)",
    category: "maps",
    imageType: "Historical map",
    period: "অষ্টাদশ শতাব্দী (১৭৭৬ খ্রিস্টাব্দ)",
    year: 1776,
    locationName: "সমগ্র বাংলা ও বিহার অববাহিকা",
    coords: [23.80, 89.50],
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/1776_Rennell_Map_of_Bengal_and_Bahar.jpg/800px-1776_Rennell_Map_of_Bengal_and_Bahar.jpg",
    description:
      "বাংলার প্রথম সার্ভেয়ার জেনারেল মেজর জেমস রেনেল প্রণীত বৈজ্ঞানিক মানচিত্র, যেখানে অষ্টাদশ শতকের গঙ্গা, ব্রহ্মপুত্র ও পদ্মার প্রাচীন গতিপথ স্পষ্ট দেখা যায়।",
    source: "David Rumsey Historical Map Collection / Wikimedia Commons",
    attribution: "James Rennell (1776)",
    license: "Public Domain",
    sourceIds: ["chaudhury_1995", "banglapedia"],
  },
  {
    id: "gal-lalbagh-fort",
    title: "লালবাগ কেল্লা (আওরঙ্গবাদ দুর্গ), ঢাকা",
    category: "architecture",
    imageType: "Modern photograph of a historical site",
    period: "মুঘল আমল (১৬৭৮ – ১৬৮৪ খ্রিস্টাব্দ)",
    year: 1680,
    locationName: "লালবাগ, পুরান ঢাকা (বাংলাদেশ)",
    coords: [23.719, 90.388],
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Lalbagh_Fort_Dhaka_Bangladesh.jpg/800px-Lalbagh_Fort_Dhaka_Bangladesh.jpg",
    description:
      "সুবেদার শাহজাদা মুহাম্মদ আজম শাহ ও পরবর্তীতে শায়েস্তা খানের তত্ত্বাবধানে নির্মিত মুঘল স্থাপত্যের অন্যতম শ্রেষ্ঠ নিদর্শন।",
    source: "Wikimedia Commons / Bangladesh Archaeology Archive",
    attribution: "Wikimedia Commons Contributors",
    license: "CC BY-SA 4.0",
    sourceIds: ["karim_1964", "banglapedia"],
  },
  {
    id: "gal-dhaka-muslin",
    title: "ঐতিহাসিক ঢাকাই মসলিন ও জামদানি বয়ন ঐতিহ্য",
    category: "textiles",
    imageType: "Museum object",
    period: "মুঘল ও নবাবী আমল (১৭শ – ১৮শ শতাব্দী)",
    year: 1700,
    locationName: "ঢাকা ও সোনারগাঁও অঞ্চল",
    coords: [23.65, 90.60],
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Muslin_woman_in_Dhaka%2C_18th_century.jpg/600px-Muslin_woman_in_Dhaka%2C_18th_century.jpg",
    description:
      "অষ্টাদশ শতকের চিত্রকর্মে সূক্ষ্ম ঢাকাই মসলিন বস্ত্র। মসলিন ছিল প্রাচীন ও মধ্যযুগীয় বাংলার বৈশ্বিক রপ্তানি বাণিজ্যের প্রধান আকর্ষণ।",
    source: "Victoria and Albert Museum / Wikimedia Commons",
    attribution: "18th Century Bengal School Illustration",
    license: "Public Domain",
    sourceIds: ["karim_1964", "prakash_1985", "banglapedia"],
  },
  {
    id: "gal-panam-nagar",
    title: "পানাম নগর, সোনারগাঁও",
    category: "colonial",
    imageType: "Modern photograph of a historical site",
    period: "উনিশ শতক – বিংশ শতকের সূচনা",
    year: 1890,
    locationName: "সোনারগাঁও, নারায়ণগঞ্জ (বাংলাদেশ)",
    coords: [23.644, 90.601],
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Panam_Nagar_Sonargaon.jpg/800px-Panam_Nagar_Sonargaon.jpg",
    description:
      "সুলতানি আমলের রাজধানী সোনারগাঁওয়ের বুকে উনিশ শতকের ধনী বস্ত্র ব্যবসায়ীদের নির্মিত ঐতিহাসিক বাণিজ্যিক আবাসিক নগরী।",
    source: "Wikimedia Commons / World Monuments Fund Archive",
    attribution: "Wikimedia Commons Contributors",
    license: "CC BY-SA 4.0",
    sourceIds: ["banglapedia"],
  },
];