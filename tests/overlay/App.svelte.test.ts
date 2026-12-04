// @vitest-environment jsdom
// App overlay component test (regression guard for the sheet-switch bug).
//
// Reproduces the bug where selecting a different sheet did not refresh the view below the list:
// the Sidebar emits a *string* slug, but App's `onSelect` destructured `{ slug }` from it, so
// `selection.slug` never changed. This test mounts App, clicks a second sheet, and asserts the
// SheetView iframe body updates to the new sheet.
//
// Also guards Task 11: on mount, no pin + a bundled default list resolves to the bundled default
// (git), not the first-in-list sheet (vim).

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { mount, unmount } from 'svelte';
import App from '../../src/App.svelte';

// Mock the Tauri IPC layer so the default loader and `loadSheets` don't hit the real backend.
const invoke = vi.fn();
vi.mock('@tauri-apps/api/core', () => ({ invoke: (...args: unknown[]) => invoke(...args) }));

// Mock the Tauri event layer so the live-sync effect (`listen('settings-changed', ...)`) doesn't
// hit the real backend. `listen` returns a no-op unlisten.
vi.mock('@tauri-apps/api/event', () => ({
  listen: async () => () => {},
  emit: async () => undefined,
}));

const startResizeDragging = vi.fn();
vi.mock('@tauri-apps/api/window', () => ({
  getCurrentWindow: () => ({ startResizeDragging }),
}));

// Fake loader keyed by slug. Swapped per test via the `load` prop.
let fakeLoad: (slug: string) => Promise<string | null>;

// Settings returned by `get_settings`. Swapped per test.
let fakeSettings: Record<string, unknown>;

beforeEach(() => {
  vi.mocked(invoke).mockReset();
  fakeLoad = async (slug: string) => {
    const bodies: Record<string, string> = {
      vim: '# Vim\n\nSome vim text.',
      git: '# Git\n\nSome git text.',
      tables:
        '# Tables\n\n| Command | Description |\n| --- | --- |\n| `git status` | Show the worktree status. |',
    };
    return bodies[slug] ?? null;
  };
  // Default list_sheets response.
  invoke.mockImplementation(async (cmd: string, args: unknown) => {
    switch (cmd) {
      case 'list_sheets':
        return [{ slug: 'vim' }, { slug: 'git' }, { slug: 'tables' }];
      case 'get_settings':
        return fakeSettings;
      case 'set_settings':
        return undefined;
      default:
        return undefined;
    }
  });
  // No pin: first run.
  fakeSettings = { pinned_slug: '' };
});

afterEach(() => {
  vi.restoreAllMocks();
});

// Flush pending microtasks (effects, awaited loaders) with a macrotask so the full
// async chain settles: loadSheets resolves -> selection.slug updates -> refreshBody runs
// -> load resolves -> body updates.
async function flush(): Promise<void> {
  await Promise.resolve();
  await Promise.resolve();
  await new Promise((resolve) => setTimeout(resolve, 0));
  await Promise.resolve();
  await Promise.resolve();
}

