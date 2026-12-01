# webviewWindow

Source: https://v2.tauri.app/reference/javascript/api/namespacewebviewwindow/

Create and manipulate windows that host a single webview.

[`WebviewWindow`](https://v2.tauri.app/reference/javascript/api/namespacewebviewwindow/#webviewwindow) is the type you want for ordinary multi-window apps: it mixes together the [Window](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window) and [Webview](https://v2.tauri.app/reference/javascript/api/namespacewebview/#webview) APIs, so one object exposes both the window methods (`setTitle`, `maximize`, `close`, …) and the webview ones (`setZoom`, `clearAllBrowsingData`, …).

```typescript
import { WebviewWindow } from '@tauri-apps/api/webviewWindow';


const settings = new WebviewWindow('settings', {
  url: '/settings',
  title: 'Settings'
});
settings.once('tauri://created', () => console.log('window created'));
settings.once('tauri://error', (e) => console.error(e));
```

Unlike [child webviews](https://v2.tauri.app/reference/javascript/api/namespacewebview/#webview), this does **not** require the `unstable` Cargo feature.

This package is also accessible with `window.__TAURI__.webviewWindow` when [`app.withGlobalTauri`](https://v2.tauri.app/reference/config/#withglobaltauri) in `tauri.conf.json` is set to `true`.

## Remarks

Creating a webview window requires the `core:webview:allow-create-webview-window` permission, which is not included in `core:webview:default`. The methods inherited from [Window](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window) and [Webview](https://v2.tauri.app/reference/javascript/api/namespacewebview/#webview) each document their own permission.

## Classes

### WebviewWindow

**Sources**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webviewWindow.ts#L82](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webviewWindow.ts#L82), [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webviewWindow.ts#L85](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webviewWindow.ts#L85)

Create new webview or get a handle to an existing one.

Webviews are identified by a _label_ a unique identifier that can be used to reference it later. It may only contain alphanumeric characters `a-zA-Z` plus the following special characters `-`, `/`, `:` and `_`.

#### Requires the `unstable` Cargo feature

Creating a webview with `new Webview(...)` adds a _child webview_ to an existing window, which is an unstable API gated behind the `unstable` feature of the `tauri` crate:

```toml
[dependencies]
tauri = { version = "2", features = ["unstable"] }
```

Without it the call rejects with an “unstable feature not supported” error. Getting a handle to an existing webview (`Webview.getByLabel`, [getCurrentWebview](https://v2.tauri.app/reference/javascript/api/namespacewebview/#getcurrentwebview), [getAllWebviews](https://v2.tauri.app/reference/javascript/api/namespacewebview/#getallwebviews)) and every method on this class work without the feature. To create a window that hosts a single webview, use [WebviewWindow](https://v2.tauri.app/reference/javascript/api/namespacewebviewwindow/#webviewwindow) instead, which is stable.

#### Example

```typescript
import { Window } from "@tauri-apps/api/window"
import { Webview } from "@tauri-apps/api/webview"


const appWindow = new Window('uniqueLabel');


appWindow.once('tauri://created', async function () {
  // `new Webview` Should be called after the window is successfully created,
  // or webview may not be attached to the window since window is not created yet.


  // loading embedded asset:
  const webview = new Webview(appWindow, 'theUniqueLabel', {
    url: 'path/to/page.html',


    // create a webview with specific logical position and size
    x: 0,
    y: 0,
    width: 800,
    height: 600,
  });
  // alternatively, load a remote URL:
  const webview = new Webview(appWindow, 'theUniqueLabel', {
    url: 'https://github.com/tauri-apps/tauri',


    // create a webview with specific logical position and size
    x: 0,
    y: 0,
    width: 800,
    height: 600,
  });


  webview.once('tauri://created', function () {
    // webview successfully created
  });
  webview.once('tauri://error', function (e) {
    // an error happened creating the webview
  });


  // emit an event to the backend
  await webview.emit("some-event", "data");
  // listen to an event from the backend
  const unlisten = await webview.listen("event-name", e => { });
  unlisten();
});
```

#### Since

2.0.0

#### Extends

-   [`Webview`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#webview).[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window)

#### Constructors

##### Constructor

```ts
new WebviewWindow(label, options?): WebviewWindow;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webviewWindow.ts#L115](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webviewWindow.ts#L115)

Creates a new [Window](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window) hosting a [Webview](https://v2.tauri.app/reference/javascript/api/namespacewebview/#webview).

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` | The unique webview label. Must be alphanumeric: `a-zA-Z-/:_`. |
| `options` | [`Omit`](https://www.typescriptlang.org/docs/handbook/utility-types.html#omittype-keys)<[`WebviewOptions`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#webviewoptions), `"x"` \| `"y"` \| `"width"` \| `"height"`\> & [`WindowOptions`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#windowoptions) | The window and webview configuration, see [WindowOptions](https://v2.tauri.app/reference/javascript/api/namespacewindow/#windowoptions) and [WebviewOptions](https://v2.tauri.app/reference/javascript/api/namespacewebview/#webviewoptions). |

###### Returns

[`WebviewWindow`](https://v2.tauri.app/reference/javascript/api/namespacewebviewwindow/#webviewwindow)

The [WebviewWindow](https://v2.tauri.app/reference/javascript/api/namespacewebviewwindow/#webviewwindow) instance to communicate with the window and webview.

###### Example

```typescript
import { WebviewWindow } from '@tauri-apps/api/webviewWindow'
const webview = new WebviewWindow('my-label', {
  url: 'https://github.com/tauri-apps/tauri'
});
webview.once('tauri://created', function () {
 // webview successfully created
});
webview.once('tauri://error', function (e) {
 // an error happened creating the webview
});
```

###### Remarks

Requires the `core:webview:allow-create-webview-window` permission (not included in `core:webview:default`).

###### Inherited from

[`Webview`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#webview).[`constructor`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#constructor)

#### Properties

| Property | Type | Description | Inherited from | Defined in |
| --- | --- | --- | --- | --- |
| `label` | `string` | The webview label. It is a unique identifier for the webview, can be used to reference it later. | [`Webview`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#webview).[`label`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#label) | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webviewWindow.ts#L86](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webviewWindow.ts#L86) |
| `listeners` | [`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)<`string`, [`EventCallback`](https://v2.tauri.app/reference/javascript/api/namespaceevent/#eventcallback)<`any`\>\[\]> | Local event listeners. | [`Webview`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#webview).[`listeners`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#listeners) | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webviewWindow.ts#L89](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webviewWindow.ts#L89) |
| `window` | [`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window) | The window hosting this webview. | [`Webview`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#webview).[`window`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#window) | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L211](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L211) |

#### Methods

##### activityName()

```ts
activityName(): Promise<string>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L965](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L965)

The name of the Android activity hosting this window.

On Android each window is backed by its own activity. Use this to tell windows apart from native code, or to match a window with the activity declared in your `AndroidManifest.xml`.

Platform-specific

-   **Android:** Supported.
-   **Windows / Linux / macOS / iOS:** Unsupported, the call rejects because the command is not registered.

See the [mobile multiwindow guide](https://tauri.app/learn/mobile-multiwindow/).

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`string`\>

The activity name.

###### Example

```typescript
import { getCurrentWindow } from '@tauri-apps/api/window';
const activity = await getCurrentWindow().activityName();
```

###### Remarks

Uses the `core:window:allow-activity-name` permission, which is part of `core:window:default`.

###### Since

2.11.0

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`activityName`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#activityname)

##### center()

```ts
center(): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1020](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1020)

Centers the window.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWindow } from '@tauri-apps/api/window';
await getCurrentWindow().center();
```

###### Remarks

Requires the `core:window:allow-center` permission (not included in `core:window:default`).

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`center`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#center)

##### clearAllBrowsingData()

```ts
clearAllBrowsingData(): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L699](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L699)

Clears all browsing data for this webview: cookies, localStorage, IndexedDB, caches and any other data the webview stores for the loaded origins.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWebview } from '@tauri-apps/api/webview';
await getCurrentWebview().clearAllBrowsingData();
```

###### Remarks

Requires the `core:webview:allow-clear-all-browsing-data` permission (not included in `core:webview:default`).

###### Inherited from

[`Webview`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#webview).[`clearAllBrowsingData`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#clearallbrowsingdata)

##### clearEffects()

```ts
clearEffects(): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1512](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1512)

Clear any applied effects if possible.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWindow } from '@tauri-apps/api/window';
await getCurrentWindow().clearEffects();
```

###### Remarks

Requires the `core:window:allow-set-effects` permission (not included in `core:window:default`), the same one used by [Window.setEffects](https://v2.tauri.app/reference/javascript/api/namespacewindow/#seteffects).

###### Since

2.0.0

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`clearEffects`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#cleareffects)

##### close()

```ts
close(): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L513](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L513)

Closes the webview.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWebview } from '@tauri-apps/api/webview';
await getCurrentWebview().close();
```

###### Remarks

Requires the `core:webview:allow-webview-close` permission (not included in `core:webview:default`).

###### Inherited from

[`Webview`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#webview).[`close`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#close)

##### destroy()

```ts
destroy(): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1396](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1396)

Destroys the window. Behaves like [Window.close](https://v2.tauri.app/reference/javascript/api/namespacewindow/#close) but forces the window close instead of emitting a closeRequested event.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWindow } from '@tauri-apps/api/window';
await getCurrentWindow().destroy();
```

###### Remarks

Requires the `core:window:allow-destroy` permission (not included in `core:window:default`).

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`destroy`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#destroy)

##### emit()

```ts
emit<T>(event, payload?): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L393](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L393)

Emits an event to all [targets](https://v2.tauri.app/reference/javascript/api/namespaceevent/#eventtarget).

###### Type Parameters

| Type Parameter |
| --- |
| `T` |

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `event` | `string` | Event name. Must include only alphanumeric characters, `-`, `/`, `:` and `_`. |
| `payload?` | `T` | Event payload. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

###### Example

```typescript
import { getCurrentWebview } from '@tauri-apps/api/webview';
await getCurrentWebview().emit('webview-loaded', { loggedIn: true, token: 'authToken' });
```

###### Inherited from

[`Webview`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#webview).[`emit`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#emit)

##### emitTo()

```ts
emitTo<T>(
   target,
   event,
   payload?
): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L421](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L421)

Emits an event to all [targets](https://v2.tauri.app/reference/javascript/api/namespaceevent/#eventtarget) matching the given target.

###### Type Parameters

| Type Parameter |
| --- |
| `T` |

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `target` | \| `string` \| [`EventTarget`](https://v2.tauri.app/reference/javascript/api/namespaceevent/#eventtarget) | Label of the target Window/Webview/WebviewWindow or raw [EventTarget](https://v2.tauri.app/reference/javascript/api/namespaceevent/#eventtarget) object. |
| `event` | `string` | Event name. Must include only alphanumeric characters, `-`, `/`, `:` and `_`. |
| `payload?` | `T` | Event payload. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

###### Example

```typescript
import { getCurrentWebview } from '@tauri-apps/api/webview';
await getCurrentWebview().emitTo('main', 'webview-loaded', { loggedIn: true, token: 'authToken' });
```

###### Inherited from

[`Webview`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#webview).[`emitTo`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#emitto)

##### hide()

```ts
hide(): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L618](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L618)

Hide the webview.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWebview } from '@tauri-apps/api/webview';
await getCurrentWebview().hide();
```

###### Remarks

Requires the `core:webview:allow-webview-hide` permission (not included in `core:webview:default`).

###### Inherited from

[`Webview`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#webview).[`hide`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#hide)

##### innerPosition()

```ts
innerPosition(): Promise<PhysicalPosition>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L651](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L651)

The position of the top-left hand corner of the window’s client area relative to the top-left hand corner of the desktop.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`PhysicalPosition`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#physicalposition)\>

The window’s inner position.

###### Example

```typescript
import { getCurrentWindow } from '@tauri-apps/api/window';
const position = await getCurrentWindow().innerPosition();
```

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`innerPosition`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#innerposition)

##### innerSize()

```ts
innerSize(): Promise<PhysicalSize>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L684](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L684)

The physical size of the window’s client area. The client area is the content of the window, excluding the title bar and borders.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`PhysicalSize`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#physicalsize)\>

The window’s inner size.

###### Example

```typescript
import { getCurrentWindow } from '@tauri-apps/api/window';
const size = await getCurrentWindow().innerSize();
```

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`innerSize`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#innersize)

##### isAlwaysOnTop()

```ts
isAlwaysOnTop(): Promise<boolean>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L931](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L931)

Whether the window is configured to be always on top of other windows or not.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`boolean`\>

Whether the window is visible or not.

###### Example

```typescript
import { getCurrentWindow } from '@tauri-apps/api/window';
const alwaysOnTop = await getCurrentWindow().isAlwaysOnTop();
```

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`isAlwaysOnTop`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#isalwaysontop)

##### isClosable()

```ts
isClosable(): Promise<boolean>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L864](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L864)

Gets the window’s native close button state.

Platform-specific

-   **iOS / Android:** Unsupported.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`boolean`\>

Whether the window’s native close button is enabled or not.

###### Example

```typescript
import { getCurrentWindow } from '@tauri-apps/api/window';
const closable = await getCurrentWindow().isClosable();
```

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`isClosable`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#isclosable)

##### isDecorated()

```ts
isDecorated(): Promise<boolean>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L785](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L785)

Gets the window’s current decorated state.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`boolean`\>

Whether the window is decorated or not.

###### Example

```typescript
import { getCurrentWindow } from '@tauri-apps/api/window';
const decorated = await getCurrentWindow().isDecorated();
```

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`isDecorated`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#isdecorated)

##### isEnabled()

```ts
isEnabled(): Promise<boolean>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1124](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1124)

Whether the window is enabled or disabled.

A disabled window ignores all user input; see [Window.setEnabled](https://v2.tauri.app/reference/javascript/api/namespacewindow/#setenabled).

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`boolean`\>

`true` when the window accepts user input, `false` when it is disabled.

###### Example

```typescript
import { getCurrentWindow } from '@tauri-apps/api/window';
const enabled = await getCurrentWindow().isEnabled();
```

###### Since

2.0.0

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`isEnabled`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#isenabled)

##### isFocused()

```ts
isFocused(): Promise<boolean>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L769](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L769)

