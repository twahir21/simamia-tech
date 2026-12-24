import type { Excerpt } from "@/const/story";

const TOKEN =
  /(`[^`]*`|'[^']*')|\b(const|async|await|if|return|for|of|SELECT|SUM|CASE|WHEN|THEN|ELSE|END|AS|FROM|DATE|COALESCE|CREATE|INDEX|ON)\b|\b(\d+)\b/g;

export type TokenKind = "plain" | "string" | "keyword" | "number";

/** Splits a line into strings, keywords and numbers. Enough for the few excerpts we show. */
export function tokenize(line: string) {
  const tokens: { text: string; kind: TokenKind }[] = [];
  let last = 0;
  for (const match of line.matchAll(TOKEN)) {
    if (match.index > last) tokens.push({ text: line.slice(last, match.index), kind: "plain" });
    tokens.push({ text: match[0], kind: match[1] ? "string" : match[2] ? "keyword" : "number" });
    last = match.index + match[0].length;
  }
  if (last < line.length) tokens.push({ text: line.slice(last), kind: "plain" });
  return tokens;
}

export const TOKEN_CLASS: Record<TokenKind, string | undefined> = {
  plain: undefined,
  string: "text-code-string",
  keyword: "text-code-keyword",
  number: "text-code-number",
};

function colour(line: string) {
  return tokenize(line).map(({ text, kind }, i) => (
    <span key={i} className={TOKEN_CLASS[kind]}>
      {text}
    </span>
  ));
}

interface Props {
  excerpt: Excerpt;
  /** Shown under the code, inside the panel. */
  children?: React.ReactNode;
}

/** Small screens: the text shrinks so that a line of 44 characters fits without scrolling. */
export function CodePanel({ excerpt, children }: Props) {
  return (
    <figure className="max-lg:-mx-3">
      <div className="overflow-hidden rounded-xl bg-code text-white shadow-[0_24px_48px_-16px_rgba(2,16,32,0.55)]">
        <p className="border-b border-white/15 px-3 py-2.5 font-mono text-xs text-white/80 sm:px-4">{excerpt.file}</p>
        <pre className="overflow-x-auto py-3 font-mono text-[min(0.75rem,(100vw-3.25rem)/26.6)] leading-[1.7] sm:text-[0.8125rem]">
          <code className="block w-max min-w-full">
            {excerpt.lines.map((line, i) => (
              <span
                key={i}
                className={`block px-3 sm:px-4 ${excerpt.highlight.includes(i) ? "bg-sky/30" : ""}`}
              >
                {colour(line)}
                {"\n"}
              </span>
            ))}
          </code>
        </pre>
        {children}
      </div>
      <figcaption className="mt-3 text-sm leading-relaxed text-[var(--story-soft)] max-lg:px-3">{excerpt.caption}</figcaption>
    </figure>
  );
}
