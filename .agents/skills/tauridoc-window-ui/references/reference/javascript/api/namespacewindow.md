# window

Source: https://v2.tauri.app/reference/javascript/api/namespacewindow/

Provides APIs to create windows, communicate with other windows and manipulate the current window.

#### Window events

Events can be listened to using [Window.listen](https://v2.tauri.app/reference/javascript/api/namespacewindow/#listen):

```typescript
import { getCurrentWindow } from "@tauri-apps/api/window";
getCurrentWindow().listen("my-window-event", ({ event, payload }) => { });
```

This package is also accessible with `window.__TAURI__.window` when [`app.withGlobalTauri`](https://v2.tauri.app/reference/config/#withglobaltauri) in `tauri.conf.json` is set to `true`.

## Remarks

`core:window:default` only enables the getters (sizes, positions, monitors, title, theme and the `is*` queries). Creating a window and every method that changes one needs its own permission, which each member documents, added to a capability in your app.

## Enumerations

### BackgroundThrottlingPolicy

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2586](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2586)

Background throttling policy

#### Since

2.0.0

#### Enumeration Members

##### Disabled

```ts
Disabled: "disabled";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2587](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2587)

##### Suspend

```ts
Suspend: "suspend";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2589](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2589)

##### Throttle

```ts
Throttle: "throttle";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2588](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2588)

* * *

### Effect

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2620](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2620)

Platform-specific window effects

#### Since

2.0.0

#### Enumeration Members

##### Acrylic

```ts
Acrylic: "acrylic";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2734](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2734)

**Windows 10/11**

#### Notes

This effect has bad performance when resizing/dragging the window on Windows 10 v1903+ and Windows 11 build 22000.

##### ~AppearanceBased~

```ts
AppearanceBased: "appearanceBased";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2626](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2626)

A default material appropriate for the view’s effectiveAppearance. **macOS 10.14-**

###### Deprecated

since macOS 10.14. You should instead choose an appropriate semantic material.

##### Blur

```ts
Blur: "blur";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2726](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2726)

**Windows 7/10/11(22H1) Only**

#### Notes

This effect has bad performance when resizing/dragging the window on Windows 11 build 22621.

##### ContentBackground

```ts
ContentBackground: "contentBackground";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2698](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2698)

**macOS 10.14+**

##### ~Dark~

```ts
Dark: "dark";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2638](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2638)

**macOS 10.14-**

###### Deprecated

since macOS 10.14. Use a semantic material instead.

##### FullScreenUI

```ts
FullScreenUI: "fullScreenUI";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2690](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2690)

**macOS 10.14+**

##### HeaderView

```ts
HeaderView: "headerView";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2674](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2674)

**macOS 10.14+**

##### HudWindow

```ts
HudWindow: "hudWindow";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2686](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2686)

**macOS 10.14+**

##### ~Light~

```ts
Light: "light";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2632](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2632)

**macOS 10.14-**

###### Deprecated

since macOS 10.14. Use a semantic material instead.

##### LiquidGlassClear

```ts
LiquidGlassClear: "liquidGlassClear";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2714](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2714)

**macOS 26.0+**

##### LiquidGlassRegular

```ts
LiquidGlassRegular: "liquidGlassRegular";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2710](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2710)

**macOS 26.0+**

##### ~MediumLight~

```ts
MediumLight: "mediumLight";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2644](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2644)

**macOS 10.14-**

###### Deprecated

since macOS 10.14. Use a semantic material instead.

##### Menu

```ts
Menu: "menu";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2662](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2662)

**macOS 10.11+**

##### Mica

```ts
Mica: "mica";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2718](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2718)

**Windows 11 Only**

##### Popover

```ts
Popover: "popover";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2666](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2666)

**macOS 10.11+**

##### Selection

```ts
Selection: "selection";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2658](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2658)

**macOS 10.10+**

##### Sheet

```ts
Sheet: "sheet";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2678](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2678)

**macOS 10.14+**

##### Sidebar

```ts
Sidebar: "sidebar";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2670](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2670)

**macOS 10.11+**

##### Tabbed

```ts
Tabbed: "tabbed";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2738](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2738)

Tabbed effect that matches the system dark preference **Windows 11 Only**

##### TabbedDark

```ts
TabbedDark: "tabbedDark";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2742](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2742)

Tabbed effect with dark mode but only if dark mode is enabled on the system **Windows 11 Only**

##### TabbedLight

```ts
TabbedLight: "tabbedLight";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2746](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2746)

Tabbed effect with light mode **Windows 11 Only**

##### Titlebar

```ts
Titlebar: "titlebar";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2654](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2654)

**macOS 10.10+**

##### Tooltip

```ts
Tooltip: "tooltip";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2694](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2694)

**macOS 10.14+**

##### ~UltraDark~

```ts
UltraDark: "ultraDark";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2650](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2650)

**macOS 10.14-**

###### Deprecated

since macOS 10.14. Use a semantic material instead.

##### UnderPageBackground

```ts
UnderPageBackground: "underPageBackground";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2706](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2706)

