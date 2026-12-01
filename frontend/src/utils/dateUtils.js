// ঐতিহাসিক ক্যালেন্ডারে Year 0 নেই (-1 BCE এর পর সরাসরি 1 CE আসে)
export function formatHistoricalYear(year) {
  if (year === null || year === undefined || isNaN(year)) return "";
  const num = Number(year);
  if (num < 0) {
    return `${Math.abs(num)} খ্রিস্টপূর্ব (BCE)`;
  }
  return `${num} খ্রিস্টাব্দ (CE)`;
}

export function formatYearRange(startYear, endYear) {
  if (!startYear && !endYear) return "";
  if (startYear && !endYear) return formatHistoricalYear(startYear);
  return `${formatHistoricalYear(startYear)} – ${formatHistoricalYear(endYear)}`;
}