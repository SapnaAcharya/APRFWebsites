import { Fragment, type ReactNode } from "react";

/*
 * Turns stored text markers into React nodes:
 *   *text*  → wrapped by `wrap` (e.g. <em> or a green <span>)
 *   \n      → separate lines (see splitLines)
 * Works in both Server and Client Components.
 */

/** Renders one line, wrapping each *starred* part with `wrap`. */
export function renderAccent(
  text: string,
  wrap: (accented: string, key: number) => ReactNode,
): ReactNode[] {
  return text
    .split(/(\*[^*]+\*)/)
    .filter(Boolean)
    .map((part, i) =>
      part.length > 2 && part.startsWith("*") && part.endsWith("*") ? (
        wrap(part.slice(1, -1), i)
      ) : (
        <Fragment key={i}>{part}</Fragment>
      ),
    );
}

/** Splits stored text into lines at "\n". */
export function splitLines(text: string): string[] {
  return text.split("\n");
}

/** Splits stored text into paragraphs at blank lines. */
export function splitParagraphs(text: string): string[] {
  return text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
}

/** Renders *starred* words in <em> (the usual heading accent). */
export function withEm(text: string): ReactNode[] {
  return renderAccent(text, (s, k) => <em key={k}>{s}</em>);
}

/** Renders *starred* words in a green <span> (the section-heading accent). */
export function withGreen(text: string): ReactNode[] {
  return renderAccent(text, (s, k) => (
    <span key={k} className="green-text">
      {s}
    </span>
  ));
}

/** Renders *starred* words in a plain <span> (hero headings style their own span). */
export function withSpan(text: string): ReactNode[] {
  return renderRich(text, (s, k) => <span key={k}>{s}</span>);
}

/**
 * Wraps the first occurrence of `phrase` in `text` (any letter case), e.g.
 * to colour the key words of an official statement without storing
 * markers in it. If the phrase is not there, the text is returned as is.
 */
export function highlightPhrase(
  text: string,
  phrase: string,
  wrap: (part: string) => ReactNode,
): ReactNode[] {
  const at = text.toLowerCase().indexOf(phrase.toLowerCase());
  if (at < 0) return [text];
  return [
    text.slice(0, at),
    <Fragment key="hl">{wrap(text.slice(at, at + phrase.length))}</Fragment>,
    text.slice(at + phrase.length),
  ];
}

/**
 * A heading with line breaks and accents: each "\n" becomes a <br />, each
 * *starred* part is wrapped with `wrap` (e.g. a green <span>).
 */
export function renderRich(text: string, wrap: (accented: string, key: number) => ReactNode): ReactNode[] {
  return splitLines(text).flatMap((line, i) => [
    ...(i > 0 ? [<br key={`br${i}`} />] : []),
    <Fragment key={`l${i}`}>{renderAccent(line, wrap)}</Fragment>,
  ]);
}