**macOS 10.14+**

##### UnderWindowBackground

```ts
UnderWindowBackground: "underWindowBackground";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2702](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2702)

**macOS 10.14+**

##### WindowBackground

```ts
WindowBackground: "windowBackground";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2682](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2682)

**macOS 10.14+**

* * *

### EffectState

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2756](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2756)

Window effect state **macOS only**

#### See

[https://developer.apple.com/documentation/appkit/nsvisualeffectview/state](https://developer.apple.com/documentation/appkit/nsvisualeffectview/state)

#### Since

2.0.0

#### Enumeration Members

##### Active

```ts
Active: "active";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2764](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2764)

Make window effect state always active **macOS only**

##### FollowsWindowActiveState

```ts
FollowsWindowActiveState: "followsWindowActiveState";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2760](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2760)

Make window effect state follow the window’s active state **macOS only**

##### Inactive

```ts
Inactive: "inactive";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2768](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2768)

Make window effect state always inactive **macOS only**

* * *

### ProgressBarStatus

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L243](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L243)

The state of the taskbar/dock progress bar, see [Window.setProgressBar](https://v2.tauri.app/reference/javascript/api/namespacewindow/#setprogressbar).

#### Since

2.0.0

#### Enumeration Members

##### Error

```ts
Error: "error";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L263](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L263)

Error state. **Treated as Normal on linux**

##### Indeterminate

```ts
Indeterminate: "indeterminate";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L255](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L255)

Indeterminate state. **Treated as Normal on Linux and macOS**

##### None

```ts
None: "none";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L247](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L247)

Hide progress bar.

##### Normal

```ts
Normal: "normal";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L251](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L251)

Normal state.

##### Paused

```ts
Paused: "paused";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L259](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L259)

Paused state. **Treated as Normal on Linux**

* * *

### ScrollBarStyle

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2601](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2601)

The scrollbar style to use in the webview.

## Platform-specific

**Windows**: This option must be given the same value for all webviews.

#### Since

2.8.0

#### Enumeration Members

##### Default

```ts
Default: "default";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2605](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2605)

The default scrollbar style for the webview.

##### FluentOverlay

```ts
FluentOverlay: "fluentOverlay";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2612](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2612)

Fluent UI style overlay scrollbars. **Windows Only**

Requires WebView2 Runtime version 125.0.2535.41 or higher, does nothing on older versions, see [https://learn.microsoft.com/en-us/microsoft-edge/webview2/release-notes/?tabs=dotnetcsharp#10253541](https://learn.microsoft.com/en-us/microsoft-edge/webview2/release-notes/?tabs=dotnetcsharp#10253541)

* * *

### UserAttentionType

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L141](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L141)

Attention type to request on a window.

#### Since

1.0.0

#### Enumeration Members

##### Critical

```ts
Critical: 1;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L147](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L147)

Platform-specific

-   **macOS:** Bounces the dock icon until the application is in focus.
-   **Windows:** Flashes both the window and the taskbar button until the application is in focus.

##### Informational

```ts
Informational: 2;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L153](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L153)

Platform-specific

-   **macOS:** Bounces the dock icon once.
-   **Windows:** Flashes the taskbar button until the application is in focus.

## Classes

### CloseRequestedEvent

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L162](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L162)

