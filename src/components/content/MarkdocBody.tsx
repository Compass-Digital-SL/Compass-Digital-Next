import "server-only";
import * as React from "react";
import Markdoc, { type Node } from "@markdoc/markdoc";

/**
 * Renders a Keystatic Markdoc body (an insight article or a case-study) to HTML
 * on the server. `reader.collections.<x>.read(slug).content()` returns the
 * Markdoc AST as `{ node }`; we transform and render it here. Rendering happens
 * entirely server-side, so no Markdoc runtime is shipped to the browser.
 *
 * These are the minimal publish-flow pages (COMDIGIT-161.4); the final article
 * styling and any custom Markdoc tags are the page work in COMDIGIT-154.4.
 */
export function MarkdocBody({
  content,
}: {
  content: { node: Node } | null;
}) {
  if (!content) return null;
  const renderable = Markdoc.transform(content.node);
  return <>{Markdoc.renderers.react(renderable, React)}</>;
}
