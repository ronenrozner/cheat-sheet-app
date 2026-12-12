## CheatSheet

**This is an AI-Assisted project**

![Cheat Sheet's main window](images/screenshot-main.png)

**CheatSheet** is a desktop cheat-sheet HUD. Press one global hotkey and get a fast overlay with your pinned cheat sheet, a sheet list, search, themes, and settings.

It is built with Tauri v2, Rust, SvelteKit, and Svelte 5. The app is Linux-first, but full-featured on Windows and Mac as well.

### Features

- Global hotkey overlay.
- Pinned sheet on open.
- Sidebar sheet switching.
- Search in the current sheet.
- Markdown rendering with code highlighting.
- Settings window.
- Theme selector with bundled JSON themes.
- Custom sheet directory support.
- Tray icon and Always-On-Top support.
- Local files only by default.
- Open default editor for on-the-spot editing of cheat sheets.

### Project layout

```text
src/                 SvelteKit frontend and app UI
src/components/      Svelte components
src/lib/             Frontend helpers, settings bridge, search, themes, i18n
src-tauri/           Rust backend and Tauri config
static/themes/       Bundled theme JSON files
source-sheets/       Source Markdown cheat sheets
tests/               Vitest tests
docs/                Specs and project documentation
tasks/               Plan and task tracking
```

### Configuration / User Data

#### Default config file

Linux/MacOS

```text
~/.config/cheatsheet/config.json
```

Windows

```text
%USERPROFILE%/.config/cheatsheet/config.json
```

#### Default sheet directory

Linux/MacOS

```text
~/cheatsheets
```

Windows

```text
%USERPROFILE%/cheatsheets
```

The app keeps an existing `dataDir` value. It does not move your sheets automatically.

### Themes

Bundled theme source files live in:

```text
static/themes/
```

Built theme assets for packaged/static output live in:

```text
dist/themes/
```

See [`THEMES.md`](THEMES.md) for the theme JSON format and customization notes.

### Cheat Sheets

Cheat Sheets are Markdown files. The app renders the selected sheet inside the overlay and supports search in the current sheet.

The repository includes source sheet material in `source-sheets/`.

Creating or editing sheets is done manually, using your favorite text editor. The system default editor can also be launched from the HUD for on-the-spot cheat sheet edits. See [`EDITING-CS.md`](EDITING-CS.md) for sheet syntax.

### Project Status

**This project is in active development**. The About dialog shows a date-based version in `yyyy.m.d` format, for example `2026.9.29`. Release bundle metadata uses the Windows-safe `yy.m.d` format, for example `26.9.29`.

Useful project documents:

- [`docs/spec/cheat-sheet-overlay.md`](docs/spec/cheat-sheet-overlay.md) — product and technical spec.
- [`tasks/plan.md`](tasks/plan.md) — implementation plan.
- [`tasks/todo.md`](tasks/todo.md) — task list.
- [`THEMES.md`](THEMES.md) — theme format and custom theme notes.
- [`EDITING-CS.md`](EDITING-CS.md) — Sheet format and syntax.

### Requirements

#### Common requirements

- Node.js and npm.
- Rust `1.85` or newer.
- Tauri platform requirements for your operating system.

Install JavaScript dependencies:

```sh
npm install
```

#### Linux requirements

On Debian or Ubuntu, install the WebKit and GTK packages that Tauri needs:

```sh
sudo apt install \
  libwebkit2gtk-4.1-dev \
  libgtk-3-dev \
  libjavascriptcoregtk-4.1-dev
```

Other Linux distributions need the equivalent WebKitGTK and GTK development packages.

#### Windows requirements

Windows needs:

1. WebView2 runtime. It is included with Windows 11. Windows 10 can need the Evergreen runtime.
2. Microsoft C++ Build Tools, or Visual Studio 2022 with **Desktop development with C++**.
3. Rust with the `x86_64-pc-windows-msvc` target.
4. Node.js and npm.

The default hotkey uses the Tauri global shortcut plugin. On Windows it maps to the Win32 hotkey API.

### Development

Run the frontend only:

```sh
npm run dev
```

Run the full desktop app:

```sh
npm run tauri dev
```

The Tauri dev command starts Vite and opens the app window.

### Build

Build the frontend only:

```sh
npm run build
```

When preparing a date-versioned release, update version metadata manually:

```sh
npm run version:date
```

This command writes a Windows-safe bundle version in `yy.m.d` format, for example `26.9.29`, and keeps the About dialog display version in `yyyy.m.d` format, for example `2026.9.29`. It is not part of the build command.

Build the release desktop app and installer bundles:

```sh
npm run tauri build
```

Release artifacts are written under:

```text
src-tauri/target/release/bundle/
```

The exact files depend on the operating system. For example, Linux can produce AppImage, deb, and rpm bundles.

### Updater releases

The About tab uses the Tauri v2 updater. The app reads a static manifest from:

```text
https://raw.githubusercontent.com/ronenrozner/cheat-sheet-app/main/latest.json
```

The checked-in [`latest.json`](latest.json) is the manifest template for the current release. Each entry needs the release artifact URL and the **contents** of the generated `.sig` file. Do not put a `.sig` URL in the `signature` field.

Generate updater keys once:

```sh
npm run tauri signer generate -- -w ~/.tauri/cheatsheet.key
```

Put the printed public key in `src-tauri/tauri.conf.json` under `plugins.updater.pubkey`. Keep the private key secret. If you lose it, installed apps cannot verify future updates signed with a new key.

Sign a Linux AppImage:

```sh
npm run tauri signer sign -- \
  -f ~/.tauri/cheatsheet.key \
  src-tauri/target/release/bundle/appimage/CheatSheet_26.9.29_amd64.AppImage \
  > CheatSheet_26.9.29_amd64.AppImage.sig
```

On macOS, sign the `.app.tar.gz` updater artifact. On Windows PowerShell, use the same command shape with backticks and a Windows path:

```powershell
npm run tauri signer sign -- `
  -f "$env:USERPROFILE\.tauri\cheatsheet.key" `
  "path\to\CheatSheet_26.9.29_x64-setup.exe" `
  > "CheatSheet_26.9.29_x64-setup.exe.sig"
```

For each release:

1. Build the app with `npm run tauri build`.
2. Upload the release artifact to GitHub Releases.
3. Sign the artifact with `npm run tauri signer sign`.
4. Paste the `.sig` file contents into `latest.json`.
5. Update `version`, `notes`, `pub_date`, and artifact URLs in `latest.json`.
6. Commit and push `latest.json` to `main`.

You can also let Tauri create signatures during build by setting `TAURI_SIGNING_PRIVATE_KEY_PATH` before `npm run tauri build`.

If you prefer the Rust Tauri CLI, install it first:

```sh
cargo install tauri-cli
```

Then run:

```sh
cargo tauri dev
cargo tauri build
```

The npm Tauri CLI and the Rust Tauri CLI run the same Tauri app.

### Quality checks

Run tests:

```sh
npm test
```

Run Svelte and TypeScript checks:

```sh
npm run check
```

Run lint and format checks:

```sh
npm run lint
```

Format the repository:

```sh
npm run format
```

### License

The app source code is licensed under Apache-2.0. See [`LICENSE`](LICENSE).

[Parchment icons](https://www.flaticon.com/free-icons/parchment 'Parchment icons') created by Assia Benkerroum - Flaticon.

Some bundled or source sheet material can have separate upstream license notices. See [`NOTICE`](NOTICE).

### Thanks

Christopher Murphy (**Splode**), developer of the beautiful [Pomotroid](https://github.com/Splode/pomotroid) app, the inspiration for CheatSheet.
