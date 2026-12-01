---
name: tauridoc-window-ui
description: Tauri v2 windows and native UI chrome - window customization (decorations false, custom titlebar, data-tauri-drag-region, startDragging, macOS transparent titlebar, TitleBarStyle, backgroundColor, transparent, windowEffects), splashscreen, multiwindow (WebviewWindow, WebviewWindowBuilder, window labels, tauri://created), mobile multi-window (Android Activity Embedding, iOS UIScene, SceneRequested), system tray (tray-icon feature, TrayIconBuilder, TrayIcon.new, tray events), native menus (Menu, Submenu, MenuBuilder, CheckMenuItem, IconMenuItem, PredefinedMenuItem, setAsAppMenu, setAsWindowMenu, popup context menu, on_menu_event) and the @tauri-apps/api window, webview, webviewWindow, menu and tray JS references. Use whenever someone builds frameless or draggable Tauri windows, onCloseRequested, window size or monitor APIs, child webviews (unstable feature), tray icons, app or context menus, or hits "window.minimize not allowed" style core:window / core:webview permission errors.
---

# Tauri v2 windows, webviews, tray and menus

Tauri apps render their UI in one or more native windows, each hosting a system webview. Windows can be declared in `tauri.conf.json`, built in Rust (`WebviewWindowBuilder`) or created from JavaScript (`new WebviewWindow(label, options)`), and are identified by a unique **label**. Around them sits native UI chrome: a system tray icon (`TrayIconBuilder` / `TrayIcon.new`) and native menus (app menu, window menu bar, tray menu, context menus). The frontend APIs live in `@tauri-apps/api/window`, `/webview`, `/webviewWindow`, `/menu` and `/tray`; most window-mutating calls need an explicit `core:window:*` or `core:webview:*` permission in a capability.

## Related skills

- `tauridoc-security` - capabilities, permissions, `core:*` permission tables, per-window capabilities.
- `tauridoc-config` - full `app.windows` / `WindowConfig` options in `tauri.conf.json`.
- `tauridoc-ipc` - commands, events, `emit`/`listen` between windows, managed state (used by the splashscreen pattern).
- `tauridoc-js-api` - `@tauri-apps/api` core, event, app (`defaultWindowIcon`), image, dpi (`LogicalPosition`, `LogicalSize`).
- `tauridoc-plugins-desktop` - window-state, positioner, single-instance plugins.
- `tauridoc-plugins-system` - dialog plugin (e.g. `confirm` in a close-requested handler).
- `tauridoc-setup` / `tauridoc-frontend` - project scaffolding and frontend routing for extra window pages.

## Core workflow

### 1. Grant window permissions first

`core:window:default` only enables getters (sizes, positions, monitors, title, theme, `is*` queries). Every method that changes a window (`close`, `minimize`, `setTitle`, `startDragging`, creating a window...) needs its own permission, documented in each member's "Remarks" in the JS reference. Same for webviews: `core:webview:default` is getters only; `new WebviewWindow(...)` needs `core:webview:allow-create-webview-window`. Menu and tray commands are covered by `core:menu:default` / `core:tray:default`, which are on by default.

```json
{
  "$schema": "../gen/schemas/desktop-schema.json",
  "identifier": "main-capability",
  "description": "Capability for the main window",
  "windows": ["main"],
  "permissions": [
    "core:window:default",
    "core:window:allow-close",
    "core:window:allow-minimize",
    "core:window:allow-toggle-maximize",
    "core:window:allow-start-dragging"
  ]
}
```

To find the permission for any method: `grep -n 'allow-set-title' references/reference/javascript/api/namespacewindow.md` (or search the method heading, e.g. `grep -n '^##### setTitle' ...`).

### 2. Custom titlebar

1. Set `"decorations": false` on the window in `tauri.conf.json`.
2. Add the permissions above.
3. Add a `.titlebar` element with a `data-tauri-drag-region` child and minimize/maximize/close buttons, then wire the buttons:

```javascript
import { getCurrentWindow } from '@tauri-apps/api/window';

const appWindow = getCurrentWindow();

document
  .getElementById('titlebar-minimize')
  ?.addEventListener('click', () => appWindow.minimize());
document
  .getElementById('titlebar-maximize')
  ?.addEventListener('click', () => appWindow.toggleMaximize());
document
  .getElementById('titlebar-close')
  ?.addEventListener('click', () => appWindow.close());
```

Gotchas:
- `data-tauri-drag-region` only applies to the element it is on, not its children; add it to each child that should drag (this keeps buttons/inputs clickable).
- For custom drag behavior use a `mousedown` listener calling `appWindow.startDragging()` (and `toggleMaximize()` on double click) instead.
- Windows: for touch/pen dragging, `*[data-tauri-drag-region] { app-region: drag; }`.
- macOS: a custom titlebar loses native window moving/aligning features. Alternative: keep decorations and use `TitleBarStyle::Transparent` plus an `NSWindow` background color via `objc2-app-kit` (see example).
- Move page content down so the fixed titlebar does not cover it.

### 3. Creating more windows

Rust (inside `setup`; building from an existing window lets relationships be inherited, as in the mobile guide):

```rust
use tauri::Manager;

let main_window = app.get_webview_window("main").unwrap();
let builder = tauri::WebviewWindowBuilder::new(main_window, "detail", tauri::WebviewUrl::App("detail/1".into()));

let window = builder.build()?;
```

JavaScript (needs `core:webview:allow-create-webview-window`):

```typescript
import { WebviewWindow } from '@tauri-apps/api/webviewWindow';

const settings = new WebviewWindow('settings', {
  url: '/settings',
  title: 'Settings'
});
settings.once('tauri://created', () => console.log('window created'));
settings.once('tauri://error', (e) => console.error(e));
```

- Labels may only contain `a-zA-Z`, `-`, `/`, `:` and `_`. Capabilities bind to labels, so dynamically created labels (e.g. `main-1`) need wildcard patterns like `"windows": ["main", "main-*"]`.
- `WebviewWindow` = one window + one webview; it exposes both window methods (`setTitle`, `maximize`, `close`) and webview methods (`setZoom`, `clearAllBrowsingData`). Prefer it for ordinary multi-window apps.
- Several webviews inside one window (`new Webview(...)`, child webviews) require the `unstable` Cargo feature (`tauri = { version = "2", features = ["unstable"] }`); otherwise "unstable feature not supported".
- Use a history-based router (not a hash router) so each window can load a distinct URL path.
- Look up windows with `getCurrentWindow()`, `getAllWindows()`, `Window.getByLabel()`, `getCurrentWebviewWindow()`.

### 4. Intercepting close

`close()` emits a close-requested event you can cancel; `destroy()` force-closes (needs `core:window:allow-destroy`).

```typescript
import { getCurrentWindow } from "@tauri-apps/api/window";
import { confirm } from '@tauri-apps/plugin-dialog';
const unlisten = await getCurrentWindow().onCloseRequested(async (event) => {
  const confirmed = await confirm('Are you sure?');
  if (!confirmed) {
    event.preventDefault();
  }
});
```

`preventDefault()` must be called before the handler returns.

### 5. Splashscreen

Declare `main` with `"visible": false` and a `splashscreen` window with `"url": "/splashscreen"` in `tauri.conf.json`. Do heavy work in the `setup` hook via `tauri::async_runtime::spawn` (never `std::thread::sleep` in async code; use `tokio::time::sleep`, `cargo add tokio -F time`). When frontend and backend both report done through a command, call `splash_window.close()` and `main_window.show()`. The docs note a splashscreen is often unnecessary; a spinner in the main window is usually better UX.

### 6. System tray

Enable the feature: `tauri = { version = "2.0.0", features = [ "tray-icon" ] }`.

```rust
use tauri::tray::TrayIconBuilder;

tauri::Builder::default()
    .setup(|app| {
        let tray = TrayIconBuilder::new().build(app)?;
        Ok(())
    })
```

- Icon: `.icon(app.default_window_icon().unwrap().clone())` / JS `icon: await defaultWindowIcon()`.
- Menu: `.menu(&menu)`; it shows on left and right click by default. Disable left click with `show_menu_on_left_click(false)` (JS `showMenuOnLeftClick`, `menuOnLeftClick` is deprecated).
- Menu clicks: `TrayIconBuilder::on_menu_event`; icon mouse events (`Click`, `DoubleClick`, `Enter`, `Move`, `Leave`): `on_tray_icon_event` / JS `action`.
- Linux: tray icon events are not emitted (right-click menu still works); `title` needs an icon to show; Windows does not support `title`.
- JS tray handles are not garbage collected; call `close()` to remove a tray early.

### 7. Menus

- Rust: `MenuBuilder::new(app).text("open", "Open").check(...).separator().build()?` then `app.set_menu(menu)?`; handle clicks with `app.on_menu_event(|app_handle, event| match event.id().0.as_str() { ... })`.
- JS: `await Menu.new({ items: [...] })`, each item can have an `action` callback; then `menu.setAsAppMenu()` (macOS app-wide menu, also used as default for windows) or `menu.setAsWindowMenu(window)` (Windows/Linux only).
- Context menu: `menu.popup(new LogicalPosition(event.clientX, event.clientY))` from a `contextmenu` listener with `event.preventDefault()`.
- `Menu.default()` recreates the built-in default menu.
- macOS: the app menu may only contain submenus; top-level items are ignored and the first submenu becomes the application menu, so put an "About"-style submenu first.
- Predefined items (`Copy`, `Paste`, `Undo`, `SelectAll`, `Separator`...) via `PredefinedMenuItem` or builder shortcuts like `.copy()`.
- Update items at runtime: `set_text`, `set_checked`, `set_accelerator`, `set_icon` (JS `setText`, `setChecked`, `setAccelerator`, `setIcon`). Submenu icons need Tauri 2.8.0+; `NativeIcon` is macOS only.
- Icons from `Image::from_bytes` / `Image.fromPath` need the `image-png` or `image-ico` Cargo feature.
- Keep a JS reference to menus while in use; they live on the Rust side.

### 8. Mobile multi-window (Android 12L+/API 32, iOS 13+)

- Capability: `core:webview:allow-create-webview-window`.
- Android: Activity Embedding. Add `androidx.window:window` and `androidx.startup:startup-runtime`, create an activity extending `TauriActivity`, register it and the `SplitInitializer` provider in `AndroidManifest.xml`, and define a `SplitPairRule` XML. Pass `activityName` (JS) / `.activity_name(...)` (Rust) when creating the window; `createdByActivityName` decides the activity stack.
- iOS: `src-tauri/Info.ios.plist` with `UIApplicationSupportsMultipleScenes`; handle `tauri::RunEvent::SceneRequested` to build new windows; `requestedBySceneIdentifier` links scenes.
- Phones generally stack/replace instead of showing windows side by side. Check support with `app.supportsMultipleWindows`. Getters: `window.activityName()`, `window.sceneIdentifier()`.

## Key platform notes (from the JS references)

- `transparent` windows on macOS require `app.macOSPrivateApi` (prevents App Store acceptance). On Windows `noRedirectionBitmap` avoids the white flash.
- `windowEffects` require a transparent window; unsupported on Linux.
- `shadow: false` has no effect on decorated Windows windows; on undecorated ones `true` adds a 1px border.
- `trafficLightPosition` (2.4.0+) requires `titleBarStyle: 'overlay'` and `decorations: true`.
- `parent` makes an owned window on Windows, transient on Linux, child window on macOS.
- `dragDropEnabled: false` is required for HTML5 drag and drop on Windows.
- `minWidth`/`minHeight` only apply together; use `setSizeConstraints` for independent width/height limits.

## Reference map

| File | Read it when |
| --- | --- |
| [references/learn/window-customization.md](references/learn/window-customization.md) | Frameless window, custom titlebar HTML/CSS/JS, drag regions, macOS transparent titlebar with background color. |
| [references/learn/splashscreen.md](references/learn/splashscreen.md) | Hidden main window + splash window pattern with frontend/backend setup tasks. |
| [references/learn/system-tray.md](references/learn/system-tray.md) | Tray icon creation, tray menu, tray mouse events (JS and Rust). |
| [references/learn/window-menu.md](references/learn/window-menu.md) | App/window menus, submenus, check/icon items, predefined items, updating menu state, menu events. |
| [references/learn/mobile-multiwindow.md](references/learn/mobile-multiwindow.md) | Multiple windows on Android (Activity Embedding) and iOS (UIScene). |
| [references/learn.md](references/learn.md) | Index of Tauri "Learn" tutorials and community resources; only for pointers. |
| [references/reference/javascript/api/namespacewindow.md](references/reference/javascript/api/namespacewindow.md) | `Window` class (~4000 lines): all methods with required permission, `WindowOptions`, `Effect`, `TitleBarStyle`, monitors, `CloseRequestedEvent`. |
| [references/reference/javascript/api/namespacewebviewwindow.md](references/reference/javascript/api/namespacewebviewwindow.md) | `WebviewWindow` class (~3600 lines): combined window + webview methods, `getCurrentWebviewWindow`, `getAllWebviewWindows`. |
| [references/reference/javascript/api/namespacewebview.md](references/reference/javascript/api/namespacewebview.md) | `Webview` class, child webviews (`unstable`), `WebviewOptions` (userAgent, proxyUrl, dataDirectory, incognito, zoom), `DragDropEvent`. |
| [references/reference/javascript/api/namespacemenu.md](references/reference/javascript/api/namespacemenu.md) | `Menu`, `Submenu`, `MenuItem`, `CheckMenuItem`, `IconMenuItem`, `PredefinedMenuItem`, `NativeIcon`, option interfaces. |
| [references/reference/javascript/api/namespacetray.md](references/reference/javascript/api/namespacetray.md) | `TrayIcon` methods, `TrayIconOptions`, `TrayIconEvent` types. |

Navigating the large API references:
- Class/interface/function index: `grep -n '^### ' references/reference/javascript/api/namespacewindow.md`
- Method list: `grep -n '^##### ' references/reference/javascript/api/namespacewindow.md` (methods are `#####` headings, e.g. `##### setAlwaysOnTop()`).
- Permission for a method: read that method's `###### Remarks` or `grep -n 'Requires the' <file>`.
- Options tables: `grep -n '^### WindowOptions\|^### WebviewOptions\|^### TrayIconOptions\|^### MenuOptions' references/reference/javascript/api/*.md`.

## Examples

- [examples/custom-titlebar/default.json](examples/custom-titlebar/default.json) - capability with the window permissions a custom titlebar needs.
- [examples/custom-titlebar/titlebar.html](examples/custom-titlebar/titlebar.html) - titlebar markup with drag region and buttons.
- [examples/custom-titlebar/titlebar.css](examples/custom-titlebar/titlebar.css) - fixed titlebar styling.
- [examples/custom-titlebar/titlebar.js](examples/custom-titlebar/titlebar.js) - button wiring plus manual `startDragging` alternative.
- [examples/macos-transparent-titlebar.rs](examples/macos-transparent-titlebar.rs) - macOS transparent titlebar with custom NSWindow background.
- [examples/splashscreen/tauri.conf.json](examples/splashscreen/tauri.conf.json) - hidden main window + splashscreen window config (fragment as in the docs; in a real `tauri.conf.json` the `windows` array lives under `app`).
- [examples/splashscreen/splashscreen.html](examples/splashscreen/splashscreen.html) - splash page.
- [examples/splashscreen/main.ts](examples/splashscreen/main.ts) - frontend setup task reporting `set_complete`.
- [examples/splashscreen/lib.rs](examples/splashscreen/lib.rs) - backend state, `set_complete` command, close splash / show main.
- [examples/tray/tray.rs](examples/tray/tray.rs) - Rust tray with icon, menu, menu events and click-to-show-window.
- [examples/tray/tray.js](examples/tray/tray.js) - JS tray with icon, menu and mouse event handler.
- [examples/menu/submenus.js](examples/menu/submenus.js) - multi-level app menu in JS with submenu icons.
- [examples/menu/submenus.rs](examples/menu/submenus.rs) - multi-level menu in Rust with check and icon items.
- [examples/menu/predefined-items.js](examples/menu/predefined-items.js) - native Copy/Paste/Undo items in JS.
- [examples/menu/predefined-items.rs](examples/menu/predefined-items.rs) - predefined items via `MenuBuilder` shortcuts.
- [examples/menu/change-menu-status.rs](examples/menu/change-menu-status.rs) - `on_menu_event` updating text, icon, checked state and accelerators.
- [examples/menu/context-menu.js](examples/menu/context-menu.js) - native right-click context menu with `Menu.popup`.
- [examples/mobile-multiwindow/SplitInitializer.kt](examples/mobile-multiwindow/SplitInitializer.kt) - Android split rule initializer.
- [examples/mobile-multiwindow/main_split_config.xml](examples/mobile-multiwindow/main_split_config.xml) - Android `SplitPairRule`.
- [examples/mobile-multiwindow/Info.ios.plist](examples/mobile-multiwindow/Info.ios.plist) - iOS multiple scenes support.
- [examples/mobile-multiwindow/ios-scene-lib.rs](examples/mobile-multiwindow/ios-scene-lib.rs) - handling `RunEvent::SceneRequested`.
- [examples/mobile-multiwindow/open-detail-window.js](examples/mobile-multiwindow/open-detail-window.js) - creating a window bound to an Android activity from JS.
