// Phase 5 — Stage 1: Grounded Historical RAG Knowledge Engine
// বাংলা ও ইংরেজি প্রশ্নের জন্য হাইব্রিড রিট্রিভাল, ইনটেন্ট ডিটেকশন ও সোর্স ভ্যালিডেশন ইঞ্জিন

import { HISTORICAL_CITIES } from "../data/historicalCities";
import { HISTORICAL_EVENTS } from "../data/historicalEvents";
import { HISTORICAL_STORIES } from "../data/historicalStories";
import { historicalTradeRoutes } from "../data/mapLayersData";
import { ancientJanapadas } from "../data/janapadas";
import { historyData } from "../data/historyData";
import { getSourcesByIds } from "../data/historicalSources";

// বাংলা ও ইংরেজি ঐতিহাসিক প্রতিশব্দ ও বিকল্প নাম ম্যাপিং
const ALIAS_MAP = {
  tamralipta: ["তাম্রলিপ্ত", "তাম্রলিপ্তি", "তমলুক", "tamralipta", "tamluk"],
  satgaon: ["সাতগাঁও", "সপ্তগ্রাম", "পোর্তো পেকেনো", "satgaon", "saptagram", "saraswati", "সরস্বতী"],
  gaur: ["গৌড়", "গৌড়", "লখনৌতি", "লক্ষ্মণাবতী", "gaur", "lakhnauti"],
  pandua: ["পাণ্ডুয়া", "পান্ডুয়া", "ফিরোজাবাদ", "pandua", "adina", "আদিনা"],
  sonargaon: ["সোনারগাঁও", "সোনারগাঁ", "সুবর্ণগ্রাম", "sonargaon", "ঈসা খাঁ", "isa khan", "পানাম"],
  chittagong: ["চট্টগ্রাম", "চাটিগাঁও", "পোর্তো গ্রান্দে", "ইসলামাবাদ", "chittagong", "porto grande"],
  dhaka: ["ঢাকা", "জাহাঙ্গীরনগর", "dhaka", "dacca", "jahangirnagar", "মসলিন", "muslin"],
  hugli: ["হুগলি", "হুগলী", "চুঁচুড়া", "hugli", "hooghly", "পর্তুগিজ", "portuguese"],
  murshidabad: ["মুর্শিদাবাদ", "মকসুদাবাদ", "murshidabad", "সিরাজউদ্দৌলা", "পলাশী", "plassey", "1757"],
  kasimbazar: ["কাশিমবাজার", "কসিমবাজার", "kasimbazar", "রেশম", "silk"],
  calcutta: ["কলকাতা", "কলিকাতা", "calcutta", "kolkata", "ফোর্ট উইলিয়াম", "জব চার্নক"],
  rajmahal: ["রাজমহল", "আকবরনগর", "rajmahal", "শাহ সুজা"],
  balasore: ["বালেশ্বর", "বালাসোর", "balasore"],
  river: ["নদী", "গঙ্গা", "পদ্মা", "মেঘনা", "ভাগীরথী", "সরস্বতী", "river", "rivers", "ganges"],
  trade: ["বাণিজ্য", "বন্দর", "রুট", "রপ্তানি", "আমদানি", "trade", "port", "ports", "route", "commerce"],
  mughal: ["মুঘল", "মোগল", "শায়েস্তা খান", "ইসলাম খান", "mughal", "subah"],
  sultanate: ["সুলতানি", "ইলিয়াস শাহ", "হোসেন শাহ", "sultanate"],
};