The event passed to a [Window.onCloseRequested](https://v2.tauri.app/reference/javascript/api/namespacewindow/#oncloserequested) handler.

Call [CloseRequestedEvent.preventDefault](https://v2.tauri.app/reference/javascript/api/namespacewindow/#preventdefault) to keep the window open, for example to ask the user to save their work first.

#### Constructors

##### Constructor

```ts
new CloseRequestedEvent(event): CloseRequestedEvent;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L169](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L169)

###### Parameters

| Parameter | Type |
| --- | --- |
| `event` | [`Event`](https://v2.tauri.app/reference/javascript/api/namespaceevent/#event)<`unknown`\> |

###### Returns

[`CloseRequestedEvent`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#closerequestedevent)

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `event` | [`EventName`](https://v2.tauri.app/reference/javascript/api/namespaceevent/#eventname) | Event name | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L164](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L164) |
| `id` | `number` | Event identifier used to unlisten | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L166](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L166) |

#### Methods

##### isPreventDefault()

```ts
isPreventDefault(): boolean;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L185](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L185)

Whether [CloseRequestedEvent.preventDefault](https://v2.tauri.app/reference/javascript/api/namespacewindow/#preventdefault) was called on this event.

###### Returns

`boolean`

##### preventDefault()

```ts
preventDefault(): void;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L180](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L180)

Prevents the window from being closed.

Must be called before the handler returns (await anything you need first), otherwise the window is destroyed as usual.

###### Returns

`void`

* * *

### Window

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L377](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L377)

Create new window or get a handle to an existing one.

Windows are identified by a _label_ a unique identifier that can be used to reference it later. It may only contain alphanumeric characters `a-zA-Z` plus the following special characters `-`, `/`, `:` and `_`.

#### Example

```typescript
import { Window } from "@tauri-apps/api/window"


const appWindow = new Window('theUniqueLabel');


appWindow.once('tauri://created', function () {
 // window successfully created
});
appWindow.once('tauri://error', function (e) {
 // an error happened creating the window
});


// emit an event to the backend
await appWindow.emit("some-event", "data");
// listen to an event from the backend
const unlisten = await appWindow.listen("event-name", e => {});
unlisten();
```

#### Since

2.0.0

#### Extended by

-   [`WebviewWindow`](https://v2.tauri.app/reference/javascript/api/namespacewebviewwindow/#webviewwindow)

#### Constructors

##### Constructor

```ts
new Window(label, options?): Window;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L405](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L405)

Creates a new Window.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` | The unique window label. Must be alphanumeric: `a-zA-Z-/:_`. |
| `options` | [`WindowOptions`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#windowoptions) | The window configuration, see [WindowOptions](https://v2.tauri.app/reference/javascript/api/namespacewindow/#windowoptions). |

###### Returns

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window)

The [Window](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window) instance to communicate with the window.

###### Example

```typescript
import { Window } from '@tauri-apps/api/window';
const appWindow = new Window('my-label');
appWindow.once('tauri://created', function () {
 // window successfully created
});
appWindow.once('tauri://error', function (e) {
 // an error happened creating the window
});
```

###### Remarks

Requires the `core:window:allow-create` permission (not included in `core:window:default`).

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `label` | `string` | The window label. It is a unique identifier for the window, can be used to reference it later. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L379](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L379) |
| `listeners` | [`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)<`string`, [`EventCallback`](https://v2.tauri.app/reference/javascript/api/namespaceevent/#eventcallback)<`any`\>\[\]> | Local event listeners. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L382](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L382) |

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

##### close()

```ts
close(): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1377](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1377)

Closes the window.

Note this emits a closeRequested event so you can intercept it. To force window close, use [Window.destroy](https://v2.tauri.app/reference/javascript/api/namespacewindow/#destroy).

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWindow } from '@tauri-apps/api/window';
await getCurrentWindow().close();
```

###### Remarks

Requires the `core:window:allow-close` permission (not included in `core:window:default`).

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

##### emit()

```ts
emit<T>(event, payload?): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L563](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L563)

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
import { getCurrentWindow } from '@tauri-apps/api/window';
await getCurrentWindow().emit('window-loaded', { loggedIn: true, token: 'authToken' });
```

##### emitTo()

```ts
emitTo<T>(
   target,
   event,
   payload?
): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L590](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L590)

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
import { getCurrentWindow } from '@tauri-apps/api/window';
await getCurrentWindow().emitTo('main', 'window-loaded', { loggedIn: true, token: 'authToken' });
```

##### hide()

```ts
hide(): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1356](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1356)

Sets the window visibility to false.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWindow } from '@tauri-apps/api/window';
await getCurrentWindow().hide();
```

###### Remarks

Requires the `core:window:allow-hide` permission (not included in `core:window:default`).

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

##### listen()

```ts
listen<T>(event, handler): Promise<UnlistenFn>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L498](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L498)

Listen to an emitted event on this window.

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
import { getCurrentWindow } from '@tauri-apps/api/window';
const unlisten = await getCurrentWindow().listen<string>('state-changed', (event) => {
  console.log(`Got error: ${payload}`);
});


// call unlisten when your handler goes out of scope e.g. the component is unmounted
unlisten();
```

###### Remarks

The listener is removed automatically when this window is destroyed, so you do not need to unlisten just because the window is closing. Do call the returned function when the listener’s own scope ends, e.g. on page navigation or when a component unmounts.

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

##### once()

```ts
once<T>(event, handler): Promise<UnlistenFn>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L536](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L536)

Listen to an emitted event on this window only once.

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
import { getCurrentWindow } from '@tauri-apps/api/window';
const unlisten = await getCurrentWindow().once<null>('initialized', (event) => {
  console.log(`Window initialized!`);
});


// call unlisten when your handler goes out of scope e.g. the component is unmounted
unlisten();
```

###### Remarks

The listener removes itself after the first event and is also removed automatically when this window is destroyed. Do call the returned function if the listener’s own scope ends before the event arrives.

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

##### onDragDropEvent()

```ts
onDragDropEvent(handler): Promise<UnlistenFn>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2407](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2407)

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
import { getCurrentWindow } from "@tauri-apps/api/window";
const unlisten = await getCurrentWindow().onDragDropEvent((event) => {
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

###### Remarks

The listener is removed automatically when this window is destroyed, so you do not need to unlisten just because the window is closing. Do call the returned function when the listener’s own scope ends, e.g. on page navigation or when a component unmounts.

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

##### setBackgroundColor()

```ts
setBackgroundColor(color): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1985](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1985)

Sets the window background color.

Platform-specific:

