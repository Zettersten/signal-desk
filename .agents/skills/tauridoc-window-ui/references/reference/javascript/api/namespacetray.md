# tray

Source: https://v2.tauri.app/reference/javascript/api/namespacetray/

Create and manipulate system tray (menu bar / notification area) icons.

Tray icons are created with [`TrayIcon.new`](https://v2.tauri.app/reference/javascript/api/namespacetray/#new) and live on the Rust side, the frontend only holds a handle to them.

This package is also accessible with `window.__TAURI__.tray` when [`app.withGlobalTauri`](https://v2.tauri.app/reference/config/#withglobaltauri) in `tauri.conf.json` is set to `true`.

## Remarks

All commands used by this module are part of the `core:tray:default` permission set, which is enabled by default, so no extra capability configuration is needed. Loading an icon from a path or from bytes additionally requires the `image-png` / `image-ico` Cargo features of the `tauri` crate.

## Classes

### TrayIcon

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L182](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L182)

Tray icon class and associated methods. This type constructor is private, instead, you should use the static method [`TrayIcon.new`](https://v2.tauri.app/reference/javascript/api/namespacetray/#new).

#### Warning

Unlike Rust, javascript does not have any way to run cleanup code when an object is being removed by garbage collection, but this tray icon will be cleaned up when the tauri app exists, however if you want to cleanup this object early, you need to call [`TrayIcon.close`](https://v2.tauri.app/reference/javascript/api/namespacecore/#close).

#### Example

```ts
import { TrayIcon } from '@tauri-apps/api/tray';
const tray = await TrayIcon.new({ tooltip: 'awesome tray tooltip' });
await tray.setTooltip('new tooltip');
```

#### Extends

-   [`Resource`](https://v2.tauri.app/reference/javascript/api/namespacecore/#resource)

#### Properties

| Property | Modifier | Type | Description | Defined in |
| --- | --- | --- | --- | --- |
| `id` | `public` | `string` | The id associated with this tray icon. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L184](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L184) |

#### Accessors

##### rid

###### Get Signature

```ts
get rid(): number;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/core.ts#L547](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/core.ts#L547)

###### Returns

`number`

###### Inherited from

[`Resource`](https://v2.tauri.app/reference/javascript/api/namespacecore/#resource).[`rid`](https://v2.tauri.app/reference/javascript/api/namespacecore/#rid)

#### Methods

##### \[asyncDispose\]()

```ts
asyncDispose: Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/core.ts#L568](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/core.ts#L568)

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

###### Inherited from

[`Resource`](https://v2.tauri.app/reference/javascript/api/namespacecore/#resource).[`[asyncDispose]`](https://v2.tauri.app/reference/javascript/api/namespacecore/#asyncdispose)

##### close()

```ts
close(): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/core.ts#L562](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/core.ts#L562)

Destroys and cleans up this resource from memory. **You should not call any method on this object anymore and should drop any reference to it.**

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

###### Remarks

Uses the `core:resources:allow-close` permission, which is part of the `core:resources:default` permission set enabled by default.

###### Inherited from

[`Resource`](https://v2.tauri.app/reference/javascript/api/namespacecore/#resource).[`close`](https://v2.tauri.app/reference/javascript/api/namespacecore/#close)

##### setIcon()

```ts
setIcon(icon): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L299](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L299)

Sets a new tray icon. If `null` is provided, it will remove the icon.

Note that you may need the `image-ico` or `image-png` Cargo features to use this API. To enable it, change your Cargo.toml file:

```toml
[dependencies]
tauri = { version = "...", features = ["...", "image-png"] }
```

###### Parameters

| Parameter | Type |
| --- | --- |
| `icon` | [`JsImage`](https://v2.tauri.app/reference/javascript/api/namespaceimage/#jsimage) \| `null` |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

###### Example

```typescript
import { Image } from '@tauri-apps/api/image';
await tray.setIcon(await Image.fromPath('icons/active.png'));
// remove the icon
await tray.setIcon(null);
```

##### setIconAsTemplate()

```ts
setIconAsTemplate(asTemplate): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L405](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L405)

Sets the current icon as a [template](https://developer.apple.com/documentation/appkit/nsimage/1520017-template?language=objc). **macOS only**

A template image is recolored by the system so it matches the menu bar appearance in light and dark mode.

###### Parameters

| Parameter | Type |
| --- | --- |
| `asTemplate` | `boolean` |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

###### Example

```typescript
await tray.setIconAsTemplate(true);
```

##### setIconWithAsTemplate()

```ts
setIconWithAsTemplate(icon, asTemplate): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L432](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L432)

Sets a new tray icon and template status atomically. **macOS only**.

Note that you may need the `image-ico` or `image-png` Cargo features to use this API. To enable it, change your Cargo.toml file:

```toml
[dependencies]
tauri = { version = "...", features = ["...", "image-png"] }
```

Prefer this over calling [`TrayIcon.setIcon`](https://v2.tauri.app/reference/javascript/api/namespacetray/#seticon) and [`TrayIcon.setIconAsTemplate`](https://v2.tauri.app/reference/javascript/api/namespacetray/#seticonastemplate) in sequence, which can briefly show the new icon with the previous template setting.

###### Parameters

| Parameter | Type |
| --- | --- |
| `icon` | [`JsImage`](https://v2.tauri.app/reference/javascript/api/namespaceimage/#jsimage) \| `null` |
| `asTemplate` | `boolean` |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

###### Example

```typescript
import { Image } from '@tauri-apps/api/image';
await tray.setIconWithAsTemplate(await Image.fromPath('icons/active.png'), true);
```

##### setMenu()

```ts
setMenu(menu): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L321](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L321)

Sets a new tray menu.

Platform-specific:

-   **Linux**: once a menu is set it cannot be removed so `null` has no effect

###### Parameters

| Parameter | Type |
| --- | --- |
| `menu` | \| [`Submenu`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#submenu) \| [`Menu`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#menu) \| `null` |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

###### Example

```typescript
import { Menu } from '@tauri-apps/api/menu';
const menu = await Menu.new({ items: [{ id: 'quit', text: 'Quit' }] });
await tray.setMenu(menu);
```

##### ~setMenuOnLeftClick()~

```ts
setMenuOnLeftClick(onLeft): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L461](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L461)

Disable or enable showing the tray menu on left click.

Platform-specific:

-   **Linux**: Unsupported.

###### Parameters

| Parameter | Type |
| --- | --- |
| `onLeft` | `boolean` |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

###### Deprecated

use [`TrayIcon.setShowMenuOnLeftClick`](https://v2.tauri.app/reference/javascript/api/namespacetray/#setshowmenuonleftclick) instead.

###### Example

```typescript
await tray.setShowMenuOnLeftClick(false);
```

##### setShowMenuOnLeftClick()

```ts
setShowMenuOnLeftClick(onLeft): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L486](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L486)

Disable or enable showing the tray menu on left click.

Platform-specific:

-   **Linux**: Unsupported.

Disable it to handle left clicks yourself through the [`TrayIconOptions.action`](https://v2.tauri.app/reference/javascript/api/namespacetray/#action) handler while still showing the menu on right click.

###### Parameters

| Parameter | Type |
| --- | --- |
| `onLeft` | `boolean` |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

###### Example

```typescript
await tray.setShowMenuOnLeftClick(false);
```

###### Since

2.2.0

##### setTempDirPath()

```ts
setTempDirPath(path): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L390](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L390)

Sets the tray icon temp dir path. **Linux only**.

On Linux, we need to write the icon to the disk and usually it will be `$XDG_RUNTIME_DIR/tray-icon` or `$TEMP/tray-icon`.

###### Parameters

| Parameter | Type |
| --- | --- |
| `path` | `string` \| `null` |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

###### Example

```typescript
import { appCacheDir } from '@tauri-apps/api/path';
await tray.setTempDirPath(await appCacheDir());
```

##### setTitle()

```ts
setTitle(title): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L362](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L362)

Sets the title shown next to this tray icon.

###### Parameters

| Parameter | Type |
| --- | --- |
| `title` | `string` \| `null` |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

###### Example

```typescript
await tray.setTitle('42');
```

Platform-specific:

-   **Linux:** The title will not be shown unless there is an icon as well. The title is useful for numerical and other frequently updated information. In general, it shouldn’t be shown unless a user requests it as it can take up a significant amount of space on the user’s panel. This may not be shown in all visualizations.
-   **Windows:** Unsupported

##### setTooltip()

```ts
setTooltip(tooltip): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L341](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L341)

Sets the tooltip for this tray icon, shown when the cursor hovers it.

Platform-specific:

-   **Linux:** Unsupported

###### Parameters

| Parameter | Type |
| --- | --- |
| `tooltip` | `string` \| `null` |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

###### Example

```typescript
await tray.setTooltip('3 unread messages');
```

##### setVisible()

```ts
setVisible(visible): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L374](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L374)

Show or hide this tray icon.

###### Parameters

| Parameter | Type |
| --- | --- |
| `visible` | `boolean` |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

###### Example

```typescript
await tray.setVisible(false);
```

##### getById()

```ts
static getById(id): Promise<TrayIcon | null>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L206](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L206)

Gets a tray icon using the provided id.

Use it to get a handle from the frontend to a tray icon that was created on the Rust side with an explicit id.

###### Parameters

| Parameter | Type |
| --- | --- |
| `id` | `string` |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`TrayIcon`](https://v2.tauri.app/reference/javascript/api/namespacetray/#trayicon) | `null`\>

The tray icon, or `null` if no tray icon with that id exists.

###### Example

```typescript
import { TrayIcon } from '@tauri-apps/api/tray';
const tray = await TrayIcon.getById('main-tray');
await tray?.setTooltip('still here');
```

##### new()

```ts
static new(options?): Promise<TrayIcon>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L259](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L259)

Creates a new [`TrayIcon`](https://v2.tauri.app/reference/javascript/api/namespacetray/#trayicon)

Platform-specific:

-   **Linux:** Sometimes the icon won’t be visible unless a menu is set. Setting an empty [`Menu`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#menu) is enough.

###### Parameters

| Parameter | Type |
| --- | --- |
| `options?` | [`TrayIconOptions`](https://v2.tauri.app/reference/javascript/api/namespacetray/#trayiconoptions) |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`TrayIcon`](https://v2.tauri.app/reference/javascript/api/namespacetray/#trayicon)\>

###### Example

```typescript
import { TrayIcon } from '@tauri-apps/api/tray';
import { Menu } from '@tauri-apps/api/menu';
import { defaultWindowIcon } from '@tauri-apps/api/app';


const menu = await Menu.new({
  items: [{ id: 'quit', text: 'Quit', action: () => console.log('quit') }]
});


const tray = await TrayIcon.new({
  id: 'main-tray',
  icon: (await defaultWindowIcon()) ?? undefined,
  menu,
  tooltip: 'My app',
  action: (event) => {
    if (event.type === 'Click') {
      console.log('tray clicked with', event.button);
    }
  }
});
```

##### removeById()

```ts
static removeById(id): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L224](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L224)

Removes a tray icon using the provided id from tauri’s internal state.

Note that this may cause the tray icon to disappear if it wasn’t cloned somewhere else or referenced by JS.

###### Parameters

| Parameter | Type |
| --- | --- |
| `id` | `string` |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

###### Example

```typescript
import { TrayIcon } from '@tauri-apps/api/tray';
await TrayIcon.removeById('main-tray');
```

## Interfaces

### TrayIconOptions

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L98](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L98)

