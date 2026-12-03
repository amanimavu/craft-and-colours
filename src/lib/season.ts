/**
 * December theme window.
 *
 * Kenya has no daylight saving, so Africa/Nairobi is a flat UTC+3. Shifting
 * the clock and reading UTC keeps build time and the browser in agreement
 * without `Intl` time-zone data, and gives the same answer on every device.
 *
 * `data-season="christmas"` is baked in at build time and re-checked before
 * first paint by BaseLayout, so the theme still turns on/off on the 1st if
 * the site isn't rebuilt.
 */
const NAIROBI_UTC_OFFSET_MS = 3 * 60 * 60 * 1000;

/** 1–31 December, Nairobi time. */
export function isChristmasSeason(now: Date = new Date()): boolean {
    return (
        new Date(now.getTime() + NAIROBI_UTC_OFFSET_MS).getUTCMonth() === 11
    );
}