-   **Windows:** alpha channel is ignored.
-   **iOS / Android:** Unsupported.

This sets the color of the window itself, which is what you see while the webview is still loading or behind a transparent page. To also change the webview background use [WebviewWindow.setBackgroundColor](https://v2.tauri.app/reference/javascript/api/namespacewebviewwindow/#setbackgroundcolor).

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `color` | [`Color`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#color) | The new background color, see [Color](https://v2.tauri.app/reference/javascript/api/namespacewebview/#color). |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWindow } from '@tauri-apps/api/window';
await getCurrentWindow().setBackgroundColor('#2f2f2f');
// also accepts an RGB/RGBA tuple or an object
await getCurrentWindow().setBackgroundColor([47, 47, 47, 255]);
```

###### Remarks

Requires the `core:window:allow-set-background-color` permission (not included in `core:window:default`).

###### Since

2.1.0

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

##### setFocus()

```ts
setFocus(): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1794](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1794)

Bring the window to front and focus.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWindow } from '@tauri-apps/api/window';
await getCurrentWindow().setFocus();
```

###### Remarks

Requires the `core:window:allow-set-focus` permission (not included in `core:window:default`).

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

##### setPosition()

```ts
setPosition(position): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1696](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1696)

Sets the window outer position.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `position` | \| [`PhysicalPosition`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#physicalposition) \| [`LogicalPosition`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#logicalposition) \| [`Position`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#position) | The new position, in logical or physical pixels. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWindow, LogicalPosition } from '@tauri-apps/api/window';
await getCurrentWindow().setPosition(new LogicalPosition(600, 500));
```

###### Remarks

Requires the `core:window:allow-set-position` permission (not included in `core:window:default`).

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

##### setSize()

```ts
setSize(size): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1595](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1595)

Resizes the window with a new inner size.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `size` | \| [`PhysicalSize`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#physicalsize) \| [`LogicalSize`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#logicalsize) \| [`Size`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#size) | The logical or physical inner size. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWindow, LogicalSize } from '@tauri-apps/api/window';
await getCurrentWindow().setSize(new LogicalSize(600, 500));
```

###### Remarks

Requires the `core:window:allow-set-size` permission (not included in `core:window:default`).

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

##### show()

```ts
show(): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1337](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L1337)

Sets the window visibility to true.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

A promise indicating the success or failure of the operation.

###### Example

```typescript
import { getCurrentWindow } from '@tauri-apps/api/window';
await getCurrentWindow().show();
```

###### Remarks

Requires the `core:window:allow-show` permission (not included in `core:window:default`).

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

##### getAll()

```ts
static getAll(): Promise<Window[]>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L452](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L452)

Gets a list of instances of `Window` for all available windows.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window)\[\]>

##### getByLabel()

```ts
static getByLabel(label): Promise<Window | null>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L438](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L438)

Gets the Window associated with the given label.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` | The window label. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window) | `null`\>

The Window instance to communicate with the window or null if the window doesn’t exist.

###### Example

```typescript
import { Window } from '@tauri-apps/api/window';
const mainWindow = Window.getByLabel('main');
```

##### getCurrent()

```ts
static getCurrent(): Window;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L445](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L445)

Get an instance of `Window` for the current window.

###### Returns

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window)

##### getFocusedWindow()