Gets the window’s current focus state.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`boolean`\>

Whether the window is focused or not.

###### Example

```typescript
import { getCurrentWindow } from '@tauri-apps/api/window';
const focused = await getCurrentWindow().isFocused();
```

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`isFocused`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#isfocused)

##### isFullscreen()

```ts
isFullscreen(): Promise<boolean>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L723](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L723)

Gets the window’s current fullscreen state.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`boolean`\>

Whether the window is in fullscreen mode or not.

###### Example

```typescript
import { getCurrentWindow } from '@tauri-apps/api/window';
const fullscreen = await getCurrentWindow().isFullscreen();
```

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`isFullscreen`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#isfullscreen)

##### isMaximizable()

```ts
isMaximizable(): Promise<boolean>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L822](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L822)

Gets the window’s native maximize button state.

Platform-specific

-   **Linux / iOS / Android:** Unsupported.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`boolean`\>

Whether the window’s native maximize button is enabled or not.

###### Example

```typescript
import { getCurrentWindow } from '@tauri-apps/api/window';
const maximizable = await getCurrentWindow().isMaximizable();
```

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`isMaximizable`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#ismaximizable)

##### isMaximized()

```ts
isMaximized(): Promise<boolean>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L753](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L753)

Gets the window’s current maximized state.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`boolean`\>

Whether the window is maximized or not.

###### Example

```typescript
import { getCurrentWindow } from '@tauri-apps/api/window';
const maximized = await getCurrentWindow().isMaximized();
```

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`isMaximized`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#ismaximized)

##### isMinimizable()

```ts
isMinimizable(): Promise<boolean>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L843](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L843)

Gets the window’s native minimize button state.

Platform-specific

-   **Linux / iOS / Android:** Unsupported.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`boolean`\>

Whether the window’s native minimize button is enabled or not.

###### Example

