// A check runner writes one canonical record after every required lane succeeds.
// Reject extra lines too: a second base, a skipped lane or an unknown result
// must never be interpreted as proof. Local records assume cooperating agents.
const oid = /^(?:[a-f0-9]{40}|[a-f0-9]{64})$/;
export function canReuse(marker, tree, base, required) {
  if (typeof tree !== 'string' || typeof base !== 'string' ||
      !oid.test(tree) || !oid.test(base) || tree.length !== base.length ||
      !Array.isArray(required) || !required.length ||
      new Set(required).size !== required.length ||
      !required.every(name => typeof name === 'string' && /^[a-z][a-z0-9-]*$/.test(name))) {
    return false;
  }
  return marker === [tree, 'base: ' + base, ...required.map(name => 'pass: ' + name), ''].join('\n');
}

export const RENEW_UNDER_MS = 10 * 60_000;

// A renewal buys time from now, not from the previous expiry. Save it for
// the final minutes, even when the next check is expected to run for longer.
export function renewalDue(remaining, threshold = RENEW_UNDER_MS) {
  return remaining > 0 && remaining < threshold;
}