```ts
static getFocusedWindow(): Promise<Window | null>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L466](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L466)

Gets the focused window.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window) | `null`\>

The Window instance or `undefined` if there is not any focused window.

###### Example

```typescript
import { Window } from '@tauri-apps/api/window';
const focusedWindow = Window.getFocusedWindow();
```

## Interfaces

### Effects

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2775](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2775)

The window effects configuration object

#### Since

2.0.0

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `color?` | [`Color`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#color) | Window effect color. Platform-specific - **Windows**: Affects [Effect.Blur](https://v2.tauri.app/reference/javascript/api/namespacewindow/#blur) and [Effect.Acrylic](https://v2.tauri.app/reference/javascript/api/namespacewindow/#acrylic) only on Windows 10 v1903+. Doesn’t have any effect on Windows 7 or Windows 11. - **macOS**: Only affects Liquid Glass effects. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2801](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2801) |
| `effects` | [`Effect`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#effect)\[\] | List of Window effects to apply to the Window. Generally, conflicting effects will apply the first one and ignore the rest but on macOS you can specify one Liquid Glass style and one Visual Effect material at the same time to make Tauri fallback to the latter on macOS 15 and below. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2783](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2783) |
| `interactive?` | `boolean` | Enables interactive glass behavior, which adds a visual response to user interactions. **macOS 27.0+**. Only affects Liquid Glass effects. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2807](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2807) |
| `radius?` | `number` | Window effect corner radius **macOS Only** | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2791](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2791) |
| `state?` | [`EffectState`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#effectstate) | Window effect state **macOS Only**. Ignored for Liquid Glass Effects. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2787](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2787) |

* * *

### Monitor

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L54](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L54)

Allows you to retrieve information about a given monitor.

#### Since

1.0.0

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `name` | `string` \| `null` | Human-readable name of the monitor | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L56](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L56) |
| `position` | [`PhysicalPosition`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#physicalposition) | the Top-left corner position of the monitor relative to the larger full screen area, in physical pixels. Note that window creation options such as `x`, `y`, `width` and `height` expect logical pixels, so convert with [`Monitor.scaleFactor`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#scalefactor-1) first: `import { currentMonitor } from '@tauri-apps/api/window'; import { WebviewWindow } from '@tauri-apps/api/webviewWindow'; const monitor = await currentMonitor(); if (monitor) { const position = monitor.position.toLogical(monitor.scaleFactor); const webview = new WebviewWindow('my-label', { x: position.x, y: position.y }); }` | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L82](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L82) |
| `scaleFactor` | `number` | The scale factor that can be used to map physical pixels to logical pixels, e.g. `monitor.position.toLogical(monitor.scaleFactor)`. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L97](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L97) |
| `size` | [`PhysicalSize`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#physicalsize) | The monitor’s resolution in physical pixels. Use [`Monitor.scaleFactor`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#scalefactor-1) to convert to logical pixels: `const logicalSize = monitor.size.toLogical(monitor.scaleFactor);` | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L65](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L65) |
| `workArea` | `object` | The monitor’s work area (the monitor area excluding taskbars and docks) in physical pixels. Use [`Monitor.scaleFactor`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#scalefactor-1) to convert to logical pixels as shown in [`Monitor.position`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#position). | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L89](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L89) |
| `workArea.position` | [`PhysicalPosition`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#physicalposition) | \- | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L90](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L90) |
| `workArea.size` | [`PhysicalSize`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#physicalsize) | \- | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L91](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L91) |

* * *

### PreventOverflowMargin

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2818](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2818)

An extra margin kept free around a window when [WindowOptions.preventOverflow](https://v2.tauri.app/reference/javascript/api/namespacewindow/#preventoverflow) limits it to the working area.

Values are in logical pixels.

#### Since

2.5.0

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `height` | `number` | The vertical margin, in logical pixels. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2822](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2822) |
| `width` | `number` | The horizontal margin, in logical pixels. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2820](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2820) |

* * *

### ProgressBarState

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L300](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L300)

The taskbar/dock progress indicator state, see [Window.setProgressBar](https://v2.tauri.app/reference/javascript/api/namespacewindow/#setprogressbar).

#### Since

2.0.0

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `progress?` | `number` | The progress bar progress. This can be a value ranging from `0` to `100` | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L308](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L308) |
| `status?` | [`ProgressBarStatus`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#progressbarstatus) | The progress bar status. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L304](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L304) |

* * *

### ScaleFactorChanged

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L129](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L129)

The payload for the `scaleChange` event.

#### Since

1.0.2

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `scaleFactor` | `number` | The new window scale factor. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L131](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L131) |
| `size` | [`PhysicalSize`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#physicalsize) | The new window size | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L133](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L133) |

* * *

### WindowOptions

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2830](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2830)

Configuration for the window to create.

#### Since

1.0.0

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `activityName?` | `string` | The name of the Android activity to create for this window. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L3057](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L3057) |
| `allowLinkPreview?` | `boolean` | on macOS and iOS there is a link preview on long pressing links, this is enabled by default. see [https://docs.rs/objc2-web-kit/latest/objc2\_web\_kit/struct.WKWebView.html#method.allowsLinkPreview](https://docs.rs/objc2-web-kit/latest/objc2_web_kit/struct.WKWebView.html#method.allowsLinkPreview) | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L3031](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L3031) |
| `alwaysOnBottom?` | `boolean` | Whether the window should always be below other windows. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2897](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2897) |
| `alwaysOnTop?` | `boolean` | Whether the window should always be on top of other windows or not. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2895](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2895) |
| `backgroundColor?` | [`Color`](https://v2.tauri.app/reference/javascript/api/namespacewebview/#color) | Set the window background color. Platform-specific: - **Android / iOS:** Unsupported. - **Windows**: alpha channel is ignored. **Since** 2.1.0 | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L3008](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L3008) |
| `backgroundThrottling?` | [`BackgroundThrottlingPolicy`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#backgroundthrottlingpolicy) | Change the default background throttling behaviour. ## Platform-specific - **Linux / Windows / Android**: Unsupported. Workarounds like a pending WebLock transaction might suffice. - **iOS**: Supported since version 17.0+. - **macOS**: Supported since version 14.0+. see [https://github.com/tauri-apps/tauri/issues/5250#issuecomment-2569380578](https://github.com/tauri-apps/tauri/issues/5250#issuecomment-2569380578) **Since** 2.3.0 | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L3022](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L3022) |
| `center?` | `boolean` | Show window in the center of the screen.. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2832](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2832) |
| `closable?` | `boolean` | Whether the window’s native close button is enabled or not. Defaults to `true`. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2963](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2963) |
| `contentProtected?` | `boolean` | Prevents the window contents from being captured by other apps. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2899](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2899) |
| `createdByActivityName?` | `string` | The name of the Android activity that is creating this webview window. This is important to determine which stack the activity will belong to. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L3063](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L3063) |
| `decorations?` | `boolean` | Whether the window should have borders and bars or not. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2893](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2893) |
| `disableInputAccessoryView?` | `boolean` | Allows disabling the input accessory view on iOS. The accessory view is the view that appears above the keyboard when a text input element is focused. It usually displays a view with “Done”, “Next” buttons. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L3038](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L3038) |
| `focus?` | `boolean` | Whether the window will be initially focused or not. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2877](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2877) |
| `focusable?` | `boolean` | Whether the window can be focused or not. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2879](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2879) |
| `fullscreen?` | `boolean` | Whether the window is in fullscreen mode or not. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2875](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2875) |
| `height?` | `number` | The initial height in logical pixels. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2846](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2846) |
| `hiddenTitle?` | `boolean` | If `true`, sets the window title to be hidden on macOS. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2944](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2944) |
| `javascriptDisabled?` | `boolean` | Whether we should disable JavaScript code execution on the webview or not. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L3026](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L3026) |
| `maxHeight?` | `number` | The maximum height in logical pixels. Only applies if `maxWidth` is also set. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2854](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2854) |
| `maximizable?` | `boolean` | Whether the window’s native maximize button is enabled or not. Defaults to `true`. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2955](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2955) |
| `maximized?` | `boolean` | Whether the window should be maximized upon creation or not. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2889](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2889) |
| `maxWidth?` | `number` | The maximum width in logical pixels. Only applies if `maxHeight` is also set. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2852](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2852) |
| `minHeight?` | `number` | The minimum height in logical pixels. Only applies if `minWidth` is also set. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2850](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2850) |
| `minimizable?` | `boolean` | Whether the window’s native minimize button is enabled or not. Defaults to `true`. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2959](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2959) |
| `minWidth?` | `number` | The minimum width in logical pixels. Only applies if `minHeight` is also set. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2848](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2848) |
| `noRedirectionBitmap?` | `boolean` | This sets `WS_EX_NOREDIRECTIONBITMAP`. This can avoid the white flash that may appear before the webview content is rendered when using a transparent window. **Windows only**. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2908](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2908) |
| `parent?` | \| `string` \| [`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window) \| [`WebviewWindow`](https://v2.tauri.app/reference/javascript/api/namespacewebviewwindow/#webviewwindow) | Sets a parent to the window to be created. Can be either a [`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window) or a label of the window. Platform-specific - **Windows**: This sets the passed parent as an owner window to the window to be created. From [MSDN owned windows docs](https://docs.microsoft.com/en-us/windows/win32/winmsg/window-features#owned-windows): - An owned window is always above its owner in the z-order. - The system automatically destroys an owned window when its owner is destroyed. - An owned window is hidden when its owner is minimized. - **Linux**: This makes the new window transient for parent, see [https://docs.gtk.org/gtk3/method.Window.set\_transient\_for.html](https://docs.gtk.org/gtk3/method.Window.set_transient_for.html) - **macOS**: This adds the window as a child of parent, see [https://developer.apple.com/documentation/appkit/nswindow/1419152-addchildwindow?language=objc](https://developer.apple.com/documentation/appkit/nswindow/1419152-addchildwindow?language=objc) | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2977](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2977) |
| `preventOverflow?` | \| `boolean` \| [`PreventOverflowMargin`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#preventoverflowmargin) | Prevent the window from overflowing the working area (e.g. monitor size - taskbar size) on creation, which means the window size will be limited to `monitor size - taskbar size` Can either be set to `true` or to a [PreventOverflowMargin](https://v2.tauri.app/reference/javascript/api/namespacewindow/#preventoverflowmargin) object to set an additional margin that should be considered to determine the working area (in this case the window size will be limited to `monitor size - taskbar size - margin`) **NOTE**: The overflow check is only performed on window creation, resizes can still overflow Platform-specific - **iOS / Android:** Unsupported. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2869](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2869) |
| `requestedBySceneIdentifier?` | `string` | Sets the identifier of the UIScene that is requesting the creation of this new scene, establishing a relationship between the two scenes. By default the system uses the foreground scene. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L3070](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L3070) |
| `resizable?` | `boolean` | Whether the window is resizable or not. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2871](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2871) |
| `scrollBarStyle?` | [`ScrollBarStyle`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#scrollbarstyle) | Specifies the native scrollbar style to use with the webview. CSS styles that modify the scrollbar are applied on top of the native appearance configured here. Defaults to `default`, which is the browser default. ## Platform-specific - **Windows**: - `fluentOverlay` requires WebView2 Runtime version 125.0.2535.41 or higher, and does nothing on older versions. - This option must be given the same value for all webviews. - **Linux / Android / iOS / macOS**: Unsupported. Only supports `Default` and performs no operation. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L3053](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L3053) |
| `shadow?` | `boolean` | Whether or not the window has shadow. Platform-specific - **Windows:** - `false` has no effect on decorated window, shadows are always ON. - `true` will make undecorated window have a 1px white border, and on Windows 11, it will have a rounded corners. - **Linux:** Unsupported. **Since** 2.0.0 | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2922](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2922) |
| `skipTaskbar?` | `boolean` | Whether or not the window icon should be added to the taskbar. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2901](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2901) |
| `tabbingIdentifier?` | `string` | Defines the window [tabbing identifier](https://developer.apple.com/documentation/appkit/nswindow/1644704-tabbingidentifier) on macOS. Windows with the same tabbing identifier will be grouped together. If the tabbing identifier is not set, automatic tabbing will be disabled. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2951](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2951) |
| `theme?` | [`Theme`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#theme-2) | The initial window theme. Defaults to the system theme. Only implemented on Windows and macOS 10.14+. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2928](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2928) |
| `title?` | `string` | Window title. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2873](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2873) |
| `titleBarStyle?` | [`TitleBarStyle`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#titlebarstyle-1) | The style of the macOS title bar. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2932](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2932) |
| `trafficLightPosition?` | [`LogicalPosition`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#logicalposition) | The position of the window controls on macOS. Requires `titleBarStyle: 'overlay'` and `decorations: true`. **Since** 2.4.0 | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2940](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2940) |
| `transparent?` | `boolean` | Whether the window is transparent or not. Note that on `macOS` this requires the `macos-private-api` feature flag, enabled under `tauri.conf.json > app > macOSPrivateApi`. WARNING: Using private APIs on `macOS` prevents your application from being accepted to the `App Store`. On Windows, using `noRedirectionBitmap` can help avoid a white flash when creating a transparent window. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2887](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2887) |
| `visible?` | `boolean` | Whether the window should be immediately visible upon creation or not. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2891](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2891) |
| `visibleOnAllWorkspaces?` | `boolean` | Whether the window should be visible on all workspaces or virtual desktops. Platform-specific - **Windows / iOS / Android:** Unsupported. **Since** 2.0.0 | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2986](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2986) |
| `width?` | `number` | The initial width in logical pixels. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2844](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2844) |
| `windowEffects?` | [`Effects`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#effects) | Window effects. Requires the window to be transparent. Platform-specific: - **Windows**: If using decorations or shadows, you may want to try this workaround [https://github.com/tauri-apps/tao/issues/72#issuecomment-975607891](https://github.com/tauri-apps/tao/issues/72#issuecomment-975607891) - **Linux**: Unsupported | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2997](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2997) |
| `x?` | `number` | The initial horizontal position in logical pixels, measured from the left edge of the screen. Only applies if `y` is also set. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2837](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2837) |
| `y?` | `number` | The initial vertical position in logical pixels, measured from the top edge of the screen. Only applies if `x` is also set. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2842](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L2842) |

