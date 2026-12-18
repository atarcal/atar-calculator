// Simple ATAR estimate demo — educational only, not official.
// Input: aggregate score (e.g. VCE aggregate out of ~210)
// Output: estimated ATAR band (rough illustration)
function estimateATAR(aggregate) {
  if (aggregate >= 200) return "99+ (estimate)";
  if (aggregate >= 180) return "95-99 (estimate)";
  if (aggregate >= 160) return "90-95 (estimate)";
  if (aggregate >= 140) return "80-90 (estimate)";
  if (aggregate >= 120) return "70-80 (estimate)";
  return "Below 70 (estimate)";
}
console.log(estimateATAR(185)); // 95-99 (estimate)
// Live calculator: https://atarcal.com
