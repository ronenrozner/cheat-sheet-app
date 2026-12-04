// Markdown render: marked + highlight.js + DOMPurify sanitize (Task 5).
//
// Upstream + user Markdown is untrusted input. We render to HTML, highlight code fences, then
// sanitize with DOMPurify so scripts / event handlers / javascript: URLs are neutralized before
// the HTML reaches the webview. The SheetView component renders the result in an isolated
// iframe (sandbox) — see src/components/SheetView.svelte.
//
// marked v18 dropped the `highlight` option, so we override the renderer's `code` method to
// highlight fenced blocks with highlight.js before the HTML is sanitized.

import { marked } from 'marked';
import hljs from 'highlight.js';
import DOMPurify from 'dompurify';

// Extend the default renderer so we only override `code`; every other token renders as usual.
const renderer = new marked.Renderer();
renderer.code = (token: { text: string; lang?: string }): string => {
  const language = token.lang?.split(' ')[0];
  const highlightedLanguage = language && hljs.getLanguage(language) ? language : undefined;
  let code = escapeHtml(token.text);

  if (highlightedLanguage) {
    try {
      code = hljs.highlight(token.text, { language: highlightedLanguage }).value;
    } catch {
      // Use the escaped source when syntax highlighting fails.
    }
  }

  const className = highlightedLanguage ? `hljs language-${highlightedLanguage}` : 'hljs';
  return `<pre><code class="${className}">${code}</code></pre>\n`;
};

function escapeHtml(text: string): string {
  return text.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    };
    return entities[character] ?? character;
  });
}

/**
 * Render Markdown to a sanitized HTML string.
 *
 * marked parses the Markdown; highlight.js highlights code fences (via a renderer override);
 * DOMPurify strips dangerous constructs. Returns a string safe for an isolated render surface.
 */
export async function renderMarkdown(markdown: string): Promise<string> {
  const rawHtml = await marked.parse(markdown, {
    gfm: true,
    breaks: true,
    renderer,
  });

  return sanitize(rawHtml);
}

/**
 * Sanitize rendered HTML, removing scripts / inline handlers / javascript: URLs.
 *
 * Fails closed when DOMPurify is unavailable or throws. Raw HTML must never be returned because
 * Markdown is untrusted input.
 */
export function sanitize(html: string): string {
  try {
    if (DOMPurify && typeof DOMPurify.sanitize === 'function') {
      return DOMPurify.sanitize(html, {
        USE_PROFILES: { html: true, svg: false, mathMl: false },
        ADD_ATTR: ['target', 'rel'],
        ADD_TAGS: ['code', 'pre', 'mark'],
      });
    }
  } catch {
    // DOMPurify unavailable or failed. Do not render untrusted HTML.
  }
  return '';
}