```typescript
import { getCurrentWindow } from '@tauri-apps/api/window';
const minimizable = await getCurrentWindow().isMinimizable();
```

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`isMinimizable`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#isminimizable)

##### isMinimized()

```ts
isMinimized(): Promise<boolean>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L737](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L737)

Gets the window’s current minimized state.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`boolean`\>

###### Example

```typescript
import { getCurrentWindow } from '@tauri-apps/api/window';
const minimized = await getCurrentWindow().isMinimized();
```

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`isMinimized`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#isminimized)

##### isResizable()

```ts
isResizable(): Promise<boolean>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L801](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L801)

Gets the window’s current resizable state.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`boolean`\>

Whether the window is resizable or not.

###### Example

```typescript
import { getCurrentWindow } from '@tauri-apps/api/window';
const resizable = await getCurrentWindow().isResizable();
```

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`isResizable`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#isresizable)

##### isVisible()

```ts
isVisible(): Promise<boolean>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L880](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L880)

Gets the window’s current visible state.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`boolean`\>

Whether the window is visible or not.

###### Example

```typescript
import { getCurrentWindow } from '@tauri-apps/api/window';
const visible = await getCurrentWindow().isVisible();
```

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`isVisible`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#isvisible)

##### listen()

```ts
listen<T>(event, handler): Promise<UnlistenFn>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webviewWindow.ts#L199](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webviewWindow.ts#L199)

Listen to an emitted event on this webview window.

###### Type Parameters

