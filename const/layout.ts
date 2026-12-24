/**
 * Horizontal centre of the first "I" in SIMAMIA, in percent of the page width.
 * The hero's line ends here so that it meets the letter in the zoom section.
 * Re-measure if the word, its font or its size changes.
 */
export const ZOOM_LETTER_X = 27.5;

/**
 * How far into the zoom section, in screen heights, the hero's fallen code
 * letters have faded out completely. The name only appears after this.
 */
export const LETTERS_GONE = 0.4;

/**
 * When the pinned scroll scenes (falling code, zoom into the name) run. Below
 * the lg breakpoint the page scrolls normally.
 */
export const PINNED_SCROLL = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";
