<!--
  SheetView: renders one sheet's Markdown in an isolated iframe (sandbox) so untrusted HTML can't
  reach the app shell (Task 5). Takes a `slug` prop, an optional `load` function prop (the
  download layer, Task 6), and an optional `query` string (Task 8: highlight matches in the body).
  Re-renders when the slug or query changes.
-->
<script lang="ts">
  import { renderMarkdown } from '../lib/markdown/render';
  import { highlightMarkdown } from '../lib/search/findInSheet';
  import { t } from '../lib/i18n';
  import { DEFAULT_SETTINGS, type OpenLinksModifier, type TriggerKey } from '../lib/settings/types';

  // `slug` (required), optional `load` (slug => body), optional `query` (Task 8), and optional
  // `onctrlfind` callback for forwarding the find shortcut from the focused iframe to the app shell.
  let {
    slug,
    load,
    query = '',
    findShortcut = DEFAULT_SETTINGS.find_shortcut,
    openLinks = DEFAULT_SETTINGS.open_links,
    onctrlfind,
    onopenlink,
  }: {
    slug: string;
    load?: (slug: string) => Promise<string | null>;
    query?: string;
    findShortcut?: TriggerKey;
    openLinks?: OpenLinksModifier;
    onctrlfind?: () => void;
    onopenlink?: (url: string) => void;
  } = $props();

  let iframe: HTMLIFrameElement | undefined;

  const sheetStyles = `
    <style>
      body {
        margin: 1rem;
      }

      table {
        width: 100%;
        table-layout: fixed;
        border-collapse: collapse;
        border: 0;
      }

      th,
      td {
        box-sizing: border-box;
        padding: 0.5rem;
        overflow-wrap: anywhere;
        border: 0;
        background: transparent;
        color: inherit;
        font: inherit;
        font-weight: inherit;
        text-align: left;
        vertical-align: top;
      }

      th + th,
      td + td {
        border-left: 1px solid color-mix(in srgb, currentColor 30%, transparent);
      }

      thead + tbody > tr:first-child > *,
      tr + tr > * {
        border-top: 1px solid color-mix(in srgb, currentColor 30%, transparent);
      }
    </style>
  `;

  // Rendered HTML (sanitized).
  let html: string = $state('');
  // Error / empty message.
  let message: string | undefined = $state();

  async function render(slug: string, query: string): Promise<void> {
    if (!slug) {
      message = t('sheet.noneSelected');
      html = '';
      return;
    }
    try {
      const body = load ? await load(slug) : undefined;
      if (!body) {
        message = t('sheet.notFound', { slug });
        html = '';
        return;
      }
      message = undefined;
      // Render Markdown to sanitized HTML, then wrap query matches with <mark>.
      const rawHtml = await renderMarkdown(body);
      html = highlightMarkdown(rawHtml, query);
    } catch (err) {
      message = t('sheet.failed', { slug });
      html = '';
      console.error(err);
    }
  }

  function canOpenLink(event: MouseEvent): boolean {
    if (openLinks === 'Click') return true;
    if (openLinks === 'Ctrl') return event.ctrlKey;
    if (openLinks === 'Alt') return event.altKey;
    return false;
  }

  function onIframeLoad() {
    const win = iframe?.contentWindow;
    const doc = iframe?.contentDocument;
    if (!win || !doc) return;
    win.onkeydown = (event: KeyboardEvent) => {
      if (
        event.ctrlKey !== findShortcut.ctrl ||
        event.altKey !== findShortcut.alt ||
        event.shiftKey !== findShortcut.shift ||
        event.metaKey ||
        event.key.toLowerCase() !== findShortcut.key.toLowerCase()
      )
        return;
      event.preventDefault();
      onctrlfind?.();
    };
    doc.onclick = (event: MouseEvent) => {
      const target = event.target as Element | null;
      const link = target?.closest('a[href]') as HTMLAnchorElement | null;
      if (!link) return;
      event.preventDefault();
      if (!canOpenLink(event)) return;
      onopenlink?.(link.href);
    };
  }

  let srcdoc = $derived(
    `<!doctype html><html><head>${sheetStyles}</head><body>${html || message || ''}</body></html>`
  );

  // Re-render whenever the slug or query changes.
  $effect(() => {
    void render(slug, query);
  });
</script>

<!-- Isolated render surface: sandbox blocks top-level scripts; the render happens in render.ts. -->
<iframe
  bind:this={iframe}
  class="sheet-view"
  title={slug}
  {srcdoc}
  sandbox="allow-same-origin"
  onload={onIframeLoad}
></iframe>

{#if message && !html}
  <p class="empty">{message}</p>
{/if}

<style>
  .sheet-view {
    width: 100%;
    height: 100%;
    display: block;
    border: 0;
    box-sizing: border-box;
  }
  .empty {
    padding: 1rem;
    opacity: 0.7;
  }
</style>