| Type Parameter |
| --- |
| `T` |

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `event` | [`EventName`](https://v2.tauri.app/reference/javascript/api/namespaceevent/#eventname) | Event name. Must include only alphanumeric characters, `-`, `/`, `:` and `_`. |
| `handler` | [`EventCallback`](https://v2.tauri.app/reference/javascript/api/namespaceevent/#eventcallback)<`T`\> | Event handler. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`UnlistenFn`](https://v2.tauri.app/reference/javascript/api/namespaceevent/#unlistenfn)\>

A promise resolving to a function to unlisten to the event.

###### Example

```typescript
import { WebviewWindow } from '@tauri-apps/api/webviewWindow';
const unlisten = await WebviewWindow.getCurrent().listen<string>('state-changed', (event) => {
  console.log(`Got error: ${payload}`);
});


// call unlisten when your handler goes out of scope e.g. the component is unmounted
unlisten();
```

###### Remarks

The listener is removed automatically when this webview window is destroyed, so you do not need to unlisten just because the window is closing. Do call the returned function when the listener’s own scope ends, e.g. on page navigation or when a component unmounts.

###### Inherited from

[`Webview`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#webview).[`listen`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#listen)

##### maximize()

```ts
maximize(): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1242](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1242)

Maximizes the window.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWindow } from '@tauri-apps/api/window';
await getCurrentWindow().maximize();
```

###### Remarks

Requires the `core:window:allow-maximize` permission (not included in `core:window:default`).

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`maximize`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#maximize)

##### minimize()

```ts
minimize(): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1299](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1299)

Minimizes the window.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWindow } from '@tauri-apps/api/window';
await getCurrentWindow().minimize();
```

###### Remarks

Requires the `core:window:allow-minimize` permission (not included in `core:window:default`).

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`minimize`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#minimize)

##### once()

```ts
once<T>(event, handler): Promise<UnlistenFn>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webviewWindow.ts#L237](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webviewWindow.ts#L237)

Listen to an emitted event on this webview window only once.

###### Type Parameters

| Type Parameter |
| --- |
| `T` |

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `event` | [`EventName`](https://v2.tauri.app/reference/javascript/api/namespaceevent/#eventname) | Event name. Must include only alphanumeric characters, `-`, `/`, `:` and `_`. |
| `handler` | [`EventCallback`](https://v2.tauri.app/reference/javascript/api/namespaceevent/#eventcallback)<`T`\> | Event handler. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`UnlistenFn`](https://v2.tauri.app/reference/javascript/api/namespaceevent/#unlistenfn)\>

A promise resolving to a function to unlisten to the event.

###### Example

```typescript
import { WebviewWindow } from '@tauri-apps/api/webviewWindow';
const unlisten = await WebviewWindow.getCurrent().once<null>('initialized', (event) => {
  console.log(`Webview initialized!`);
});


// call unlisten when your handler goes out of scope e.g. the component is unmounted
unlisten();
```

###### Remarks

The listener removes itself after the first event and is also removed automatically when this webview window is destroyed. Do call the returned function if the listener’s own scope ends before the event arrives.

###### Inherited from

[`Webview`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#webview).[`once`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#once)

##### onCloseRequested()

```ts
onCloseRequested(handler): Promise<UnlistenFn>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2365](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2365)

Listen to window close requested. Emitted when the user requests to closes the window.

###### Parameters

| Parameter | Type |
| --- | --- |
| `handler` | (`event`) => \| `void` \| [`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\> |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`UnlistenFn`](https://v2.tauri.app/reference/javascript/api/namespaceevent/#unlistenfn)\>

A promise resolving to a function to unlisten to the event.

###### Example

```typescript
import { getCurrentWindow } from "@tauri-apps/api/window";
// `confirm` comes from the dialog plugin, which you have to add separately:
// `pnpm tauri add dialog`
import { confirm } from '@tauri-apps/plugin-dialog';
const unlisten = await getCurrentWindow().onCloseRequested(async (event) => {
  const confirmed = await confirm('Are you sure?');
  if (!confirmed) {
    // user did not confirm closing the window; let's prevent it
    event.preventDefault();
  }
});


// call unlisten when your handler goes out of scope e.g. the component is unmounted
unlisten();
```

###### Remarks

The listener is removed automatically when this window is destroyed, so you do not need to unlisten just because the window is closing. Do call the returned function when the listener’s own scope ends, e.g. on page navigation or when a component unmounts.

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`onCloseRequested`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#oncloserequested)

##### onDragDropEvent()

```ts
onDragDropEvent(handler): Promise<UnlistenFn>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L769](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L769)

Listen to a file drop event. The listener is triggered when the user hovers the selected files on the webview, drops the files or cancels the operation.

###### Parameters

| Parameter | Type |
| --- | --- |
| `handler` | [`EventCallback`](https://v2.tauri.app/reference/javascript/api/namespaceevent/#eventcallback)<[`DragDropEvent`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#dragdropevent)\> |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`UnlistenFn`](https://v2.tauri.app/reference/javascript/api/namespaceevent/#unlistenfn)\>

A promise resolving to a function to unlisten to the event.

###### Example

```typescript
import { getCurrentWebview } from "@tauri-apps/api/webview";
const unlisten = await getCurrentWebview().onDragDropEvent((event) => {
 if (event.payload.type === 'over') {
   console.log('User hovering', event.payload.position);
 } else if (event.payload.type === 'drop') {
   console.log('User dropped', event.payload.paths);
 } else {
   console.log('File drop cancelled');
 }
});


// call unlisten when your handler goes out of scope e.g. the component is unmounted
unlisten();
```

When the debugger panel is open, the drop position of this event may be inaccurate due to a known limitation. To retrieve the correct drop position, please detach the debugger.

###### Remarks

The listeners are removed automatically when this webview is destroyed. Do call the returned function when the listener’s own scope ends, e.g. on page navigation or when a component unmounts.

###### Inherited from

[`Webview`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#webview).[`onDragDropEvent`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#ondragdropevent)

##### onFocusChanged()

```ts
onFocusChanged(handler): Promise<UnlistenFn>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2489](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2489)

Listen to window focus change.

###### Parameters

| Parameter | Type |
| --- | --- |
| `handler` | [`EventCallback`](https://v2.tauri.app/reference/javascript/api/namespaceevent/#eventcallback)<`boolean`\> |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`UnlistenFn`](https://v2.tauri.app/reference/javascript/api/namespaceevent/#unlistenfn)\>

A promise resolving to a function to unlisten to the event.

###### Example

```typescript
import { getCurrentWindow } from "@tauri-apps/api/window";
const unlisten = await getCurrentWindow().onFocusChanged(({ payload: focused }) => {
 console.log('Focus changed, window is focused? ' + focused);
});


// call unlisten when your handler goes out of scope e.g. the component is unmounted
unlisten();
```

###### Remarks

The listener is removed automatically when this window is destroyed, so you do not need to unlisten just because the window is closing. Do call the returned function when the listener’s own scope ends, e.g. on page navigation or when a component unmounts.

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`onFocusChanged`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#onfocuschanged)

##### onMoved()

```ts
onMoved(handler): Promise<UnlistenFn>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2330](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2330)

Listen to window move.

###### Parameters

| Parameter | Type |
| --- | --- |
| `handler` | [`EventCallback`](https://v2.tauri.app/reference/javascript/api/namespaceevent/#eventcallback)<[`PhysicalPosition`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#physicalposition)\> |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`UnlistenFn`](https://v2.tauri.app/reference/javascript/api/namespaceevent/#unlistenfn)\>

A promise resolving to a function to unlisten to the event.

###### Example

```typescript
import { getCurrentWindow } from "@tauri-apps/api/window";
const unlisten = await getCurrentWindow().onMoved(({ payload: position }) => {
 console.log('Window moved', position);
});


// call unlisten when your handler goes out of scope e.g. the component is unmounted
unlisten();
```

###### Remarks

The listener is removed automatically when this window is destroyed, so you do not need to unlisten just because the window is closing. Do call the returned function when the listener’s own scope ends, e.g. on page navigation or when a component unmounts.

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`onMoved`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#onmoved)

##### onResized()

```ts
onResized(handler): Promise<UnlistenFn>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2302](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2302)

Listen to window resize.

###### Parameters

| Parameter | Type |
| --- | --- |
| `handler` | [`EventCallback`](https://v2.tauri.app/reference/javascript/api/namespaceevent/#eventcallback)<[`PhysicalSize`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#physicalsize)\> |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`UnlistenFn`](https://v2.tauri.app/reference/javascript/api/namespaceevent/#unlistenfn)\>

A promise resolving to a function to unlisten to the event.

###### Example

```typescript
import { getCurrentWindow } from "@tauri-apps/api/window";
const unlisten = await getCurrentWindow().onResized(({ payload: size }) => {
 console.log('Window resized', size);
});


// call unlisten when your handler goes out of scope e.g. the component is unmounted
unlisten();
```

###### Remarks

The listener is removed automatically when this window is destroyed, so you do not need to unlisten just because the window is closing. Do call the returned function when the listener’s own scope ends, e.g. on page navigation or when a component unmounts.

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`onResized`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#onresized)

##### onScaleChanged()

```ts
onScaleChanged(handler): Promise<UnlistenFn>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2533](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2533)

Listen to window scale change. Emitted when the window’s scale factor has changed. The following user actions can cause DPI changes:

-   Changing the display’s resolution.
-   Changing the display’s scale factor (e.g. in Control Panel on Windows).
-   Moving the window to a display with a different scale factor.

###### Parameters

| Parameter | Type |
| --- | --- |
| `handler` | [`EventCallback`](https://v2.tauri.app/reference/javascript/api/namespaceevent/#eventcallback)<[`ScaleFactorChanged`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#scalefactorchanged)\> |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`UnlistenFn`](https://v2.tauri.app/reference/javascript/api/namespaceevent/#unlistenfn)\>

A promise resolving to a function to unlisten to the event.

###### Example

```typescript
import { getCurrentWindow } from "@tauri-apps/api/window";
const unlisten = await getCurrentWindow().onScaleChanged(({ payload }) => {
 console.log('Scale changed', payload.scaleFactor, payload.size);
});


// call unlisten when your handler goes out of scope e.g. the component is unmounted
unlisten();
```

###### Remarks

The listener is removed automatically when this window is destroyed, so you do not need to unlisten just because the window is closing. Do call the returned function when the listener’s own scope ends, e.g. on page navigation or when a component unmounts.

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`onScaleChanged`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#onscalechanged)

##### onThemeChanged()

```ts
onThemeChanged(handler): Promise<UnlistenFn>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2563](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2563)

Listen to the system theme change.

###### Parameters

| Parameter | Type |
| --- | --- |
| `handler` | [`EventCallback`](https://v2.tauri.app/reference/javascript/api/namespaceevent/#eventcallback)<[`Theme`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#theme-2)\> |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`UnlistenFn`](https://v2.tauri.app/reference/javascript/api/namespaceevent/#unlistenfn)\>

A promise resolving to a function to unlisten to the event.

###### Example

```typescript
import { getCurrentWindow } from "@tauri-apps/api/window";
const unlisten = await getCurrentWindow().onThemeChanged(({ payload: theme }) => {
 console.log('New theme: ' + theme);
});


// call unlisten when your handler goes out of scope e.g. the component is unmounted
unlisten();
```

###### Remarks

The listener is removed automatically when this window is destroyed, so you do not need to unlisten just because the window is closing. Do call the returned function when the listener’s own scope ends, e.g. on page navigation or when a component unmounts.

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`onThemeChanged`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#onthemechanged)

##### outerPosition()

```ts
outerPosition(): Promise<PhysicalPosition>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L667](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L667)

The position of the top-left hand corner of the window relative to the top-left hand corner of the desktop.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`PhysicalPosition`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#physicalposition)\>

The window’s outer position.

###### Example

```typescript
import { getCurrentWindow } from '@tauri-apps/api/window';
const position = await getCurrentWindow().outerPosition();
```

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`outerPosition`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#outerposition)

##### outerSize()

```ts
outerSize(): Promise<PhysicalSize>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L704](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L704)

The physical size of the entire window. These dimensions include the title bar and borders. If you don’t want that (and you usually don’t), use inner\_size instead.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`PhysicalSize`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#physicalsize)\>

The window’s outer size.

###### Example

```typescript
import { getCurrentWindow } from '@tauri-apps/api/window';
const size = await getCurrentWindow().outerSize();
```

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`outerSize`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#outersize)

##### position()

```ts
position(): Promise<PhysicalPosition>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L469](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L469)

The position of the top-left hand corner of the webview’s client area relative to the top-left hand corner of the desktop.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`PhysicalPosition`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#physicalposition)\>

The webview’s position, in physical pixels.

###### Example

```typescript
import { getCurrentWebview } from '@tauri-apps/api/webview';
const position = await getCurrentWebview().position();
```

###### Remarks

Uses the `core:webview:allow-webview-position` permission, which is part of `core:webview:default`.

###### Inherited from

[`Webview`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#webview).[`position`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#position)

##### reparent()

```ts
reparent(window): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L678](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L678)

Moves this webview to the window with the given label.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `window` | \| `string` \| [`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window) \| [`WebviewWindow`](https://v2.tauri.app/reference/javascript/api/namespacewebviewwindow/#webviewwindow) | The target window, or its label. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWebview } from '@tauri-apps/api/webview';
await getCurrentWebview().reparent('other-window');
```

###### Remarks

Requires the `core:webview:allow-reparent` permission (not included in `core:webview:default`).

###### Inherited from

[`Webview`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#webview).[`reparent`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#reparent)

##### requestUserAttention()

```ts
requestUserAttention(requestType): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1049](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1049)

Requests user attention to the window, this has no effect if the application is already focused. How requesting for user attention manifests is platform dependent, see `UserAttentionType` for details.

Providing `null` will unset the request for user attention. Unsetting the request for user attention might not be done automatically by the WM when the window receives input.

Platform-specific

-   **macOS:** `null` has no effect.
-   **Linux:** Urgency levels have the same effect.

###### Parameters

| Parameter | Type |
| --- | --- |
| `requestType` | \| [`UserAttentionType`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#userattentiontype) \| `null` |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWindow } from '@tauri-apps/api/window';
await getCurrentWindow().requestUserAttention();
```

###### Remarks

Requires the `core:window:allow-request-user-attention` permission (not included in `core:window:default`).

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`requestUserAttention`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#requestuserattention)

##### scaleFactor()

```ts
scaleFactor(): Promise<number>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L635](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L635)

The scale factor that can be used to map physical pixels to logical pixels.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`number`\>

The window’s monitor scale factor.

###### Example

```typescript
import { getCurrentWindow } from '@tauri-apps/api/window';
const factor = await getCurrentWindow().scaleFactor();
```

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`scaleFactor`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#scalefactor)

##### sceneIdentifier()

```ts
sceneIdentifier(): Promise<string>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L999](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L999)

The identifier of the iOS scene hosting this window.

On iOS each window is backed by a `UIScene`. Use this to tell windows apart from native code, or to match a window with a scene configuration declared in your `Info.plist`.

Platform-specific

-   **iOS:** Supported.
-   **Windows / Linux / macOS / Android:** Unsupported, the call rejects because the command is not registered.

See the [mobile multiwindow guide](https://tauri.app/learn/mobile-multiwindow/).

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`string`\>

The scene identifier.

###### Example

```typescript
import { getCurrentWindow } from '@tauri-apps/api/window';
const scene = await getCurrentWindow().sceneIdentifier();
```

###### Remarks

Uses the `core:window:allow-scene-identifier` permission, which is part of `core:window:default`.

###### Since

2.11.0

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`sceneIdentifier`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#sceneidentifier)

##### setAlwaysOnBottom()

```ts
setAlwaysOnBottom(alwaysOnBottom): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1554](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1554)

Whether the window should always be below other windows.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `alwaysOnBottom` | `boolean` | Whether the window should always be below other windows or not. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWindow } from '@tauri-apps/api/window';
await getCurrentWindow().setAlwaysOnBottom(true);
```

###### Remarks

Requires the `core:window:allow-set-always-on-bottom` permission (not included in `core:window:default`).

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`setAlwaysOnBottom`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#setalwaysonbottom)

##### setAlwaysOnTop()

```ts
setAlwaysOnTop(alwaysOnTop): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1533](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1533)

