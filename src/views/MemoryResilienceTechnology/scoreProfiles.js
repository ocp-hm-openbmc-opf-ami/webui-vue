// Single source for both the score guide and DIMM classification.
export const SCORE_PROFILES = {
  intel: [
    { min: 100, max: 100, status: 'healthy' },
    { min: 90, max: 99, status: 'healthyWithCe' },
    { min: 75, max: 89, status: 'degraded' },
    { min: 1, max: 74, status: 'unhealthy' },
    { min: 0, max: 0, status: 'critical' },
  ],
  hynix: [
    { min: 200, max: 200, status: 'healthy' },
    { min: 201, max: 201, status: 'lowSeverity' },
    { min: 202, max: 202, status: 'mediumSeverity' },
    { min: 203, max: 203, status: 'highSeverity' },
    { min: 204, max: 204, status: 'critical' },
  ],
};

export const isHynixManufacturer = (manufacturer) =>
  String(manufacturer || '')
    .toLowerCase()
    .includes('hynix');

export const toScore = (value) => {
  const score =
    typeof value === 'number' ||
    (typeof value === 'string' && value.trim() !== '')
      ? Number(value)
      : NaN;
  return Number.isInteger(score) ? score : null;
};

const findRange = (profile, score) =>
  SCORE_PROFILES[profile].find(({ min, max }) => score >= min && score <= max);

const fitsProfile = (profile, rows) =>
  rows.some(({ dimmScore }) => {
    const score = toScore(dimmScore);
    return score !== null && Boolean(findRange(profile, score));
  });

// The BMC runs one library, so the reported scores decide the profile;
// manufacturer is only the fallback when scores are missing or ambiguous.
export const getScoreProfile = (rows) => {
  if (!rows.length) return null;
  const fitsIntel = fitsProfile('intel', rows);
  const fitsHynix = fitsProfile('hynix', rows);
  if (fitsHynix !== fitsIntel) return fitsHynix ? 'hynix' : 'intel';
  return rows.every(({ manufacturer }) => isHynixManufacturer(manufacturer))
    ? 'hynix'
    : 'intel';
};

export const classifyScore = (value, profile) => {
  const score = toScore(value);
  const range = score === null ? null : findRange(profile, score);
  return range
    ? { score, status: range.status }
    : { score: null, status: 'unavailable' };
};

export const formatRange = ({ min, max }) =>
  min === max ? String(min) : `${min}-${max}`;
