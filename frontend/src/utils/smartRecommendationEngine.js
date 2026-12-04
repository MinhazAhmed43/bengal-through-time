// Phase 5 — Stage 5: Smart Historical Recommendation Engine
// প্রকৃত ঐতিহাসিক সম্পর্ক ও বর্তমান অনুসন্ধান প্রেক্ষাপটের ভিত্তিতে ব্যাখ্যাযোগ্য সুপারিশ

import { HISTORICAL_CITIES } from "../data/historicalCities";
import { HISTORICAL_EVENTS } from "../data/historicalEvents";
import { HISTORICAL_STORIES } from "../data/historicalStories";

export function getSmartRecommendations({
  selectedPlace,
  selectedJanapada,
  activeYear,
}) {
  const anchorTitle = (
    selectedJanapada?.name ||
    selectedPlace?.name ||
    ""
  ).toLowerCase();

  // ১. নিকটবর্তী বা সমসাময়িক ঐতিহাসিক নগর/বন্দর
  const recommendedCities = HISTORICAL_CITIES.map((city) => {
    let score = 0;
    let reason = "সমসাময়িক বাণিজ্যিক ও প্রশাসনিক কেন্দ্র";

    if (
      anchorTitle &&
      (city.name.toLowerCase().includes(anchorTitle) ||
        anchorTitle.includes(city.name.split(" ")[0].toLowerCase()))
    ) {
      score += 10;
      reason = "সরাসরি সম্পর্কিত ঐতিহাসিক নগর ও বন্দর";
    }
    if (
      typeof activeYear === "number" &&
      Math.abs((city.peakYear || 0) - activeYear) <= 250
    ) {
      score += 5;
      reason = `${activeYear < 0 ? `${Math.abs(activeYear)} BCE` : `${activeYear} CE`} সময়কালের সক্রিয় কেন্দ্র`;
    }
    return { city, score, reason };
  })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 2);

  // ২. সমসাময়িক ঐতিহাসিক ঘটনা
  const recommendedEvents = HISTORICAL_EVENTS.map((evt) => {
    const diff = Math.abs((evt.startYear || 0) - (activeYear || 0));
    const score = diff <= 200 ? 10 - diff / 25 : 0;
    return {
      event: evt,
      score,
      reason: `সময়কাল: ${evt.date} (${evt.locationName})`,
    };
  })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 2);

  // ৩. সম্পর্কিত ইতিহাস যাত্রা (Stories)
  const recommendedStories = HISTORICAL_STORIES.slice(0, 2).map((story) => ({
    story,
    reason: `ধারাবাহিক ইতিহাস যাত্রা (${story.period})`,
  }));

  return {
    recommendedCities,
    recommendedEvents,
    recommendedStories,
  };
}