Whether the window should always be on top of other windows.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `alwaysOnTop` | `boolean` | Whether the window should always be on top of other windows or not. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWindow } from '@tauri-apps/api/window';
await getCurrentWindow().setAlwaysOnTop(true);
```

###### Remarks

Requires the `core:window:allow-set-always-on-top` permission (not included in `core:window:default`).

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`setAlwaysOnTop`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#setalwaysontop)

##### setAutoResize()

```ts
setAutoResize(autoResize): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L598](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L598)

Sets whether the webview should automatically grow and shrink its size and position when the parent window resizes.

###### Parameters

| Parameter | Type |
| --- | --- |
| `autoResize` | `boolean` |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWebview } from '@tauri-apps/api/webview';
await getCurrentWebview().setAutoResize(true);
```

###### Remarks

Requires the `core:webview:allow-set-webview-auto-resize` permission (not included in `core:webview:default`).

###### Inherited from

[`Webview`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#webview).[`setAutoResize`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#setautoresize)

##### setBackgroundColor()

```ts
setBackgroundColor(color): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webviewWindow.ts#L280](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webviewWindow.ts#L280)

Set the window and webview background color.

Platform-specific:

-   **Android / iOS:** Unsupported for the window layer.
-   **macOS / iOS**: Not implemented for the webview layer.
-   **Windows**:
    -   alpha channel is ignored for the window layer.
    -   On Windows 7, alpha channel is ignored for the webview layer.
    -   On Windows 8 and newer, if alpha channel is not `0`, it will be ignored.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `color` | [`Color`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#color) | The new background color. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWebviewWindow } from '@tauri-apps/api/webviewWindow';
await getCurrentWebviewWindow().setBackgroundColor('#2f2f2f');
```

###### Remarks

Requires both the `core:window:allow-set-background-color` and `core:webview:allow-set-webview-background-color` permissions, neither of which is included in the respective default permission set.

###### Since

2.1.0

###### Inherited from

[`Webview`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#webview).[`setBackgroundColor`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#setbackgroundcolor)

##### setBadgeCount()

```ts
setBadgeCount(count?): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2095](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2095)

Sets the badge count. It is app wide and not specific to this window.

Platform-specific

-   **Windows**: Unsupported. Use [`Window.setOverlayIcon`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#setoverlayicon) instead.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `count?` | `number` | The badge count. Use `undefined` to remove the badge. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWindow } from '@tauri-apps/api/window';
await getCurrentWindow().setBadgeCount(5);
```

###### Remarks

Requires the `core:window:allow-set-badge-count` permission (not included in `core:window:default`).

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`setBadgeCount`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#setbadgecount)

##### setBadgeLabel()

```ts
setBadgeLabel(label?): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2120](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2120)

Sets the badge label shown on the app’s dock icon. **macOS only**

Unlike [`Window.setBadgeCount`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#setbadgecount), which takes a number, this shows arbitrary short text. It is app-wide and not specific to this window.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `label?` | `string` | The badge label. Use `undefined` to remove the badge. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWindow } from '@tauri-apps/api/window';
await getCurrentWindow().setBadgeLabel("Hello");
```

###### Remarks

Requires the `core:window:allow-set-badge-label` permission (not included in `core:window:default`).

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`setBadgeLabel`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#setbadgelabel)

##### setClosable()

```ts
setClosable(closable): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1201](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1201)

Sets whether the window’s native close button is enabled or not.

Platform-specific

-   **Linux:** GTK+ will do its best to convince the window manager not to show a close button. Depending on the system, this function may not have any effect when called on a window that is already visible
-   **iOS / Android:** Unsupported.

###### Parameters

| Parameter | Type |
| --- | --- |
| `closable` | `boolean` |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWindow } from '@tauri-apps/api/window';
await getCurrentWindow().setClosable(false);
```

###### Remarks

Requires the `core:window:allow-set-closable` permission (not included in `core:window:default`).

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`setClosable`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#setclosable)

##### setContentProtected()

```ts
setContentProtected(protected_): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1574](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1574)

Prevents the window contents from being captured by other apps.

###### Parameters

| Parameter | Type |
| --- | --- |
| `protected_` | `boolean` |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWindow } from '@tauri-apps/api/window';
await getCurrentWindow().setContentProtected(true);
```

###### Remarks

Requires the `core:window:allow-set-content-protected` permission (not included in `core:window:default`).

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`setContentProtected`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#setcontentprotected)

##### setCursorGrab()

```ts
setCursorGrab(grab): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1902](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1902)

Grabs the cursor, preventing it from leaving the window.

There’s no guarantee that the cursor will be hidden. You should hide it by yourself if you want so.

Platform-specific

-   **Linux:** Unsupported.
-   **macOS:** This locks the cursor in a fixed location, which looks visually awkward.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `grab` | `boolean` | `true` to grab the cursor icon, `false` to release it. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWindow } from '@tauri-apps/api/window';
await getCurrentWindow().setCursorGrab(true);
```

###### Remarks

Requires the `core:window:allow-set-cursor-grab` permission (not included in `core:window:default`).

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`setCursorGrab`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#setcursorgrab)

##### setCursorIcon()

```ts
setCursorIcon(icon): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1950](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1950)

Modifies the cursor icon of the window.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `icon` | [`CursorIcon`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#cursoricon) | The new cursor icon. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWindow } from '@tauri-apps/api/window';
await getCurrentWindow().setCursorIcon('help');
```

###### Remarks

Requires the `core:window:allow-set-cursor-icon` permission (not included in `core:window:default`).

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`setCursorIcon`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#setcursoricon)

##### setCursorPosition()

```ts
setCursorPosition(position): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2006](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2006)

Changes the position of the cursor in window coordinates.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `position` | \| [`PhysicalPosition`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#physicalposition) \| [`LogicalPosition`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#logicalposition) \| [`Position`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#position) | The new cursor position. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWindow, LogicalPosition } from '@tauri-apps/api/window';
await getCurrentWindow().setCursorPosition(new LogicalPosition(600, 300));
```

###### Remarks

Requires the `core:window:allow-set-cursor-position` permission (not included in `core:window:default`).

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`setCursorPosition`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#setcursorposition)

##### setCursorVisible()

```ts
setCursorVisible(visible): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1929](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1929)

Modifies the cursor’s visibility.

Platform-specific