describe('App sheet switching', () => {
  let root: HTMLElement;
  let inst: ReturnType<typeof mount>;

  beforeEach(() => {
    root = document.createElement('div');
    document.body.appendChild(root);
  });

  afterEach(() => {
    unmount(inst);
    document.body.removeChild(root);
  });

  it('renders a bundled default on mount (Task 11: bundled default beats first-in-list)', async () => {
    inst = mount(App, {
      target: root,
      props: { load: fakeLoad },
    });

    await flush();

    // No pin. `git` is a bundled default and beats `vim` (first in the list) on open.
    const iframe = root.querySelector('iframe.sheet-view') as HTMLIFrameElement;
    expect(iframe.srcdoc).toContain('Git');
    expect(root.textContent).not.toContain('Ctrl-Shift-Q');
  });

  it('refreshes the view when a different sheet is selected', async () => {
    inst = mount(App, {
      target: root,
      props: { load: fakeLoad },
    });

    await flush();

    // Click the second sidebar item (Git).
    const gitBtn = root.querySelectorAll('button.sheet-item')[1];
    expect(gitBtn).toBeTruthy();
    (gitBtn as HTMLElement).click();

    await flush();

    const iframe = root.querySelector('iframe.sheet-view') as HTMLIFrameElement;
    expect(iframe.srcdoc).toContain('Git');
    expect(iframe.srcdoc).not.toContain('Vim');
  });

  it('sizes table columns from their content and uses inner borders only', async () => {
    inst = mount(App, {
      target: root,
      props: { load: fakeLoad },
    });

    await flush();

    const tablesBtn = root.querySelectorAll('button.sheet-item')[2];
    (tablesBtn as HTMLElement).click();
    await flush();

    const iframe = root.querySelector('iframe.sheet-view') as HTMLIFrameElement;
    expect(iframe.srcdoc).toContain('<table>');
    expect(iframe.srcdoc).toContain('table-layout: auto');
    expect(iframe.srcdoc).toContain('th + th,\n      td + td');
    expect(iframe.srcdoc).toContain('border: 0');
  });

  it('updates search query and match count when the user types', async () => {
    inst = mount(App, {
      target: root,
      props: { load: fakeLoad },
    });

    await flush();

    const input = root.querySelector('input.search-input') as HTMLInputElement;
    expect(input).toBeTruthy();

    input.value = 'git';
    input.dispatchEvent(new Event('input', { bubbles: true }));
    await flush();

    expect(root.querySelector('.search-count')?.textContent).toBe('2 matches');
    const iframe = root.querySelector('iframe.sheet-view') as HTMLIFrameElement;
    expect(iframe.srcdoc).toContain('<mark>Git</mark>');
  });

  it('marks the header title area as the Tauri drag region', async () => {
    inst = mount(App, {
      target: root,
      props: { load: fakeLoad },
    });

    await flush();

    const dragRegion = root.querySelector('.drag-region') as HTMLElement;
    expect(dragRegion).toBeTruthy();
    expect(dragRegion.hasAttribute('data-tauri-drag-region')).toBe(true);

    const title = root.querySelector('h1') as HTMLElement;
    expect(title.hasAttribute('data-tauri-drag-region')).toBe(true);

    const gear = root.querySelector('button.gear') as HTMLButtonElement;
    expect(gear).toBeTruthy();
    expect(gear.hasAttribute('data-tauri-drag-region')).toBe(false);
  });

  it('hides the main window when the close button is clicked', async () => {
    inst = mount(App, {
      target: root,
      props: { load: fakeLoad },
    });

    await flush();

    const close = root.querySelector<HTMLButtonElement>('button.close-window');
    expect(close).toBeTruthy();
    close!.click();
    await flush();

    expect(invoke).toHaveBeenCalledWith('hide_main_window', {});
  });

  it('focuses search from Ctrl+F pressed inside the sheet iframe', async () => {
    inst = mount(App, {
      target: root,
      props: { load: fakeLoad },
    });

    await flush();

    const input = root.querySelector<HTMLInputElement>('input.search-input');
    const iframe = root.querySelector<HTMLIFrameElement>('iframe.sheet-view');
    expect(input).toBeTruthy();
    expect(iframe?.contentWindow).toBeTruthy();

    iframe!.dispatchEvent(new Event('load'));
    iframe!.contentWindow!.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'f', ctrlKey: true, bubbles: true })
    );
    await flush();

    expect(document.activeElement).toBe(input);
  });

  it('starts southeast resize dragging from the custom grip', async () => {
    inst = mount(App, {
      target: root,
      props: { load: fakeLoad },
    });

    await flush();

    const grip = root.querySelector<HTMLButtonElement>('button.resize-grip');
    expect(grip).toBeTruthy();
    grip!.dispatchEvent(new PointerEvent('pointerdown', { button: 0, bubbles: true }));
    await flush();

    expect(startResizeDragging).toHaveBeenCalledWith('SouthEast');
  });

  it('pins the current sheet on click (Task 11)', async () => {
    fakeSettings = { pinned_slug: '' };
    inst = mount(App, {
      target: root,
      props: { load: fakeLoad },
    });

    await flush();

    // No pin: mount resolves to the bundled default `git`.
    const pinBtn = root.querySelector('.left-rail button.pin') as HTMLButtonElement;
    expect(pinBtn).toBeTruthy();
    expect(root.querySelector('header button.pin')).toBeNull();
    expect(pinBtn.textContent).toBe('Pin this sheet');

    pinBtn.click();
    await flush();

    // set_settings was called with the pinned slug, and the button flips to "Unpin".
    const setSettings = invoke.mock.calls.find((c) => c[0] === 'set_settings');
    expect(setSettings).toBeTruthy();
    expect((setSettings![1] as { settings: { pinned_slug: string } }).settings.pinned_slug).toBe(
      'git'
    );
    expect(pinBtn.textContent).toBe('Unpin this sheet');
    expect(pinBtn.getAttribute('aria-pressed')).toBe('true');
  });
});
