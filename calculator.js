// Simple ATAR estimate demo — educational only, not an official state method.
// The live, full state-by-state calculator is at https://atarcal.com
//
// Demo model: best 4 scaled subject scores (0-50 each) count in full,
// the 5th and 6th subjects add 10% each, giving an aggregate.
// The aggregate is then mapped to a rough estimated ATAR for illustration.

function aggregateFromScores(scores) {
  const sorted = scores
    .filter((s) => Number.isFinite(s) && s > 0)
    .map((s) => Math.min(50, Math.max(0, s)))
    .sort((a, b) => b - a);
  return sorted.reduce((total, s, i) => total + (i < 4 ? s : s * 0.1), 0);
}

function estimateATAR(aggregate) {
  const points = [
    [80, 45], [100, 60], [120, 72], [140, 82], [160, 90],
    [180, 96], [195, 98.5], [205, 99.5], [210, 99.95],
  ];
  if (aggregate <= points[0][0]) return Math.max(0, aggregate * 0.55);
  for (let i = 1; i < points.length; i++) {
    if (aggregate <= points[i][0]) {
      const [x0, y0] = points[i - 1];
      const [x1, y1] = points[i];
      return y0 + ((y1 - y0) * (aggregate - x0)) / (x1 - x0);
    }
  }
  return 99.95;
}

function estimateFromScores(scores) {
  const aggregate = aggregateFromScores(scores);
  return { aggregate, estimatedATAR: Number(estimateATAR(aggregate).toFixed(2)) };
}

// Example: six scaled scores
console.log(estimateFromScores([42, 40, 38, 36, 34, 32]));
// { aggregate: 162.6, estimatedATAR: 90.78 } (demo estimate only)

if (typeof module !== "undefined") {
  module.exports = { aggregateFromScores, estimateATAR, estimateFromScores };
}