function expandQueryTokens(query) {
  const q = query.toLowerCase().trim();
  const baseTokens = q
    .replace(/[?!.,।;:"'()]/g, " ")
    .split(/\s+/)
    .filter((t) => t.length >= 2);

  const expanded = new Set(baseTokens);
  Object.values(ALIAS_MAP).forEach((synonyms) => {
    const matched = synonyms.some((syn) => q.includes(syn.toLowerCase()));
    if (matched) {
      synonyms.forEach((syn) => expanded.add(syn.toLowerCase()));
    }
  });
  return Array.from(expanded);
}

function scoreText(text, tokens) {
  if (!text) return 0;
  const lower = text.toLowerCase();
  let score = 0;
  tokens.forEach((tok) => {
    if (lower.includes(tok)) {
      score += tok.length >= 4 ? 3 : 1.5;
    }
  });
  return score;
}

export function detectQueryIntent(query) {
  const q = query.toLowerCase();
  if (q.includes("তুলনা") || q.includes("পার্থক্য") || q.includes("compare") || q.includes("difference") || q.includes("vs")) {
    return "comparison";
  }
  if (q.includes("পতন") || q.includes("কেন") || q.includes("decline") || q.includes("why") || q.includes("নদী") || q.includes("river")) {
    return "causal_analysis";
  }
  if (q.includes("বন্দর") || q.includes("বাণিজ্য") || q.includes("রুট") || q.includes("port") || q.includes("trade") || q.includes("মসলিন") || q.includes("muslin")) {
    return "trade_network";
  }
  if (q.includes("১৭৫৭") || q.includes("1757") || q.includes("পলাশী") || q.includes("plassey") || q.includes("পরিবর্তন") || q.includes("changed")) {
    return "turning_point";
  }
  return "general_inquiry";
}

export function retrieveHistoricalKnowledge(query) {
  const tokens = expandQueryTokens(query);
  const intent = detectQueryIntent(query);

  // ১. ঐতিহাসিক নগর ও বন্দর রিট্রিভাল
  const scoredCities = HISTORICAL_CITIES.map((city) => {
    const searchable = [
      city.name,
      city.modernName,
      city.alternativeNames.join(" "),
      city.summary,
      city.economicHistory,
      city.politicalHistory,
      city.geographyAndRivers,
      city.riseAndDecline,
    ].join(" ");
    const score = scoreText(searchable, tokens) + (scoreText(city.name, tokens) * 2);
    return { item: city, score };
  })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  // ২. ঐতিহাসিক ঘটনাবলি রিট্রিভাল
  const scoredEvents = HISTORICAL_EVENTS.map((evt) => {
    const searchable = [
      evt.title,
      evt.date,
      evt.locationName,
      evt.summary,
      evt.significance,
      (evt.relatedEntities || []).join(" "),
    ].join(" ");
    const score = scoreText(searchable, tokens) + scoreText(evt.title, tokens) * 1.5;
    return { item: evt, score };
  })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  // ৩. বাণিজ্য রুট রিট্রিভাল
  const scoredRoutes = historicalTradeRoutes
    .map((route) => {
      const searchable = [
        route.name,
        route.period,
        route.origin,
        route.destination,
        (route.commodities || []).join(" "),
        (route.tradingPowers || []).join(" "),
        route.description || "",
      ].join(" ");
      const score = scoreText(searchable, tokens);
      return { item: route, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  // ৪. ঐতিহাসিক গল্প রিট্রিভাল
  const scoredStories = HISTORICAL_STORIES.map((story) => {
    const chapterTexts = story.chapters.map((c) => `${c.title} ${c.narrative} ${c.keyFact}`).join(" ");
    const searchable = `${story.title} ${story.summary} ${chapterTexts}`;
    const score = scoreText(searchable, tokens);
    return { item: story, score };
  })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 2);

  // ৫. প্রাচীন জনপদ ও যুগ তথ্য রিট্রিভাল
  const scoredJanapadas = ancientJanapadas
    .map((j) => {
      const score = scoreText(`${j.name} ${j.description} ${j.capital || ""}`, tokens);
      return { item: j, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 2);

  const eraPlaces = historyData.flatMap((m) =>
    m.subEras.flatMap((s) =>
      s.places.map((p) => ({
        ...p,
        eraTitle: `${m.mainTitle} (${s.subTitle})`,
        score: scoreText(`${p.name} ${p.ruler} ${p.year} ${p.story} ${s.subTitle}`, tokens),
      }))
    )
  )
    .filter((p) => p.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 2);

  return {
    intent,
    cities: scoredCities.map((c) => c.item),
    events: scoredEvents.map((e) => e.item),
    routes: scoredRoutes.map((r) => r.item),
    stories: scoredStories.map((s) => s.item),
    janapadas: scoredJanapadas.map((j) => j.item),
    eraPlaces,
  };
}

export function generateGroundedHistoricalResponse(query) {
  const retrieved = retrieveHistoricalKnowledge(query);
  const { cities, events, routes, stories, janapadas, eraPlaces, intent } = retrieved;

  const totalHits =
    cities.length +
    events.length +
    routes.length +
    stories.length +
    janapadas.length +
    eraPlaces.length;

  // কোনো প্রামাণিক তথ্য না পাওয়া গেলে সৎভাবে সীমাবদ্ধতা জানানো (Rule 3 & 13)
  if (totalHits === 0) {
    return {
      shortAnswer:
        "দুঃখিত, এই প্রশ্নটির সরাসরি উত্তর দেওয়ার মতো পর্যাপ্ত প্রামাণিক তথ্য বর্তমানে 'Bengal Through Time'-এর যাচাইকৃত ডেটাবেসে পাওয়া যায়নি।",
      background:
        "আমাদের ডেটাবেসে মূলত প্রাচীন জনপদ, তাম্রলিপ্ত, গৌড়, পাণ্ডুয়া, সাতগাঁও, সোনারগাঁও, চট্টগ্রাম, ঢাকা, হুগলি, মুর্শিদাবাদ, কাশিমবাজার, কলকাতা, রাজমহল, বালেশ্বর, মধ্যযুগীয় বাণিজ্য রুট ও প্রধান ঐতিহাসিক ঘটনাবলির তথ্য সংরক্ষিত আছে।",
      keyDates: [],
      cities: [],
      events: [],
      routes: [],
      stories: [],
      sources: [],
      evidenceStatus: "Limited / Insufficient Database Evidence",
      uncertaintyNote:
        "অযাচাইকৃত তথ্য এড়াতে কাল্পনিক উত্তর তৈরি করা হয়নি। নিচের সাজেস্টেড প্রশ্নগুলো থেকে অনুসন্ধান করতে পারেন।",
      followUpSuggestions: [
        "সাতগাঁও কেন গুরুত্বপূর্ণ ছিল এবং কীভাবে এর পতন ঘটল?",
        "মুঘল আমলে ঢাকার গুরুত্ব ও মসলিন বাণিজ্য সম্পর্কে বলুন",
        "মধ্যযুগে বাংলার প্রধান সমুদ্র ও নদীবন্দরগুলো কী কী ছিল?",
      ],
    };
  }

  // সোর্স আইডি একত্রিত করা ও ভ্যালিডেট করা
  const sourceIdSet = new Set();
  cities.forEach((c) => (c.sourceIds || []).forEach((id) => sourceIdSet.add(id)));
  events.forEach((e) => (e.sourceIds || []).forEach((id) => sourceIdSet.add(id)));
  stories.forEach((s) => (s.sourceIds || []).forEach((id) => sourceIdSet.add(id)));
  const validatedSources = getSourcesByIds(Array.from(sourceIdSet));

  // স্ট্রাকচার্ড উত্তর নির্মাণ
  let shortAnswer = "";
  const backgroundPoints = [];
  const keyDates = [];

  if (intent === "comparison" && cities.length >= 2) {
    const [c1, c2] = cities;
    shortAnswer = `${c1.name} এবং ${c2.name}—উভয়ই বাংলার বাণিজ্যিক ইতিহাসে গুরুত্বপূর্ণ ভূমিকা রেখেছে, তবে নদীপ্রবাহ ও রাজনৈতিক পরিবর্তনের ফলে এদের উত্থান ও পতনের কাল ভিন্ন ছিল।`;
    backgroundPoints.push(
      `• ${c1.name} (${c1.activePeriods}): ${c1.summary} পরিবর্তনের কারণ: ${c1.riseAndDecline}`
    );
    backgroundPoints.push(
      `• ${c2.name} (${c2.activePeriods}): ${c2.summary} পরিবর্তনের কারণ: ${c2.riseAndDecline}`
    );
  } else if (cities.length > 0) {
    const primary = cities[0];
    shortAnswer = `${primary.name} (${primary.activePeriods}): ${primary.summary}`;
    backgroundPoints.push(`• অর্থনীতি ও বাণিজ্য: ${primary.economicHistory}`);
    backgroundPoints.push(`• রাজনৈতিক প্রেক্ষাপট: ${primary.politicalHistory}`);
    backgroundPoints.push(`• নদী ও ভূগোল: ${primary.geographyAndRivers}`);
    backgroundPoints.push(`• উত্থান ও পরিবর্তন: ${primary.riseAndDecline}`);
    keyDates.push(`${primary.name}: ${primary.activePeriods}`);
  } else if (events.length > 0) {
    const primaryEvt = events[0];
    shortAnswer = `${primaryEvt.title} (${primaryEvt.date}): ${primaryEvt.summary}`;
    backgroundPoints.push(`• ঐতিহাসিক তাৎপর্য: ${primaryEvt.significance}`);
    backgroundPoints.push(`• অবস্থান: ${primaryEvt.locationName}`);
  } else if (routes.length > 0) {
    const primaryRoute = routes[0];
    shortAnswer = `${primaryRoute.name} (${primaryRoute.period}): ${primaryRoute.origin} থেকে ${primaryRoute.destination} পর্যন্ত বিস্তৃত একটি গুরুত্বপূর্ণ বাণিজ্য করিডোর।`;
    backgroundPoints.push(`• প্রধান বাণিজ্যিক পণ্য: ${(primaryRoute.commodities || []).join(", ")}`);
    backgroundPoints.push(`• সংশ্লিষ্ট শক্তি: ${(primaryRoute.tradingPowers || []).join(", ")}`);
  } else if (eraPlaces.length > 0) {
    const p = eraPlaces[0];
    shortAnswer = `${p.name} (${p.year}): ${p.story}`;
    backgroundPoints.push(`• যুগ ও শাসক: ${p.eraTitle} — ${p.ruler}`);
  } else if (janapadas.length > 0) {
    const j = janapadas[0];
    shortAnswer = `প্রাচীন ${j.name} জনপদ: ${j.description}`;
  }

  events.forEach((e) => keyDates.push(`${e.date} — ${e.title}`));

  // পরবর্তী অনুসন্ধানের সাজেশন
  const followUpSuggestions = [];
  if (cities[0]?.id === "satgaon") {
    followUpSuggestions.push("সাতগাঁও ও হুগলি বন্দরের মধ্যে পার্থক্য কী ছিল?");
    followUpSuggestions.push("বাংলায় পর্তুগিজ বণিকদের প্রভাব কেমন ছিল?");
  } else if (cities[0]?.id === "dhaka" || cities[0]?.id === "sonargaon") {
    followUpSuggestions.push("মুঘল বাংলার নদীপথের বাণিজ্য নেটওয়ার্ক কীভাবে কাজ করত?");
    followUpSuggestions.push("১৭৫৭ সালের পর বাংলার অর্থনীতি ও রাজনীতিতে কী পরিবর্তন আসে?");
  } else {
    followUpSuggestions.push("নদীপ্রবাহ কীভাবে বাংলার বন্দরগুলোর উত্থান-পতন নিয়ন্ত্রণ করেছে?");
    followUpSuggestions.push("মধ্যযুগে বাংলার প্রধান বাণিজ্যিক বন্দরগুলো কী কী ছিল?");
  }

  return {
    shortAnswer,
    background: backgroundPoints.join("\n"),
    keyDates: keyDates.slice(0, 4),
    cities,
    events,
    routes,
    stories,
    sources: validatedSources,
    evidenceStatus:
      validatedSources.length >= 2
        ? "Strong Evidence (Multiple Academic Sources)"
        : "Documented Historical Record",
    uncertaintyNote:
      "প্রাচীন ও মধ্যযুগীয় বন্দরগুলোর সঠিক সীমানা ও বাণিজ্যিক পরিমাণ সম্পর্কে সমসাময়িক পরিব্রাজকদের বিবরণ ও প্রত্নতাত্ত্বিক প্রমাণের ভিত্তিতে এই তথ্য উপস্থাপিত হয়েছে।",
    followUpSuggestions,
  };
}