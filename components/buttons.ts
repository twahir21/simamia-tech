const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-6 py-3 text-base max-[359px]:px-3 font-semibold transition-colors";

/** Small screens: buttons share a row when they fit, and fill the row when they do not. */
export const buttonRow =
  "flex flex-wrap gap-2.5 sm:gap-3 max-sm:*:grow max-sm:*:px-3 max-sm:*:text-[0.9375rem]";

export const buttonPrimary = `${base} bg-navy text-white hover:bg-navy-deep`;
export const buttonOutline = `${base} border border-navy/30 bg-white text-navy hover:border-navy`;
/** For coloured backgrounds. */
export const buttonLight = `${base} bg-white text-navy hover:bg-mist`;
export const buttonGhost = `${base} border border-white/50 text-white hover:border-white hover:bg-white/10`;