[\`TrayIcon\`](https://v2.tauri.app/reference/javascript/api/namespacetray/#new) creation options

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `action?` | (`event`) => `void` | A handler for an event on the tray icon. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L161](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L161) |
| `icon?` | [`JsImage`](https://v2.tauri.app/reference/javascript/api/namespaceimage/#jsimage) | The tray icon which could be icon bytes or path to the icon file. Note that you may need the `image-ico` or `image-png` Cargo features to use this API. To enable it, change your Cargo.toml file: `[dependencies] tauri = { version = "...", features = ["...", "image-png"] }` | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L113](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L113) |
| `iconAsTemplate?` | `boolean` | Use the icon as a [template](https://developer.apple.com/documentation/appkit/nsimage/1520017-template?language=objc). **macOS only**. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L139](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L139) |
| `id?` | `string` | The tray icon id. If undefined, a random one will be assigned | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L100](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L100) |
| `menu?` | \| [`Submenu`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#submenu) \| [`Menu`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#menu) | The tray icon menu | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L102](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L102) |
| ~`menuOnLeftClick?`~ | `boolean` | Whether to show the tray menu on left click or not, default is `true`. Platform-specific: - **Linux**: Unsupported. **Deprecated** use [`TrayIconOptions.showMenuOnLeftClick`](https://v2.tauri.app/reference/javascript/api/namespacetray/#showmenuonleftclick) instead. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L149](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L149) |
| `showMenuOnLeftClick?` | `boolean` | Whether to show the tray menu on left click or not, default is `true`. Platform-specific: - **Linux**: Unsupported. **Since** 2.2.0 | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L159](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L159) |
| `tempDirPath?` | `string` | The tray icon temp dir path. **Linux only**. On Linux, we need to write the icon to the disk and usually it will be `$XDG_RUNTIME_DIR/tray-icon` or `$TEMP/tray-icon`. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L135](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L135) |
| `title?` | `string` | The tray title Platform-specific - **Linux:** The title will not be shown unless there is an icon as well. The title is useful for numerical and other frequently updated information. In general, it shouldn’t be shown unless a user requests it as it can take up a significant amount of space on the user’s panel. This may not be shown in all visualizations. - **Windows:** Unsupported. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L128](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L128) |
| `tooltip?` | `string` | The tray icon tooltip | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L115](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L115) |

## Type Aliases

### MouseButton

```ts
type MouseButton = "Left" | "Right" | "Middle";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L30](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L30)