* * *

### WindowSizeConstraints

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L284](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L284)

Inner size constraints for a window, see [Window.setSizeConstraints](https://v2.tauri.app/reference/javascript/api/namespacewindow/#setsizeconstraints).

Unlike [Window.setMinSize](https://v2.tauri.app/reference/javascript/api/namespacewindow/#setminsize) and [Window.setMaxSize](https://v2.tauri.app/reference/javascript/api/namespacewindow/#setmaxsize), each dimension is independent: you can constrain only the width and leave the height free.

All values are in **logical pixels**. Leave a field out (or set it to `undefined`) to remove that constraint.

#### Example

```typescript
import { getCurrentWindow } from '@tauri-apps/api/window';
// at least 300 logical pixels wide, height unconstrained
await getCurrentWindow().setSizeConstraints({ minWidth: 300 });
```

#### Since

2.0.0

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `maxHeight?` | `number` | The maximum height, in logical pixels. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L292](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L292) |
| `maxWidth?` | `number` | The maximum width, in logical pixels. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L290](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L290) |
| `minHeight?` | `number` | The minimum height, in logical pixels. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L288](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L288) |
| `minWidth?` | `number` | The minimum width, in logical pixels. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L286](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L286) |

## Type Aliases

### CursorIcon

```ts
type CursorIcon =
  | "default"
  | "crosshair"
  | "hand"
  | "arrow"
  | "move"
  | "text"
  | "wait"
  | "help"
  | "progress"
  | "notAllowed"
  | "contextMenu"
  | "cell"
  | "verticalText"
  | "alias"
  | "copy"
  | "noDrop"
  | "grab"
  | "grabbing"
  | "allScroll"
  | "zoomIn"
  | "zoomOut"
  | "eResize"
  | "nResize"
  | "neResize"
  | "nwResize"
  | "sResize"
  | "seResize"
  | "swResize"
  | "wResize"
  | "ewResize"
  | "nsResize"
  | "neswResize"
  | "nwseResize"
  | "colResize"
  | "rowResize";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L197](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L197)

The cursor shape to display over a window, see [Window.setCursorIcon](https://v2.tauri.app/reference/javascript/api/namespacewindow/#setcursoricon).

The names mirror the CSS `cursor` keywords in camelCase (e.g. `notAllowed` for `not-allowed`, `eResize` for `e-resize`). Support varies per platform and window manager; unsupported values fall back to the default arrow.

* * *

### Theme

```ts
type Theme = "light" | "dark";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L101](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L101)

