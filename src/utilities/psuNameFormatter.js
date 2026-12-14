/**
 * Formats a raw PSU name (e.g. "Shelf_PSU1_0") into a short display name (e.g. "PSU1 0").
 * @param {string} name Raw PSU name from the BMC.
 * @returns {string} Display name; the last two words when no PSU pattern matches.
 */
export function formatPsuName(name) {
  const value = String(name || '').trim();
  const match = value.match(/PSU\s*([0-9]+)[_\s-]*([0-9]+)/i);
  if (match) return `PSU${match[1]} ${match[2]}`;
  const parts = value.replace(/_/g, ' ').split(/\s+/).filter(Boolean);
  return parts.slice(-2).join(' ') || value;
}