-   **Windows:** The cursor is only hidden within the confines of the window.
-   **macOS:** The cursor is hidden as long as the window has input focus, even if the cursor is outside of the window.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `visible` | `boolean` | If `false`, this will hide the cursor. If `true`, this will show the cursor. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWindow } from '@tauri-apps/api/window';
await getCurrentWindow().setCursorVisible(false);
```

###### Remarks

Requires the `core:window:allow-set-cursor-visible` permission (not included in `core:window:default`).

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`setCursorVisible`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#setcursorvisible)

##### setDecorations()

```ts
setDecorations(decorations): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1416](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1416)

Whether the window should have borders and bars.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `decorations` | `boolean` | Whether the window should have borders and bars. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWindow } from '@tauri-apps/api/window';
await getCurrentWindow().setDecorations(false);
```

###### Remarks

Requires the `core:window:allow-set-decorations` permission (not included in `core:window:default`).

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`setDecorations`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#setdecorations)

##### setEffects()

```ts
setEffects(effects): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1489](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1489)

Applies platform-specific window effects such as Mica, Acrylic, Blur or the macOS vibrancy materials.

Requires the window to be transparent, so create it with `transparent: true` (or set `transparent` in `tauri.conf.json`). Give the page a transparent or translucent background as well, otherwise the effect is hidden behind your own background color.

Conflicting effects are resolved by applying the first supported one and ignoring the rest, so you can list a Windows and a macOS effect together.

Platform-specific

-   **Windows:** If the window uses decorations or shadows, you may need [this workaround](https://github.com/tauri-apps/tao/issues/72#issuecomment-975607891).
-   **Linux:** Unsupported.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `effects` | [`Effects`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#effects) | The effects to apply, see [Effects](https://v2.tauri.app/reference/javascript/api/namespacewindow/#effects). |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWindow, Effect, EffectState } from '@tauri-apps/api/window';


await getCurrentWindow().setEffects({
  effects: [Effect.Mica, Effect.Acrylic, Effect.UnderWindowBackground],
  state: EffectState.Active,
  radius: 8
});
```

###### Remarks

Requires the `core:window:allow-set-effects` permission (not included in `core:window:default`).

###### Since

2.0.0

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`setEffects`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#seteffects)

##### setEnabled()

```ts
setEnabled(enabled): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1102](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1102)

Enable or disable the window.

###### Parameters

| Parameter | Type |
| --- | --- |
| `enabled` | `boolean` |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWindow } from '@tauri-apps/api/window';
await getCurrentWindow().setEnabled(false);
```

###### Remarks

Requires the `core:window:allow-set-enabled` permission (not included in `core:window:default`).

###### Since

2.0.0

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`setEnabled`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#setenabled)

##### setFocus()

```ts
setFocus(): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L579](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L579)

Bring the webview to front and focus.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWebview } from '@tauri-apps/api/webview';
await getCurrentWebview().setFocus();
```

###### Remarks

Requires the `core:webview:allow-set-webview-focus` permission (not included in `core:webview:default`).

###### Inherited from

[`Webview`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#webview).[`setFocus`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#setfocus)

##### setFocusable()

```ts
setFocusable(focusable): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1820](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1820)

Sets whether the window can be focused.

Platform-specific

-   **macOS**: If the window is already focused, it is not possible to unfocus it after calling `set_focusable(false)`. In this case, you might consider calling [Window.setFocus](https://v2.tauri.app/reference/javascript/api/namespacewindow/#setfocus) but it will move the window to the back i.e. at the bottom in terms of z-order.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `focusable` | `boolean` | Whether the window can be focused. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWindow } from '@tauri-apps/api/window';
await getCurrentWindow().setFocusable(true);
```

###### Remarks

Requires the `core:window:allow-set-focusable` permission (not included in `core:window:default`).

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`setFocusable`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#setfocusable)

##### setFullscreen()

```ts
setFullscreen(fullscreen): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1719](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1719)

Sets the window fullscreen state.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `fullscreen` | `boolean` | Whether the window should go to fullscreen or not. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWindow } from '@tauri-apps/api/window';
await getCurrentWindow().setFullscreen(true);
```

###### Remarks

Requires the `core:window:allow-set-fullscreen` permission (not included in `core:window:default`).

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`setFullscreen`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#setfullscreen)

##### setFullscreenOnMonitor()

```ts
setFullscreenOnMonitor(position): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1747](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1747)

Sets the window as fullscreen on the monitor that contains the given physical position.

Does nothing if no monitor contains the position.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `position` | [`PhysicalPosition`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#physicalposition) | A physical position inside the target monitor, such as [`Monitor.position`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#position). |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWindow, availableMonitors } from '@tauri-apps/api/window';
const monitors = await availableMonitors();
if (monitors.length > 1) {
  await getCurrentWindow().setFullscreenOnMonitor(monitors[1].position);
}
```

###### Remarks

Requires the `core:window:allow-set-fullscreen-on-monitor` permission (not included in `core:window:default`).

###### Since

2.12.0

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`setFullscreenOnMonitor`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#setfullscreenonmonitor)

##### setIcon()

```ts
setIcon(icon): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1848](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1848)

Sets the window icon.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `icon` | [`JsImage`](https://v2.tauri.app/reference/javascript/api/namespaceimage/#jsimage) | Icon bytes or path to the icon file. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWindow } from '@tauri-apps/api/window';
await getCurrentWindow().setIcon('/tauri/awesome.png');
```

Note that you may need the `image-ico` or `image-png` Cargo features to use this API. To enable it, change your Cargo.toml file:

```toml
[dependencies]
tauri = { version = "...", features = ["...", "image-png"] }
```

###### Remarks

Requires the `core:window:allow-set-icon` permission (not included in `core:window:default`).

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`setIcon`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#seticon)

##### setIgnoreCursorEvents()

```ts
setIgnoreCursorEvents(ignore): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2030](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2030)

Changes the cursor events behavior.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `ignore` | `boolean` | `true` to ignore the cursor events; `false` to process them as usual. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWindow } from '@tauri-apps/api/window';
await getCurrentWindow().setIgnoreCursorEvents(true);
```

###### Remarks

Requires the `core:window:allow-set-ignore-cursor-events` permission (not included in `core:window:default`).

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`setIgnoreCursorEvents`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#setignorecursorevents)

##### setMaximizable()

```ts
setMaximizable(maximizable): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1150](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1150)

Sets whether the window’s native maximize button is enabled or not. If resizable is set to false, this setting is ignored.

Platform-specific

-   **macOS:** Disables the “zoom” button in the window titlebar, which is also used to enter fullscreen mode.
-   **Linux / iOS / Android:** Unsupported.

###### Parameters

| Parameter | Type |
| --- | --- |
| `maximizable` | `boolean` |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWindow } from '@tauri-apps/api/window';
await getCurrentWindow().setMaximizable(false);
```

###### Remarks

Requires the `core:window:allow-set-maximizable` permission (not included in `core:window:default`).

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`setMaximizable`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#setmaximizable)

##### setMaxSize()

```ts
setMaxSize(size): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1639](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1639)

Sets the window maximum inner size. If the `size` argument is undefined, the constraint is unset.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `size` | \| [`PhysicalSize`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#physicalsize) \| [`LogicalSize`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#logicalsize) \| [`Size`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#size) \| `null` \| `undefined` | The logical or physical inner size, or `null` to unset the constraint. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWindow, LogicalSize } from '@tauri-apps/api/window';
await getCurrentWindow().setMaxSize(new LogicalSize(600, 500));
```

###### Remarks

Requires the `core:window:allow-set-max-size` permission (not included in `core:window:default`).

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`setMaxSize`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#setmaxsize)

##### setMinimizable()

```ts
setMinimizable(minimizable): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1175](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1175)

Sets whether the window’s native minimize button is enabled or not.

Platform-specific

-   **Linux / iOS / Android:** Unsupported.

###### Parameters

| Parameter | Type |
| --- | --- |
| `minimizable` | `boolean` |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWindow } from '@tauri-apps/api/window';
await getCurrentWindow().setMinimizable(false);
```

###### Remarks

Requires the `core:window:allow-set-minimizable` permission (not included in `core:window:default`).

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`setMinimizable`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#setminimizable)

##### setMinSize()

```ts
setMinSize(size): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1616](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1616)