The light or dark appearance of a window or of the system.

* * *

### TitleBarStyle

```ts
type TitleBarStyle = "visible" | "transparent" | "overlay";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L111](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L111)

The style of the window title bar. **macOS only**

-   `visible`: the standard title bar.
-   `transparent`: the title bar is transparent but the traffic lights stay in place.
-   `overlay`: the content extends under a transparent title bar, leaving only the traffic lights visible.

## Functions

### availableMonitors()

```ts
function availableMonitors(): Promise<Monitor[]>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L3149](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L3149)

Returns the list of all the monitors available on the system.

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`Monitor`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#monitor)\[\]>

#### Example

```typescript
import { availableMonitors } from '@tauri-apps/api/window';
const monitors = await availableMonitors();
```

#### Since

1.0.0

* * *

### currentMonitor()

```ts
function currentMonitor(): Promise<Monitor | null>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L3099](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L3099)

Returns the monitor on which the window currently resides. Returns `null` if current monitor can’t be detected.

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`Monitor`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#monitor) | `null`\>

#### Example

```typescript
import { currentMonitor } from '@tauri-apps/api/window';
const monitor = await currentMonitor();
```

#### Since

1.0.0

* * *

### cursorPosition()

```ts
function cursorPosition(): Promise<PhysicalPosition>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L3179](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L3179)

