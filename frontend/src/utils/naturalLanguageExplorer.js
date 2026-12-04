// Phase 5 — Stage 7: Natural Language Historical Exploration Engine
// বাংলা ও ইংরেজি প্রাকৃতিক ভাষার নির্দেশ থেকে নিরাপদ অ্যাপ্লিকেশন অ্যাকশন শনাক্তকরণ

import { HISTORICAL_CITIES } from "../data/historicalCities";
import { HISTORICAL_EVENTS } from "../data/historicalEvents";
import { HISTORICAL_STORIES } from "../data/historicalStories";
import { historicalTradeRoutes } from "../data/mapLayersData";

const YEAR_REGEX = /\b(1[0-9]{3}|20[0-2][0-9]|[1-9][0-9]{2})\b/;

export function parseNaturalLanguageCommand(rawCommand) {
  const cmd = (rawCommand || "").trim();
  const lower = cmd.toLowerCase();

  if (!cmd) {
    return {
      status: "clarify",
      message: "অনুগ্রহ করে একটি নির্দেশ লিখুন—যেমন: '১৬৫০ সালের ঢাকা দেখাও' বা 'মুঘল আমলের বন্দরগুলো দেখাও'।",
    };
  }

  // ১. সাল শনাক্তকরণ (BCE বা CE)
  let detectedYear = null;
  const yearMatch = lower.match(YEAR_REGEX);
  if (yearMatch) {
    detectedYear = parseInt(yearMatch[1], 10);
    if (lower.includes("bce") || lower.includes("খ্রিস্টপূর্ব")) {
      detectedYear = -detectedYear;
    }
  } else if (lower.includes("মুঘল") || lower.includes("mughal")) {
    detectedYear = 1651;
  } else if (lower.includes("সুলতানি") || lower.includes("sultanate")) {
    detectedYear = 1450;
  } else if (lower.includes("প্রাচীন") || lower.includes("ancient") || lower.includes("মৌর্য")) {
    detectedYear = -220;
  } else if (lower.includes("ব্রিটিশ") || lower.includes("colonial") || lower.includes("পলাশী")) {
    detectedYear = 1772;
  }

  // ২. তুলনা ইনটেন্ট (Compare Periods)
  if (
    lower.includes("তুলনা") ||
    lower.includes("compare") ||
    lower.includes("পার্থক্য") ||
    lower.includes("vs")
  ) {
    return {
      status: "action",
      actionType: "OPEN_COMPARISON",
      year: detectedYear,
      feedback: "ঐতিহাসিক যুগ তুলনা ইঞ্জিন খোলা হচ্ছে...",
    };
  }

  // ৩. সম্পর্ক নেটওয়ার্ক গ্রাফ ইনটেন্ট (Knowledge Graph)
  if (
    lower.includes("গ্রাফ") ||
    lower.includes("নেটওয়ার্ক") ||
    lower.includes("সম্পর্ক") ||
    lower.includes("graph") ||
    lower.includes("network")
  ) {
    return {
      status: "action",
      actionType: "OPEN_GRAPH",
      feedback: "ঐতিহাসিক সম্পর্ক নেটওয়ার্ক (Knowledge Graph) খোলা হচ্ছে...",
    };
  }

  // ৪. অ্যানালিটিক্স ইনটেন্ট (Analytics)
  if (
    lower.includes("বিশ্লেষণ") ||
    lower.includes("অ্যানালিটিক্স") ||
    lower.includes("পরিসংখ্যান") ||
    lower.includes("analytics") ||
    lower.includes("chart")
  ) {
    return {
      status: "action",
      actionType: "OPEN_ANALYTICS",
      feedback: "ঐতিহাসিক ডেটা ইন্টেলিজেন্স ও অ্যানালিটিক্স ড্যাশবোর্ড খোলা হচ্ছে...",
    };
  }

  // ৫. গল্প বা ইতিহাস যাত্রা ইনটেন্ট (Story)
  if (lower.includes("গল্প") || lower.includes("যাত্রা") || lower.includes("story")) {
    const matchedStory = HISTORICAL_STORIES.find(
      (s) =>
        lower.includes(s.title.split(" ")[0].toLowerCase()) ||
        s.title.toLowerCase().includes(lower)
    );
    return {
      status: "action",
      actionType: "OPEN_STORY",
      story: matchedStory || null,
      feedback: matchedStory
        ? `'${matchedStory.title}' ইতিহাস যাত্রা খোলা হচ্ছে...`
        : "ইতিহাস যাত্রা (Story Journey) খোলা হচ্ছে...",
    };
  }

  // ৬. বাণিজ্য রুট ইনটেন্ট (Trade Routes)
  if (
    lower.includes("রুট") ||
    lower.includes("বাণিজ্য") ||
    lower.includes("route") ||
    lower.includes("trade") ||
    lower.includes("মসলিন") ||
    lower.includes("muslin")
  ) {
    const matchedRoute = historicalTradeRoutes.find(
      (r) =>
        lower.includes(r.origin.split(" ")[0].toLowerCase()) ||
        lower.includes(r.destination.split(" ")[0].toLowerCase()) ||
        (r.commodities || []).some((c) => lower.includes(c.toLowerCase()))
    );
    if (matchedRoute) {
      return {
        status: "action",
        actionType: "FOCUS_ROUTE",
        route: matchedRoute,
        year: detectedYear || 1650,
        feedback: `মানচিত্রে '${matchedRoute.name}' বাণিজ্য রুট দেখানো হচ্ছে।`,
      };
    }
  }

  // ৭. নির্দিষ্ট শহর বা বন্দর শনাক্তকরণ (City / Port Navigation)
  const matchedCity = HISTORICAL_CITIES.find(
    (c) =>
      lower.includes(c.name.split(" ")[0].toLowerCase()) ||
      lower.includes(c.modernName.split(",")[0].toLowerCase()) ||
      c.alternativeNames.some((alt) => lower.includes(alt.toLowerCase()))
  );

  if (matchedCity) {
    return {
      status: "action",
      actionType: "FOCUS_CITY",
      city: matchedCity,
      year: detectedYear || matchedCity.peakYear,
      feedback: `মানচিত্রে ${matchedCity.name} (${detectedYear || matchedCity.peakYear}) দেখানো হচ্ছে।`,
    };
  }

  // ৮. নির্দিষ্ট ঐতিহাসিক ঘটনা শনাক্তকরণ (Event Navigation)
  const matchedEvent = HISTORICAL_EVENTS.find(
    (e) =>
      lower.includes(e.title.split(" ")[0].toLowerCase()) ||
      lower.includes(e.locationName.split(" ")[0].toLowerCase())
  );

  if (matchedEvent) {
    return {
      status: "action",
      actionType: "FOCUS_EVENT",
      event: matchedEvent,
      year: detectedYear || matchedEvent.startYear,
      feedback: `মানচিত্রে '${matchedEvent.title}' (${matchedEvent.date}) দেখানো হচ্ছে।`,
    };
  }

  // ৯. শুধু সাল বা যুগ উল্লেখ থাকলে টাইমলাইনে যাওয়া
  if (detectedYear !== null) {
    return {
      status: "action",
      actionType: "JUMP_YEAR",
      year: detectedYear,
      feedback: `টাইমলাইন ${detectedYear < 0 ? `${Math.abs(detectedYear)} BCE` : `${detectedYear} CE`} সালে নিয়ে যাওয়া হয়েছে।`,
    };
  }

  // ১০. অস্পষ্ট কমান্ডের জন্য সংক্ষিপ্ত স্পষ্টীকরণ (Clarification)
  return {
    status: "clarify",
    message:
      "আপনার নির্দেশটি পুরোপুরি স্পষ্ট নয়। আপনি কি কোনো নির্দিষ্ট শহর (যেমন: ঢাকা, সাতগাঁও, হুগলি, তাম্রলিপ্ত), সাল (যেমন: ১৬৫০ বা ১৭৫৭), নাকি যুগ তুলনা দেখতে চান?",
  };
}