Sets the window minimum inner size. If the `size` argument is not provided, the constraint is unset.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `size` | \| [`PhysicalSize`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#physicalsize) \| [`LogicalSize`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#logicalsize) \| [`Size`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#size) \| `null` \| `undefined` | The logical or physical inner size, or `null` to unset the constraint. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWindow, PhysicalSize } from '@tauri-apps/api/window';
await getCurrentWindow().setMinSize(new PhysicalSize(600, 500));
```

###### Remarks

Requires the `core:window:allow-set-min-size` permission (not included in `core:window:default`).

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`setMinSize`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#setminsize)

##### setOverlayIcon()

```ts
setOverlayIcon(icon?): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2152](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2152)

Sets the overlay icon. **Windows only** The overlay icon can be set for every window.

Note that you may need the `image-ico` or `image-png` Cargo features to use this API. To enable it, change your Cargo.toml file:

```toml
[dependencies]
tauri = { version = "...", features = ["...", "image-png"] }
```

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `icon?` | [`JsImage`](https://v2.tauri.app/reference/javascript/api/namespaceimage/#jsimage) | Icon bytes or path to the icon file. Use `undefined` to remove the overlay icon. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWindow } from '@tauri-apps/api/window';
await getCurrentWindow().setOverlayIcon("/tauri/awesome.png");
```

###### Remarks

Requires the `core:window:allow-set-overlay-icon` permission (not included in `core:window:default`).

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`setOverlayIcon`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#setoverlayicon)

##### setPosition()

```ts
setPosition(position): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L557](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L557)

Sets the webview position.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `position` | \| [`PhysicalPosition`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#physicalposition) \| [`LogicalPosition`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#logicalposition) \| [`Position`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#position) | The new position, in logical or physical pixels, relative to the top-left corner of the hosting window. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWebview } from '@tauri-apps/api/webview';
import { LogicalPosition } from '@tauri-apps/api/dpi';
await getCurrentWebview().setPosition(new LogicalPosition(600, 500));
```

###### Remarks

Requires the `core:webview:allow-set-webview-position` permission (not included in `core:webview:default`).

###### Inherited from

[`Webview`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#webview).[`setPosition`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#setposition)

##### setProgressBar()

```ts
setProgressBar(state): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2181](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2181)

Sets the taskbar progress state.

Platform-specific

-   **Linux / macOS**: Progress bar is app-wide and not specific to this window.
-   **Linux**: Only supported desktop environments with `libunity` (e.g. GNOME).

###### Parameters

| Parameter | Type |
| --- | --- |
| `state` | [`ProgressBarState`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#progressbarstate) |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWindow, ProgressBarStatus } from '@tauri-apps/api/window';
await getCurrentWindow().setProgressBar({
  status: ProgressBarStatus.Normal,
  progress: 50,
});
```

###### Remarks

Requires the `core:window:allow-set-progress-bar` permission (not included in `core:window:default`).

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`setProgressBar`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#setprogressbar)

##### setResizable()

```ts
setResizable(resizable): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1080](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1080)

Updates the window resizable flag.

###### Parameters

| Parameter | Type |
| --- | --- |
| `resizable` | `boolean` |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWindow } from '@tauri-apps/api/window';
await getCurrentWindow().setResizable(false);
```

###### Remarks

Requires the `core:window:allow-set-resizable` permission (not included in `core:window:default`).

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`setResizable`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#setresizable)

##### setShadow()

```ts
setShadow(enable): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1445](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1445)

Whether or not the window should have shadow.

Platform-specific

-   **Windows:**
    -   `false` has no effect on decorated window, shadows are always ON.
    -   `true` will make undecorated window have a 1px white border, and on Windows 11, it will have a rounded corners.
-   **Linux:** Unsupported.

###### Parameters

| Parameter | Type |
| --- | --- |
| `enable` | `boolean` |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWindow } from '@tauri-apps/api/window';
await getCurrentWindow().setShadow(false);
```

###### Remarks

Requires the `core:window:allow-set-shadow` permission (not included in `core:window:default`).

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`setShadow`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#setshadow)

##### setSimpleFullscreen()

```ts
setSimpleFullscreen(fullscreen): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1774](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1774)

On macOS, Toggles a fullscreen mode that doesn’t require a new macOS space. Returns a boolean indicating whether the transition was successful (this won’t work if the window was already in the native fullscreen). This is how fullscreen used to work on macOS in versions before Lion. And allows the user to have a fullscreen window without using another space or taking control over the entire monitor.

On other platforms, this is the same as [Window.setFullscreen](https://v2.tauri.app/reference/javascript/api/namespacewindow/#setfullscreen).

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `fullscreen` | `boolean` | Whether the window should go to simple fullscreen or not. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWindow } from '@tauri-apps/api/window';
await getCurrentWindow().setSimpleFullscreen(true);
```

###### Remarks

Requires the `core:window:allow-set-simple-fullscreen` permission (not included in `core:window:default`).

###### Since

2.8.0

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`setSimpleFullscreen`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#setsimplefullscreen)

##### setSize()

```ts
setSize(size): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L534](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L534)

Resizes the webview.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `size` | \| [`PhysicalSize`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#physicalsize) \| [`LogicalSize`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#logicalsize) \| [`Size`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#size) | The logical or physical size. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWebview } from '@tauri-apps/api/webview';
import { LogicalSize } from '@tauri-apps/api/dpi';
await getCurrentWebview().setSize(new LogicalSize(600, 500));
```

###### Remarks

Requires the `core:webview:allow-set-webview-size` permission (not included in `core:webview:default`).

###### Inherited from

[`Webview`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#webview).[`setSize`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#setsize)

##### setSizeConstraints()

```ts
setSizeConstraints(constraints): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1664](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1664)

Sets the window inner size constraints.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `constraints` | \| [`WindowSizeConstraints`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#windowsizeconstraints) \| `null` \| `undefined` | The inner size constraints in **logical pixels**, or `null` to unset every constraint. Each field is optional and independent, so `{ minWidth: 300 }` constrains only the width. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWindow } from '@tauri-apps/api/window';
await getCurrentWindow().setSizeConstraints({ minWidth: 300 });
```

###### Remarks

Requires the `core:window:allow-set-size-constraints` permission (not included in `core:window:default`).

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`setSizeConstraints`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#setsizeconstraints)

##### setSkipTaskbar()

```ts
setSkipTaskbar(skip): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1873](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1873)

Whether the window icon should be hidden from the taskbar or not.

Platform-specific

-   **macOS:** Unsupported.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `skip` | `boolean` | true to hide window icon, false to show it. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWindow } from '@tauri-apps/api/window';
await getCurrentWindow().setSkipTaskbar(true);
```

###### Remarks

Requires the `core:window:allow-set-skip-taskbar` permission (not included in `core:window:default`).

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`setSkipTaskbar`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#setskiptaskbar)

##### setTheme()

```ts
setTheme(theme?): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2272](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2272)

Set window theme, pass in `null` or `undefined` to follow system theme

Platform-specific

-   **Linux / macOS**: Theme is app-wide and not specific to this window.
-   **iOS / Android:** Unsupported.

Use [Window.theme](https://v2.tauri.app/reference/javascript/api/namespacewindow/#theme) to read the effective theme and [Window.onThemeChanged](https://v2.tauri.app/reference/javascript/api/namespacewindow/#onthemechanged) to react to changes.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `theme?` | [`Theme`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#theme-2) \| `null` | The theme to apply, or `null`/`undefined` to follow the system theme. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWindow } from '@tauri-apps/api/window';
await getCurrentWindow().setTheme('dark');
// follow the system theme again
await getCurrentWindow().setTheme(null);
```

###### Remarks

Requires the `core:window:allow-set-theme` permission (not included in `core:window:default`).

###### Since

2.0.0

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`setTheme`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#settheme)

##### setTitle()

```ts
setTitle(title): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1222](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1222)

Sets the window title.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `title` | `string` | The new title |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWindow } from '@tauri-apps/api/window';
await getCurrentWindow().setTitle('Tauri');
```

###### Remarks

Requires the `core:window:allow-set-title` permission (not included in `core:window:default`).

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`setTitle`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#settitle)

##### setTitleBarStyle()

```ts
setTitleBarStyle(style): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2238](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2238)

Sets the title bar style. **macOS only**.