The mouse button that triggered a tray icon event.

* * *

### MouseButtonState

```ts
type MouseButtonState = "Up" | "Down";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L27](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L27)

Whether the mouse button was pressed (`Down`) or released (`Up`).

* * *

### TrayIconClickEvent

```ts
type TrayIconClickEvent = object;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L64](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L64)

The extra fields of the `Click` and `DoubleClick` [`TrayIconEvent`](https://v2.tauri.app/reference/javascript/api/namespacetray/#trayiconevent) variants.

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `button` | [`MouseButton`](https://v2.tauri.app/reference/javascript/api/namespacetray/#mousebutton) | Mouse button that triggered this event. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L66](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L66) |
| `buttonState` | [`MouseButtonState`](https://v2.tauri.app/reference/javascript/api/namespacetray/#mousebuttonstate) | Mouse button state when this event was triggered. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L68](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L68) |

* * *

### TrayIconEvent

```ts
type TrayIconEvent =
  | TrayIconEventBase<"Click"> & TrayIconClickEvent
  | TrayIconEventBase<"DoubleClick"> & Omit<TrayIconClickEvent, "buttonState">
  | TrayIconEventBase<"Enter">
  | TrayIconEventBase<"Move">
| TrayIconEventBase<"Leave">;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L79](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L79)

Describes a tray icon event.

Platform-specific:

-   **Linux**: Unsupported. The event is not emitted even though the icon is shown, the icon will still show a context menu on right click.

* * *

### TrayIconEventBase

```ts
type TrayIconEventBase<T> = object;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L49](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L49)

The fields shared by every [`TrayIconEvent`](https://v2.tauri.app/reference/javascript/api/namespacetray/#trayiconevent).

#### Type Parameters

| Type Parameter |
| --- |
| `T` _extends_ [`TrayIconEventType`](https://v2.tauri.app/reference/javascript/api/namespacetray/#trayiconeventtype) |

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `id` | `string` | Id of the tray icon which triggered this event. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L53](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L53) |
| `position` | [`PhysicalPosition`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#physicalposition) | Physical position of the click the triggered this event. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L55](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L55) |
| `rect` | `object` | Position and size of the tray icon. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L57](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L57) |
| `rect.position` | [`PhysicalPosition`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#physicalposition) | \- | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L58](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L58) |
| `rect.size` | [`PhysicalSize`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#physicalsize) | \- | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L59](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L59) |
| `type` | `T` | The tray icon event type | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L51](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L51) |

* * *

### TrayIconEventType

```ts
type TrayIconEventType = "Click" | "DoubleClick" | "Enter" | "Move" | "Leave";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L41](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/tray.ts#L41)

The kind of a [`TrayIconEvent`](https://v2.tauri.app/reference/javascript/api/namespacetray/#trayiconevent).

-   `Click`: a mouse button was pressed or released over the icon.
-   `DoubleClick`: the icon was double clicked.
-   `Enter`: the cursor entered the icon area.
-   `Move`: the cursor moved inside the icon area.
-   `Leave`: the cursor left the icon area.
