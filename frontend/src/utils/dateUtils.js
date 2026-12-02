export function formatHistoricalYear(year) {
  if (year < 0) {
    return `খ্রিস্টপূর্ব ${Math.abs(year)} অব্দ (${Math.abs(year)} BCE)`;
  }
  return `${year} খ্রিস্টাব্দ (${year} CE)`;
}