Use `transparent` or `overlay` to build a custom title bar: with `overlay` the page extends under the title bar and only the traffic lights remain, so leave room for them in your layout and pair it with [Window.startDragging](https://v2.tauri.app/reference/javascript/api/namespacewindow/#startdragging) on a draggable region.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `style` | [`TitleBarStyle`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#titlebarstyle-1) | The new title bar style, see [TitleBarStyle](https://v2.tauri.app/reference/javascript/api/namespacewindow/#titlebarstyle-1). |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWindow } from '@tauri-apps/api/window';
await getCurrentWindow().setTitleBarStyle('overlay');
```

###### Remarks

Requires the `core:window:allow-set-title-bar-style` permission (not included in `core:window:default`).

###### Since

2.0.0

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`setTitleBarStyle`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#settitlebarstyle)

##### setVisibleOnAllWorkspaces()

```ts
setVisibleOnAllWorkspaces(visible): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2209](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2209)

Sets whether the window should be visible on all workspaces or virtual desktops.

Platform-specific

-   **Windows / iOS / Android:** Unsupported.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `visible` | `boolean` | Whether the window should follow the user across workspaces. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWindow } from '@tauri-apps/api/window';
await getCurrentWindow().setVisibleOnAllWorkspaces(true);
```

###### Remarks

Requires the `core:window:allow-set-visible-on-all-workspaces` permission (not included in `core:window:default`).

###### Since

2.0.0

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`setVisibleOnAllWorkspaces`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#setvisibleonallworkspaces)

##### setZoom()

```ts
setZoom(scaleFactor): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L657](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L657)

Set webview zoom level.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `scaleFactor` | `number` | The zoom level, where `1` is 100%. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWebview } from '@tauri-apps/api/webview';
await getCurrentWebview().setZoom(1.5);
```

###### Remarks

Requires the `core:webview:allow-set-webview-zoom` permission (not included in `core:webview:default`).

###### Inherited from

[`Webview`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#webview).[`setZoom`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#setzoom)

##### show()

```ts
show(): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L637](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L637)

Show the webview.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWebview } from '@tauri-apps/api/webview';
await getCurrentWebview().show();
```

###### Remarks

Requires the `core:webview:allow-webview-show` permission (not included in `core:webview:default`).

###### Inherited from

[`Webview`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#webview).[`show`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#show)

##### size()

```ts
size(): Promise<PhysicalSize>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L489](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webview.ts#L489)

The physical size of the webview’s client area. The client area is the content of the webview, excluding the title bar and borders.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`PhysicalSize`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#physicalsize)\>

The webview’s size, in physical pixels.

###### Example

```typescript
import { getCurrentWebview } from '@tauri-apps/api/webview';
const size = await getCurrentWebview().size();
```

###### Remarks

Uses the `core:webview:allow-webview-size` permission, which is part of `core:webview:default`.

###### Inherited from

[`Webview`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#webview).[`size`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#size)

##### startDragging()

```ts
startDragging(): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2050](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2050)

Starts dragging the window.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWindow } from '@tauri-apps/api/window';
await getCurrentWindow().startDragging();
```

###### Remarks

Requires the `core:window:allow-start-dragging` permission (not included in `core:window:default`).

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`startDragging`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#startdragging)

##### startResizeDragging()

```ts
startResizeDragging(direction): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2069](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2069)

Starts resize-dragging the window.

###### Parameters

| Parameter | Type |
| --- | --- |
| `direction` | `ResizeDirection` |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWindow } from '@tauri-apps/api/window';
await getCurrentWindow().startResizeDragging();
```

###### Remarks

Requires the `core:window:allow-start-resize-dragging` permission (not included in `core:window:default`).

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`startResizeDragging`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#startresizedragging)

##### theme()

```ts
theme(): Promise<Theme | null>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L915](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L915)

Gets the window’s current theme.

Platform-specific

-   **macOS:** Theme was introduced on macOS 10.14. Returns `light` on macOS 10.13 and below.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`Theme`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#theme-2) | `null`\>

The window theme.

###### Example

```typescript
import { getCurrentWindow } from '@tauri-apps/api/window';
const theme = await getCurrentWindow().theme();
```

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`theme`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#theme)

##### title()

```ts
title(): Promise<string>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L894](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L894)

Gets the window’s current title.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`string`\>

###### Example

```typescript
import { getCurrentWindow } from '@tauri-apps/api/window';
const title = await getCurrentWindow().title();
```

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`title`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#title)

##### toggleMaximize()

```ts
toggleMaximize(): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1280](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1280)

Toggles the window maximized state.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWindow } from '@tauri-apps/api/window';
await getCurrentWindow().toggleMaximize();
```

###### Remarks

Requires the `core:window:allow-toggle-maximize` permission (not included in `core:window:default`).

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`toggleMaximize`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#togglemaximize)

##### unmaximize()

```ts
unmaximize(): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1261](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1261)

Unmaximizes the window.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWindow } from '@tauri-apps/api/window';
await getCurrentWindow().unmaximize();
```

###### Remarks

Requires the `core:window:allow-unmaximize` permission (not included in `core:window:default`).

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`unmaximize`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#unmaximize)

##### unminimize()

```ts
unminimize(): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1318](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1318)

Unminimizes the window.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWindow } from '@tauri-apps/api/window';
await getCurrentWindow().unminimize();
```

###### Remarks

Requires the `core:window:allow-unminimize` permission (not included in `core:window:default`).

###### Inherited from

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window).[`unminimize`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#unminimize)

##### getAll()

```ts
static getAll(): Promise<WebviewWindow[]>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webviewWindow.ts#L172](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webviewWindow.ts#L172)

Gets a list of instances of `Webview` for all available webviews.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`WebviewWindow`](https://v2.tauri.app/reference/javascript/api/namespacewebviewwindow/#webviewwindow)\[\]>

###### Inherited from

[`Webview`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#webview).[`getAll`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#getall)

##### getByLabel()

```ts
static getByLabel(label): Promise<
  | WebviewWindow
| null>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webviewWindow.ts#L152](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webviewWindow.ts#L152)

Gets the Webview for the webview associated with the given label.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` | The webview label. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)< | [`WebviewWindow`](https://v2.tauri.app/reference/javascript/api/namespacewebviewwindow/#webviewwindow) | `null`\>

The Webview instance to communicate with the webview or null if the webview doesn’t exist.

###### Example

```typescript
import { WebviewWindow } from '@tauri-apps/api/webviewWindow';
const mainWebview = WebviewWindow.getByLabel('main');
```

###### Inherited from

[`Webview`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#webview).[`getByLabel`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#getbylabel)

##### getCurrent()

```ts
static getCurrent(): WebviewWindow;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webviewWindow.ts#L165](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webviewWindow.ts#L165)

Get an instance of `Webview` for the current webview.

###### Returns

[`WebviewWindow`](https://v2.tauri.app/reference/javascript/api/namespacewebviewwindow/#webviewwindow)

###### Inherited from

[`Webview`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#webview).[`getCurrent`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#getcurrent)

## Functions

### getAllWebviewWindows()

```ts
function getAllWebviewWindows(): Promise<WebviewWindow[]>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webviewWindow.ts#L69](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webviewWindow.ts#L69)

Gets a list of instances of `Webview` for all available webview windows.

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`WebviewWindow`](https://v2.tauri.app/reference/javascript/api/namespacewebviewwindow/#webviewwindow)\[\]>

#### Remarks

Uses the `core:window:allow-get-all-windows` permission, which is part of `core:window:default`.

#### Since

2.0.0

* * *

### getCurrentWebviewWindow()

```ts
function getCurrentWebviewWindow(): WebviewWindow;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webviewWindow.ts#L55](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/webviewWindow.ts#L55)

Get an instance of `Webview` for the current webview window.

#### Returns

[`WebviewWindow`](https://v2.tauri.app/reference/javascript/api/namespacewebviewwindow/#webviewwindow)

#### Since

2.0.0

## References

### Color

Re-exports [Color](https://v2.tauri.app/reference/javascript/api/namespacewebview/#color)

* * *

### DragDropEvent

Re-exports [DragDropEvent](https://v2.tauri.app/reference/javascript/api/namespacewebview/#dragdropevent)