Get the cursor position relative to the top-left hand corner of the desktop.

Note that the top-left hand corner of the desktop is not necessarily the same as the screen. If the user uses a desktop with multiple monitors, the top-left hand corner of the desktop is the top-left hand corner of the main monitor on Windows and macOS or the top-left of the leftmost monitor on X11.

The coordinates can be negative if the top-left hand corner of the window is outside of the visible screen region.

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`PhysicalPosition`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#physicalposition)\>

The cursor position, in physical pixels.

#### Example

```typescript
import { cursorPosition } from '@tauri-apps/api/window';
const position = await cursorPosition();
console.log(position.x, position.y);
```

#### Remarks

Uses the `core:window:allow-cursor-position` permission, which is part of `core:window:default`.

#### Since

2.0.0

* * *

### getAllWindows()

```ts
function getAllWindows(): Promise<Window[]>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L331](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L331)

Gets a list of instances of `Window` for all available windows.

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window)\[\]>

#### Remarks

Uses the `core:window:allow-get-all-windows` permission, which is part of `core:window:default`.

#### Since

1.0.0

* * *

### getCurrentWindow()

```ts
function getCurrentWindow(): Window;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L316](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L316)

Get an instance of `Window` for the current window.

#### Returns

[`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window)

#### Since

1.0.0

* * *

### monitorFromPoint()

```ts
function monitorFromPoint(x, y): Promise<Monitor | null>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L3132](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L3132)

Returns the monitor that contains the given point. Returns `null` if can’t find any.

#### Parameters

| Parameter | Type |
| --- | --- |
| `x` | `number` |
| `y` | `number` |

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`Monitor`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#monitor) | `null`\>

#### Example

```typescript
import { monitorFromPoint } from '@tauri-apps/api/window';
const monitor = await monitorFromPoint(100.0, 200.0);
```

#### Since

1.0.0

* * *

### primaryMonitor()

```ts
function primaryMonitor(): Promise<Monitor | null>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L3116](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/window.ts#L3116)

Returns the primary monitor of the system. Returns `null` if it can’t identify any monitor as a primary one.

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`Monitor`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#monitor) | `null`\>

#### Example

```typescript
import { primaryMonitor } from '@tauri-apps/api/window';
const monitor = await primaryMonitor();
```

#### Since

1.0.0

## References

### Color

Re-exports [Color](https://v2.tauri.app/reference/javascript/api/namespacewebview/#color)

* * *

### DragDropEvent

Re-exports [DragDropEvent](https://v2.tauri.app/reference/javascript/api/namespacewebview/#dragdropevent)

* * *

### LogicalPosition

Re-exports [LogicalPosition](https://v2.tauri.app/reference/javascript/api/namespacedpi/#logicalposition)

* * *

### LogicalSize

Re-exports [LogicalSize](https://v2.tauri.app/reference/javascript/api/namespacedpi/#logicalsize)

* * *

### PhysicalPosition

Re-exports [PhysicalPosition](https://v2.tauri.app/reference/javascript/api/namespacedpi/#physicalposition)

* * *

### PhysicalSize

Re-exports [PhysicalSize](https://v2.tauri.app/reference/javascript/api/namespacedpi/#physicalsize)
