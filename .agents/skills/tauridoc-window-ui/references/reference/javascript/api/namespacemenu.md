# menu

Source: https://v2.tauri.app/reference/javascript/api/namespacemenu/

Build native application, window and context menus.

A [`Menu`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#menu) holds items ([`MenuItem`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#menuitem), [`CheckMenuItem`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#checkmenuitem), [`IconMenuItem`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#iconmenuitem), [`PredefinedMenuItem`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#predefinedmenuitem)) and [`Submenu`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#submenu)s. Use `Menu.setAsAppMenu()` for the macOS application menu, `Menu.setAsWindowMenu()` for the Windows/Linux window menu bar, or `Menu.popup()` for a context menu.

Menus live on the Rust side, the frontend only holds handles to them, so keep a reference to a menu for as long as it is in use.

This package is also accessible with `window.__TAURI__.menu` when [`app.withGlobalTauri`](https://v2.tauri.app/reference/config/#withglobaltauri) in `tauri.conf.json` is set to `true`.

## Remarks

All commands used by this module are part of the `core:menu:default` permission set, which is enabled by default, so no extra capability configuration is needed. Menu item icons additionally require the `image-png` / `image-ico` Cargo features of the `tauri` crate.

## Enumerations

### NativeIcon

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L17](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L17)

A native Icon to be used for the menu item

Platform-specific:

-   **Windows / Linux**: Unsupported.

#### Enumeration Members

##### Add

```ts
Add: "Add";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L19](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L19)

An add item template image.

##### Advanced

```ts
Advanced: "Advanced";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L21](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L21)

Advanced preferences toolbar icon for the preferences window.

##### Bluetooth

```ts
Bluetooth: "Bluetooth";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L23](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L23)

A Bluetooth template image.

##### Bookmarks

```ts
Bookmarks: "Bookmarks";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L25](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L25)

Bookmarks image suitable for a template.

##### Caution

```ts
Caution: "Caution";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L27](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L27)

A caution image.

##### ColorPanel

```ts
ColorPanel: "ColorPanel";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L29](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L29)

A color panel toolbar icon.

##### ColumnView

```ts
ColumnView: "ColumnView";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L31](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L31)

A column view mode template image.

##### Computer

```ts
Computer: "Computer";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L33](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L33)

A computer icon.

##### EnterFullScreen

```ts
EnterFullScreen: "EnterFullScreen";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L35](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L35)

An enter full-screen mode template image.

##### Everyone

```ts
Everyone: "Everyone";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L37](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L37)

Permissions for all users.

##### ExitFullScreen

```ts
ExitFullScreen: "ExitFullScreen";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L39](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L39)

An exit full-screen mode template image.

##### FlowView

```ts
FlowView: "FlowView";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L41](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L41)

A cover flow view mode template image.

##### Folder

```ts
Folder: "Folder";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L43](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L43)

A folder image.

##### FolderBurnable

```ts
FolderBurnable: "FolderBurnable";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L45](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L45)

A burnable folder icon.

##### FolderSmart

```ts
FolderSmart: "FolderSmart";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L47](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L47)

A smart folder icon.

##### FollowLinkFreestanding

```ts
FollowLinkFreestanding: "FollowLinkFreestanding";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L49](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L49)

A link template image.

##### FontPanel

```ts
FontPanel: "FontPanel";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L51](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L51)

A font panel toolbar icon.

##### GoLeft

```ts
GoLeft: "GoLeft";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L53](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L53)

A `go back` template image.

##### GoRight

```ts
GoRight: "GoRight";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L55](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L55)

A `go forward` template image.

##### Home

```ts
Home: "Home";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L57](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L57)

Home image suitable for a template.

##### IChatTheater

```ts
IChatTheater: "IChatTheater";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L59](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L59)

An iChat Theater template image.

##### IconView

```ts
IconView: "IconView";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L61](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L61)

An icon view mode template image.

##### Info

```ts
Info: "Info";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L63](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L63)

An information toolbar icon.

##### InvalidDataFreestanding

```ts
InvalidDataFreestanding: "InvalidDataFreestanding";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L65](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L65)

A template image used to denote invalid data.

##### LeftFacingTriangle

```ts
LeftFacingTriangle: "LeftFacingTriangle";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L67](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L67)

A generic left-facing triangle template image.

##### ListView

```ts
ListView: "ListView";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L69](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L69)

A list view mode template image.

##### LockLocked

```ts
LockLocked: "LockLocked";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L71](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L71)

A locked padlock template image.

##### LockUnlocked

```ts
LockUnlocked: "LockUnlocked";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L73](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L73)

An unlocked padlock template image.

##### MenuMixedState

```ts
MenuMixedState: "MenuMixedState";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L75](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L75)

A horizontal dash, for use in menus.

##### MenuOnState

```ts
MenuOnState: "MenuOnState";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L77](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L77)

A check mark template image, for use in menus.

##### MobileMe

```ts
MobileMe: "MobileMe";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L79](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L79)

A MobileMe icon.

##### MultipleDocuments

```ts
MultipleDocuments: "MultipleDocuments";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L81](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L81)

A drag image for multiple items.

##### Network

```ts
Network: "Network";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L83](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L83)

A network icon.

##### Path

```ts
Path: "Path";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L85](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L85)

A path button template image.

##### PreferencesGeneral

```ts
PreferencesGeneral: "PreferencesGeneral";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L87](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L87)

General preferences toolbar icon for the preferences window.

##### QuickLook

```ts
QuickLook: "QuickLook";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L89](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L89)

A Quick Look template image.

##### Refresh

```ts
Refresh: "Refresh";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L93](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L93)

A refresh template image.

##### RefreshFreestanding

```ts
RefreshFreestanding: "RefreshFreestanding";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L91](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L91)

A refresh template image.

##### Remove

```ts
Remove: "Remove";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L95](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L95)

A remove item template image.

##### RevealFreestanding

```ts
RevealFreestanding: "RevealFreestanding";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L97](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L97)

A reveal contents template image.

##### RightFacingTriangle

```ts
RightFacingTriangle: "RightFacingTriangle";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L99](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L99)

A generic right-facing triangle template image.

##### Share

```ts
Share: "Share";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L101](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L101)

A share view template image.

##### Slideshow

```ts
Slideshow: "Slideshow";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L103](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L103)

A slideshow template image.

##### SmartBadge

```ts
SmartBadge: "SmartBadge";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L105](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L105)

A badge for a `smart` item.

##### StatusAvailable

```ts
StatusAvailable: "StatusAvailable";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L107](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L107)

Small green indicator, similar to iChat’s available image.

##### StatusNone

```ts
StatusNone: "StatusNone";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L109](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L109)

Small clear indicator.

##### StatusPartiallyAvailable

```ts
StatusPartiallyAvailable: "StatusPartiallyAvailable";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L111](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L111)

Small yellow indicator, similar to iChat’s idle image.

##### StatusUnavailable

```ts
StatusUnavailable: "StatusUnavailable";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L113](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L113)

Small red indicator, similar to iChat’s unavailable image.

##### StopProgress

```ts
StopProgress: "StopProgress";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L117](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L117)

A stop progress button template image.

##### StopProgressFreestanding

```ts
StopProgressFreestanding: "StopProgressFreestanding";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L115](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L115)

A stop progress template image.

##### TrashEmpty

```ts
TrashEmpty: "TrashEmpty";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L119](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L119)

An image of the empty trash can.

##### TrashFull

```ts
TrashFull: "TrashFull";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L121](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L121)

An image of the full trash can.

##### User

```ts
User: "User";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L123](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L123)

Permissions for a single user.

##### UserAccounts

```ts
UserAccounts: "UserAccounts";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L125](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L125)

User account toolbar icon for the preferences window.

##### UserGroup

```ts
UserGroup: "UserGroup";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L127](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L127)

Permissions for a group of users.

##### UserGuest

```ts
UserGuest: "UserGuest";
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L129](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L129)

Permissions for guests.

## Classes

### CheckMenuItem

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/checkMenuItem.ts#L20](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/checkMenuItem.ts#L20)

A check menu item inside a [`Menu`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#menu) or [`Submenu`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#submenu) and usually contains a text and a check mark or a similar toggle that corresponds to a checked and unchecked states.

#### Extends

-   `MenuItemBase`

#### Accessors

##### id

###### Get Signature

```ts
get id(): string;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/base.ts#L149](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/base.ts#L149)

The id of this item.

###### Returns

`string`

###### Inherited from

```ts
MenuItemBase.id
```

##### rid

###### Get Signature

```ts
get rid(): number;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/core.ts#L547](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/core.ts#L547)

###### Returns

`number`

###### Inherited from

```ts
MenuItemBase.rid
```

#### Methods

##### \[asyncDispose\]()

```ts
asyncDispose: Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/core.ts#L568](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/core.ts#L568)

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

###### Inherited from

```ts
MenuItemBase.[asyncDispose]
```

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

```ts
MenuItemBase.close
```

##### isChecked()

```ts
isChecked(): Promise<boolean>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/checkMenuItem.ts#L75](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/checkMenuItem.ts#L75)

Returns whether this check menu item is checked or not.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`boolean`\>

##### isEnabled()

```ts
isEnabled(): Promise<boolean>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/checkMenuItem.ts#L48](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/checkMenuItem.ts#L48)

Returns whether this check menu item is enabled or not.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`boolean`\>

##### setAccelerator()

```ts
setAccelerator(accelerator): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/checkMenuItem.ts#L66](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/checkMenuItem.ts#L66)

Sets the accelerator for this check menu item, or removes it when given `null`.

See [`MenuItemOptions.accelerator`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#accelerator-2) for the accepted format.

###### Parameters

| Parameter | Type |
| --- | --- |
| `accelerator` | `string` \| `null` |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

##### setChecked()

```ts
setChecked(checked): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/checkMenuItem.ts#L80](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/checkMenuItem.ts#L80)

Sets whether this check menu item is checked or not.

###### Parameters

| Parameter | Type |
| --- | --- |
| `checked` | `boolean` |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

##### setEnabled()

```ts
setEnabled(enabled): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/checkMenuItem.ts#L53](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/checkMenuItem.ts#L53)

Sets whether this check menu item is enabled or not.

###### Parameters

| Parameter | Type |
| --- | --- |
| `enabled` | `boolean` |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

##### setText()

```ts
setText(text): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/checkMenuItem.ts#L39](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/checkMenuItem.ts#L39)

Sets the text for this check menu item.

###### Parameters

| Parameter | Type |
| --- | --- |
| `text` | `string` |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

##### text()

```ts
text(): Promise<string>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/checkMenuItem.ts#L34](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/checkMenuItem.ts#L34)

Returns the text of this check menu item.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`string`\>

##### new()

```ts
static new(opts): Promise<CheckMenuItem>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/checkMenuItem.ts#L27](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/checkMenuItem.ts#L27)

Create a new check menu item.

###### Parameters

| Parameter | Type |
| --- | --- |
| `opts` | [`CheckMenuItemOptions`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#checkmenuitemoptions) |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`CheckMenuItem`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#checkmenuitem)\>

* * *

### IconMenuItem

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L151](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L151)

An icon menu item inside a [`Menu`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#menu) or [`Submenu`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#submenu) and usually contains an icon and a text.

#### Extends

-   `MenuItemBase`

#### Accessors

##### id

###### Get Signature

```ts
get id(): string;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/base.ts#L149](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/base.ts#L149)

The id of this item.

###### Returns

`string`

###### Inherited from

```ts
MenuItemBase.id
```

##### rid

###### Get Signature

```ts
get rid(): number;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/core.ts#L547](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/core.ts#L547)

###### Returns

`number`

###### Inherited from

```ts
MenuItemBase.rid
```

#### Methods

##### \[asyncDispose\]()

```ts
asyncDispose: Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/core.ts#L568](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/core.ts#L568)

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

###### Inherited from

```ts
MenuItemBase.[asyncDispose]
```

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

```ts
MenuItemBase.close
```

##### isEnabled()

```ts
isEnabled(): Promise<boolean>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L177](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L177)

Returns whether this icon menu item is enabled or not.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`boolean`\>

##### setAccelerator()

```ts
setAccelerator(accelerator): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L195](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L195)

Sets the accelerator for this icon menu item, or removes it when given `null`.

See [`MenuItemOptions.accelerator`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#accelerator-2) for the accepted format.

###### Parameters

| Parameter | Type |
| --- | --- |
| `accelerator` | `string` \| `null` |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

##### setEnabled()

```ts
setEnabled(enabled): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L182](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L182)

Sets whether this icon menu item is enabled or not.

###### Parameters

| Parameter | Type |
| --- | --- |
| `enabled` | `boolean` |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

##### setIcon()

```ts
setIcon(icon): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L204](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L204)

Sets an icon for this icon menu item

###### Parameters

| Parameter | Type |
| --- | --- |
| `icon` | [`MenuIcon`](https://v2.tauri.app/reference/javascript/api/namespaceimage/#menuicon) \| `null` |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

##### setText()

```ts
setText(text): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L168](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L168)

Sets the text for this icon menu item.

###### Parameters

| Parameter | Type |
| --- | --- |
| `text` | `string` |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

##### text()

```ts
text(): Promise<string>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L163](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L163)

Returns the text of this icon menu item.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`string`\>

##### new()

```ts
static new(opts): Promise<IconMenuItem>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L158](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L158)

Create a new icon menu item.

###### Parameters

| Parameter | Type |
| --- | --- |
| `opts` | [`IconMenuItemOptions`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#iconmenuitemoptions) |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`IconMenuItem`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#iconmenuitem)\>

* * *

### Menu

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menu.ts#L48](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menu.ts#L48)

A type that is either a menu bar on the window on Windows and Linux or as a global menu in the menubar on macOS.

Platform-specific:

-   **macOS**: if using [`Menu`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#menu) for the global menubar, it can only contain [`Submenu`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#submenu)s.

#### Extends

-   `MenuItemBase`

#### Accessors

##### id

###### Get Signature

```ts
get id(): string;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/base.ts#L149](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/base.ts#L149)

The id of this item.

###### Returns

`string`

###### Inherited from

```ts
MenuItemBase.id
```

##### rid

###### Get Signature

```ts
get rid(): number;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/core.ts#L547](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/core.ts#L547)

###### Returns

`number`

###### Inherited from

```ts
MenuItemBase.rid
```

#### Methods

##### \[asyncDispose\]()

```ts
asyncDispose: Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/core.ts#L568](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/core.ts#L568)

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

###### Inherited from

```ts
MenuItemBase.[asyncDispose]
```

##### append()

```ts
append<T>(items): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menu.ts#L117](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menu.ts#L117)

Add a menu item to the end of this menu.

Platform-specific:

-   **macOS:** Only [`Submenu`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#submenu)s can be added to a [`Menu`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#menu).

###### Type Parameters

| Type Parameter |
| --- |
| `T` _extends_ \| [`Submenu`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#submenu) \| [`MenuItem`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#menuitem) \| [`PredefinedMenuItem`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#predefinedmenuitem) \| [`CheckMenuItem`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#checkmenuitem) \| [`IconMenuItem`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#iconmenuitem) \| [`MenuItemOptions`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#menuitemoptions) \| [`SubmenuOptions`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#submenuoptions) \| [`IconMenuItemOptions`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#iconmenuitemoptions) \| [`PredefinedMenuItemOptions`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#predefinedmenuitemoptions) \| [`CheckMenuItemOptions`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#checkmenuitemoptions) |

###### Parameters

| Parameter | Type |
| --- | --- |
| `items` | `T` \| `T`\[\] |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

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

```ts
MenuItemBase.close
```

##### get()

```ts
get(id): Promise<
  | Submenu
  | MenuItem
  | PredefinedMenuItem
  | CheckMenuItem
  | IconMenuItem
| null>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menu.ts#L240](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menu.ts#L240)

Retrieves the menu item matching the given identifier.

###### Parameters

| Parameter | Type |
| --- | --- |
| `id` | `string` |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)< | [`Submenu`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#submenu) | [`MenuItem`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#menuitem) | [`PredefinedMenuItem`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#predefinedmenuitem) | [`CheckMenuItem`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#checkmenuitem) | [`IconMenuItem`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#iconmenuitem) | `null`\>

##### insert()

```ts
insert<T>(items, position): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menu.ts#L175](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menu.ts#L175)

Add a menu item to the specified position in this menu.

Platform-specific:

-   **macOS:** Only [`Submenu`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#submenu)s can be added to a [`Menu`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#menu).

###### Type Parameters

| Type Parameter |
| --- |
| `T` _extends_ \| [`Submenu`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#submenu) \| [`MenuItem`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#menuitem) \| [`PredefinedMenuItem`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#predefinedmenuitem) \| [`CheckMenuItem`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#checkmenuitem) \| [`IconMenuItem`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#iconmenuitem) \| [`MenuItemOptions`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#menuitemoptions) \| [`SubmenuOptions`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#submenuoptions) \| [`IconMenuItemOptions`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#iconmenuitemoptions) \| [`PredefinedMenuItemOptions`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#predefinedmenuitemoptions) \| [`CheckMenuItemOptions`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#checkmenuitemoptions) |

###### Parameters

| Parameter | Type |
| --- | --- |
| `items` | `T` \| `T`\[\] |
| `position` | `number` |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

##### items()

```ts
items(): Promise<(
  | Submenu
  | MenuItem
  | PredefinedMenuItem
  | CheckMenuItem
| IconMenuItem)[]>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menu.ts#L228](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menu.ts#L228)

Returns a list of menu items that has been added to this menu.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<( | [`Submenu`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#submenu) | [`MenuItem`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#menuitem) | [`PredefinedMenuItem`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#predefinedmenuitem) | [`CheckMenuItem`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#checkmenuitem) | [`IconMenuItem`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#iconmenuitem))\[\]>

##### popup()

```ts
popup(at?, window?): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menu.ts#L284](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menu.ts#L284)

Popup this menu as a context menu on the specified window.

Call it from a `contextmenu` DOM listener (and `preventDefault()` on the event) to replace the webview context menu with a native one. The promise resolves as soon as the menu is shown, not when an item is picked: use each item’s `action` handler for that.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `at?` | \| [`PhysicalPosition`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#physicalposition) \| [`LogicalPosition`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#logicalposition) \| [`Position`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#position) | If a position is provided, it is relative to the window’s top-left corner. If there isn’t one provided, the menu will pop up at the current location of the mouse. |
| `window?` | [`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window) | The window to show the menu on. Defaults to the current window. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

###### Example

```typescript
import { Menu } from '@tauri-apps/api/menu';
import { LogicalPosition } from '@tauri-apps/api/dpi';


const menu = await Menu.new({
  items: [{ id: 'copy', text: 'Copy', action: () => console.log('copy') }]
});


document.addEventListener('contextmenu', (event) => {
  event.preventDefault();
  void menu.popup(new LogicalPosition(event.clientX, event.clientY));
});
```

##### prepend()

```ts
prepend<T>(items): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menu.ts#L146](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menu.ts#L146)

Add a menu item to the beginning of this menu.

Platform-specific:

-   **macOS:** Only [`Submenu`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#submenu)s can be added to a [`Menu`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#menu).

###### Type Parameters

| Type Parameter |
| --- |
| `T` _extends_ \| [`Submenu`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#submenu) \| [`MenuItem`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#menuitem) \| [`PredefinedMenuItem`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#predefinedmenuitem) \| [`CheckMenuItem`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#checkmenuitem) \| [`IconMenuItem`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#iconmenuitem) \| [`MenuItemOptions`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#menuitemoptions) \| [`SubmenuOptions`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#submenuoptions) \| [`IconMenuItemOptions`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#iconmenuitemoptions) \| [`PredefinedMenuItemOptions`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#predefinedmenuitemoptions) \| [`CheckMenuItemOptions`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#checkmenuitemoptions) |

###### Parameters

| Parameter | Type |
| --- | --- |
| `items` | `T` \| `T`\[\] |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

##### remove()

```ts
remove(item): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menu.ts#L199](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menu.ts#L199)

Remove a menu item from this menu.

###### Parameters

| Parameter | Type |
| --- | --- |
| `item` | \| [`Submenu`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#submenu) \| [`MenuItem`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#menuitem) \| [`PredefinedMenuItem`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#predefinedmenuitem) \| [`CheckMenuItem`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#checkmenuitem) \| [`IconMenuItem`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#iconmenuitem) |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

##### removeAt()

```ts
removeAt(position): Promise<
  | Submenu
  | MenuItem
  | PredefinedMenuItem
  | CheckMenuItem
  | IconMenuItem
| null>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menu.ts#L210](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menu.ts#L210)

Remove a menu item from this menu at the specified position.

###### Parameters

| Parameter | Type |
| --- | --- |
| `position` | `number` |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)< | [`Submenu`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#submenu) | [`MenuItem`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#menuitem) | [`PredefinedMenuItem`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#predefinedmenuitem) | [`CheckMenuItem`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#checkmenuitem) | [`IconMenuItem`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#iconmenuitem) | `null`\>

##### setAsAppMenu()

```ts
setAsAppMenu(): Promise<Menu | null>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menu.ts#L317](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menu.ts#L317)

Sets the app-wide menu and returns the previous one.

If a window was not created with an explicit menu or had one set explicitly, this menu will be assigned to it.

This is the menu bar shown at the top of the screen on macOS. On Windows and Linux, where menus belong to a window, use [`Menu.setAsWindowMenu`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#setaswindowmenu) to target one window instead.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`Menu`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#menu) | `null`\>

The menu that was set before this call, or `null` if there was none.

###### Example

```typescript
import { Menu } from '@tauri-apps/api/menu';


const menu = await Menu.default();
const previous = await menu.setAsAppMenu();
await previous?.close();
```

##### setAsWindowMenu()

```ts
setAsWindowMenu(window?): Promise<Menu | null>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menu.ts#L343](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menu.ts#L343)

Sets the window menu and returns the previous one.

Platform-specific:

-   **macOS:** Unsupported. The menu on macOS is app-wide and not specific to one window, if you need to set it, use [`Menu.setAsAppMenu`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#setasappmenu) instead.

###### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `window?` | [`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window) | The window to set the menu on. Defaults to the current window. |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`Menu`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#menu) | `null`\>

The menu that was set on that window before this call, or `null` if there was none.

###### Example

```typescript
import { Menu } from '@tauri-apps/api/menu';
import { getCurrentWindow } from '@tauri-apps/api/window';


const menu = await Menu.default();
await menu.setAsWindowMenu(getCurrentWindow());
```

##### default()

```ts
static default(): Promise<Menu>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menu.ts#L104](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menu.ts#L104)

Create the default application menu, the same one Tauri installs when no menu is configured.

It contains an `Edit` submenu (undo, redo, cut, copy, paste, select all), a `Window` submenu (minimize, maximize, close window) and a `Help` submenu, plus:

-   **macOS:** an application submenu named after your app (about, services, hide, hide others, quit) and a `View` submenu with the fullscreen item.
-   **Windows:** a `File` submenu with close window and quit; the about item lives in `Help`.
-   **Linux:** no `File` submenu; the about item lives in `Help`.

Useful as a starting point you then extend with [`Menu.append`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#append), [`Menu.insert`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#insert) or [`Menu.prepend`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#prepend).

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`Menu`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#menu)\>

###### Example

```typescript
import { Menu, Submenu } from '@tauri-apps/api/menu';


const menu = await Menu.default();
await menu.append(await Submenu.new({ text: 'Tools', items: [{ id: 'fmt', text: 'Format' }] }));
await menu.setAsAppMenu();
```

##### new()

```ts
static new(opts?): Promise<Menu>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menu.ts#L75](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menu.ts#L75)

Create a new menu.

###### Parameters

| Parameter | Type |
| --- | --- |
| `opts?` | [`MenuOptions`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#menuoptions) |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`Menu`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#menu)\>

###### Example

```typescript
import { Menu, Submenu } from '@tauri-apps/api/menu';


const menu = await Menu.new({
  items: [
    await Submenu.new({
      text: 'File',
      items: [
        { id: 'open', text: 'Open', accelerator: 'CmdOrCtrl+O', action: () => console.log('open') },
        { item: 'Separator' },
        { item: 'Quit' }
      ]
    })
  ]
});
```

* * *

### MenuItem

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menuItem.ts#L70](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menuItem.ts#L70)

A menu item inside a [`Menu`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#menu) or [`Submenu`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#submenu) and contains only text.

#### Extends

-   `MenuItemBase`

#### Accessors

##### id

###### Get Signature

```ts
get id(): string;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/base.ts#L149](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/base.ts#L149)

The id of this item.

###### Returns

`string`

###### Inherited from

```ts
MenuItemBase.id
```

##### rid

###### Get Signature

```ts
get rid(): number;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/core.ts#L547](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/core.ts#L547)

###### Returns

`number`

###### Inherited from

```ts
MenuItemBase.rid
```

#### Methods

##### \[asyncDispose\]()

```ts
asyncDispose: Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/core.ts#L568](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/core.ts#L568)

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

###### Inherited from

```ts
MenuItemBase.[asyncDispose]
```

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

```ts
MenuItemBase.close
```

##### isEnabled()

```ts
isEnabled(): Promise<boolean>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menuItem.ts#L96](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menuItem.ts#L96)

Returns whether this menu item is enabled or not.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`boolean`\>

##### setAccelerator()

```ts
setAccelerator(accelerator): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menuItem.ts#L119](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menuItem.ts#L119)

Sets the accelerator for this menu item, or removes it when given `null`.

See [`MenuItemOptions.accelerator`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#accelerator-2) for the accepted format.

###### Parameters

| Parameter | Type |
| --- | --- |
| `accelerator` | `string` \| `null` |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

###### Example

```typescript
await item.setAccelerator('CmdOrCtrl+Shift+K');
```

##### setEnabled()

```ts
setEnabled(enabled): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menuItem.ts#L101](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menuItem.ts#L101)

Sets whether this menu item is enabled or not.

###### Parameters

| Parameter | Type |
| --- | --- |
| `enabled` | `boolean` |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

##### setText()

```ts
setText(text): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menuItem.ts#L87](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menuItem.ts#L87)

Sets the text for this menu item.

###### Parameters

| Parameter | Type |
| --- | --- |
| `text` | `string` |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

##### text()

```ts
text(): Promise<string>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menuItem.ts#L82](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menuItem.ts#L82)

Returns the text of this menu item.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`string`\>

##### new()

```ts
static new(opts): Promise<MenuItem>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menuItem.ts#L77](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menuItem.ts#L77)

Create a new menu item.

###### Parameters

| Parameter | Type |
| --- | --- |
| `opts` | [`MenuItemOptions`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#menuitemoptions) |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`MenuItem`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#menuitem)\>

* * *

### PredefinedMenuItem

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/predefinedMenuItem.ts#L167](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/predefinedMenuItem.ts#L167)

A predefined (native) menu item which has a predefined behavior by the OS or by tauri.

#### Extends

-   `MenuItemBase`

#### Accessors

##### id

###### Get Signature

```ts
get id(): string;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/base.ts#L149](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/base.ts#L149)

The id of this item.

###### Returns

`string`

###### Inherited from

```ts
MenuItemBase.id
```

##### rid

###### Get Signature

```ts
get rid(): number;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/core.ts#L547](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/core.ts#L547)

###### Returns

`number`

###### Inherited from

```ts
MenuItemBase.rid
```

#### Methods

##### \[asyncDispose\]()

```ts
asyncDispose: Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/core.ts#L568](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/core.ts#L568)

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

###### Inherited from

```ts
MenuItemBase.[asyncDispose]
```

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

```ts
MenuItemBase.close
```

##### setText()

```ts
setText(text): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/predefinedMenuItem.ts#L196](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/predefinedMenuItem.ts#L196)

Sets the text for this predefined menu item.

###### Parameters

| Parameter | Type |
| --- | --- |
| `text` | `string` |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

##### text()

```ts
text(): Promise<string>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/predefinedMenuItem.ts#L191](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/predefinedMenuItem.ts#L191)

Returns the text of this predefined menu item.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`string`\>

##### new()

```ts
static new(opts?): Promise<PredefinedMenuItem>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/predefinedMenuItem.ts#L182](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/predefinedMenuItem.ts#L182)

Create a new predefined menu item.

###### Parameters

| Parameter | Type |
| --- | --- |
| `opts?` | [`PredefinedMenuItemOptions`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#predefinedmenuitemoptions) |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`PredefinedMenuItem`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#predefinedmenuitem)\>

###### Example

```typescript
import { PredefinedMenuItem } from '@tauri-apps/api/menu';
const separator = await PredefinedMenuItem.new({ item: 'Separator' });
```

* * *

### Submenu

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/submenu.ts#L60](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/submenu.ts#L60)

A type that is a submenu inside a [`Menu`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#menu) or [`Submenu`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#submenu).

#### Extends

-   `MenuItemBase`

#### Accessors

##### id

###### Get Signature

```ts
get id(): string;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/base.ts#L149](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/base.ts#L149)

The id of this item.

###### Returns

`string`

###### Inherited from

```ts
MenuItemBase.id
```

##### rid

###### Get Signature

```ts
get rid(): number;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/core.ts#L547](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/core.ts#L547)

###### Returns

`number`

###### Inherited from

```ts
MenuItemBase.rid
```

#### Methods

##### \[asyncDispose\]()

```ts
asyncDispose: Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/core.ts#L568](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/core.ts#L568)

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

###### Inherited from

```ts
MenuItemBase.[asyncDispose]
```

##### append()

```ts
append<T>(items): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/submenu.ts#L106](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/submenu.ts#L106)

Add a menu item to the end of this submenu.

Platform-specific:

-   **macOS:** Only [`Submenu`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#submenu)s can be added to a [`Menu`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#menu).

###### Type Parameters

| Type Parameter |
| --- |
| `T` _extends_ \| [`Submenu`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#submenu) \| [`MenuItem`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#menuitem) \| [`PredefinedMenuItem`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#predefinedmenuitem) \| [`CheckMenuItem`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#checkmenuitem) \| [`IconMenuItem`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#iconmenuitem) \| [`MenuItemOptions`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#menuitemoptions) \| [`SubmenuOptions`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#submenuoptions) \| [`IconMenuItemOptions`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#iconmenuitemoptions) \| [`PredefinedMenuItemOptions`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#predefinedmenuitemoptions) \| [`CheckMenuItemOptions`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#checkmenuitemoptions) |

###### Parameters

| Parameter | Type |
| --- | --- |
| `items` | `T` \| `T`\[\] |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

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

```ts
MenuItemBase.close
```

##### get()

```ts
get(id): Promise<
  | Submenu
  | MenuItem
  | PredefinedMenuItem
  | CheckMenuItem
  | IconMenuItem
| null>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/submenu.ts#L229](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/submenu.ts#L229)

Retrieves the menu item matching the given identifier.

###### Parameters

| Parameter | Type |
| --- | --- |
| `id` | `string` |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)< | [`Submenu`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#submenu) | [`MenuItem`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#menuitem) | [`PredefinedMenuItem`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#predefinedmenuitem) | [`CheckMenuItem`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#checkmenuitem) | [`IconMenuItem`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#iconmenuitem) | `null`\>

##### insert()

```ts
insert<T>(items, position): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/submenu.ts#L164](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/submenu.ts#L164)

Add a menu item to the specified position in this submenu.

Platform-specific:

-   **macOS:** Only [`Submenu`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#submenu)s can be added to a [`Menu`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#menu).

###### Type Parameters

| Type Parameter |
| --- |
| `T` _extends_ \| [`Submenu`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#submenu) \| [`MenuItem`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#menuitem) \| [`PredefinedMenuItem`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#predefinedmenuitem) \| [`CheckMenuItem`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#checkmenuitem) \| [`IconMenuItem`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#iconmenuitem) \| [`MenuItemOptions`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#menuitemoptions) \| [`SubmenuOptions`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#submenuoptions) \| [`IconMenuItemOptions`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#iconmenuitemoptions) \| [`PredefinedMenuItemOptions`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#predefinedmenuitemoptions) \| [`CheckMenuItemOptions`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#checkmenuitemoptions) |

###### Parameters

| Parameter | Type |
| --- | --- |
| `items` | `T` \| `T`\[\] |
| `position` | `number` |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

##### isEnabled()

```ts
isEnabled(): Promise<boolean>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/submenu.ts#L86](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/submenu.ts#L86)

Returns whether this submenu is enabled or not.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`boolean`\>

##### items()

```ts
items(): Promise<(
  | Submenu
  | MenuItem
  | PredefinedMenuItem
  | CheckMenuItem
| IconMenuItem)[]>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/submenu.ts#L217](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/submenu.ts#L217)

Returns a list of menu items that has been added to this submenu.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<( | [`Submenu`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#submenu) | [`MenuItem`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#menuitem) | [`PredefinedMenuItem`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#predefinedmenuitem) | [`CheckMenuItem`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#checkmenuitem) | [`IconMenuItem`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#iconmenuitem))\[\]>

##### popup()

```ts
popup(at?, window?): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/submenu.ts#L251](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/submenu.ts#L251)

Popup this submenu as a context menu on the specified window.

If the position, is provided, it is relative to the window’s top-left corner.

###### Parameters

| Parameter | Type |
| --- | --- |
| `at?` | \| [`PhysicalPosition`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#physicalposition) \| [`LogicalPosition`](https://v2.tauri.app/reference/javascript/api/namespacedpi/#logicalposition) |
| `window?` | [`Window`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#window) |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

##### prepend()

```ts
prepend<T>(items): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/submenu.ts#L135](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/submenu.ts#L135)

Add a menu item to the beginning of this submenu.

Platform-specific:

-   **macOS:** Only [`Submenu`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#submenu)s can be added to a [`Menu`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#menu).

###### Type Parameters

| Type Parameter |
| --- |
| `T` _extends_ \| [`Submenu`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#submenu) \| [`MenuItem`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#menuitem) \| [`PredefinedMenuItem`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#predefinedmenuitem) \| [`CheckMenuItem`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#checkmenuitem) \| [`IconMenuItem`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#iconmenuitem) \| [`MenuItemOptions`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#menuitemoptions) \| [`SubmenuOptions`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#submenuoptions) \| [`IconMenuItemOptions`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#iconmenuitemoptions) \| [`PredefinedMenuItemOptions`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#predefinedmenuitemoptions) \| [`CheckMenuItemOptions`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#checkmenuitemoptions) |

###### Parameters

| Parameter | Type |
| --- | --- |
| `items` | `T` \| `T`\[\] |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

##### remove()

```ts
remove(item): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/submenu.ts#L188](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/submenu.ts#L188)

Remove a menu item from this submenu.

###### Parameters

| Parameter | Type |
| --- | --- |
| `item` | \| [`Submenu`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#submenu) \| [`MenuItem`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#menuitem) \| [`PredefinedMenuItem`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#predefinedmenuitem) \| [`CheckMenuItem`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#checkmenuitem) \| [`IconMenuItem`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#iconmenuitem) |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

##### removeAt()

```ts
removeAt(position): Promise<
  | Submenu
  | MenuItem
  | PredefinedMenuItem
  | CheckMenuItem
  | IconMenuItem
| null>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/submenu.ts#L199](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/submenu.ts#L199)

Remove a menu item from this submenu at the specified position.

###### Parameters

| Parameter | Type |
| --- | --- |
| `position` | `number` |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)< | [`Submenu`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#submenu) | [`MenuItem`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#menuitem) | [`PredefinedMenuItem`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#predefinedmenuitem) | [`CheckMenuItem`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#checkmenuitem) | [`IconMenuItem`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#iconmenuitem) | `null`\>

##### setAsHelpMenuForNSApp()

```ts
setAsHelpMenuForNSApp(): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/submenu.ts#L291](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/submenu.ts#L291)

Set this submenu as the Help menu for the application on macOS.

This will cause macOS to automatically add a search box to the menu.

If no menu is set as the Help menu, macOS will automatically use any menu which has a title matching the localized word “Help”.

Platform-specific:

-   **Windows / Linux**: Unsupported.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

##### setAsWindowsMenuForNSApp()

```ts
setAsWindowsMenuForNSApp(): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/submenu.ts#L273](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/submenu.ts#L273)

Set this submenu as the Window menu for the application on macOS.

This will cause macOS to automatically add window-switching items and certain other items to the menu.

Platform-specific:

-   **Windows / Linux**: Unsupported.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

##### setEnabled()

```ts
setEnabled(enabled): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/submenu.ts#L91](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/submenu.ts#L91)

Sets whether this submenu is enabled or not.

###### Parameters

| Parameter | Type |
| --- | --- |
| `enabled` | `boolean` |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

##### setIcon()

```ts
setIcon(icon): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/submenu.ts#L298](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/submenu.ts#L298)

Sets an icon for this submenu

###### Parameters

| Parameter | Type |
| --- | --- |
| `icon` | [`MenuIcon`](https://v2.tauri.app/reference/javascript/api/namespaceimage/#menuicon) \| `null` |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

##### setText()

```ts
setText(text): Promise<void>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/submenu.ts#L77](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/submenu.ts#L77)

Sets the text for this submenu.

###### Parameters

| Parameter | Type |
| --- | --- |
| `text` | `string` |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`void`\>

##### text()

```ts
text(): Promise<string>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/submenu.ts#L72](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/submenu.ts#L72)

Returns the text of this submenu.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<`string`\>

##### new()

```ts
static new(opts): Promise<Submenu>;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/submenu.ts#L67](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/submenu.ts#L67)

Create a new submenu.

###### Parameters

| Parameter | Type |
| --- | --- |
| `opts` | [`SubmenuOptions`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#submenuoptions) |

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)<[`Submenu`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#submenu)\>

## Interfaces

### AboutMetadata

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/predefinedMenuItem.ts#L10](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/predefinedMenuItem.ts#L10)

A metadata for the about predefined menu item.

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `authors?` | `string`\[\] | The authors of the application. Platform-specific - **macOS:** Unsupported. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/predefinedMenuItem.ts#L30](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/predefinedMenuItem.ts#L30) |
| `comments?` | `string` | Application comments. Platform-specific - **macOS:** Unsupported. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/predefinedMenuItem.ts#L38](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/predefinedMenuItem.ts#L38) |
| `copyright?` | `string` | The copyright of the application. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/predefinedMenuItem.ts#L40](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/predefinedMenuItem.ts#L40) |
| `credits?` | `string` | The credits. Platform-specific - **Windows / Linux:** Unsupported. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/predefinedMenuItem.ts#L72](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/predefinedMenuItem.ts#L72) |
| `icon?` | [`JsImage`](https://v2.tauri.app/reference/javascript/api/namespaceimage/#jsimage) | The application icon. Platform-specific - **Windows:** Unsupported. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/predefinedMenuItem.ts#L80](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/predefinedMenuItem.ts#L80) |
| `license?` | `string` | The license of the application. Platform-specific - **macOS:** Unsupported. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/predefinedMenuItem.ts#L48](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/predefinedMenuItem.ts#L48) |
| `name?` | `string` | Sets the application name. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/predefinedMenuItem.ts#L12](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/predefinedMenuItem.ts#L12) |
| `shortVersion?` | `string` | The short version, e.g. “1.0”. Platform-specific - **Windows / Linux:** Appended to the end of `version` in parentheses. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/predefinedMenuItem.ts#L22](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/predefinedMenuItem.ts#L22) |
| `version?` | `string` | The application version. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/predefinedMenuItem.ts#L14](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/predefinedMenuItem.ts#L14) |
| `website?` | `string` | The application website. Platform-specific - **macOS:** Unsupported. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/predefinedMenuItem.ts#L56](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/predefinedMenuItem.ts#L56) |
| `websiteLabel?` | `string` | The website label. Platform-specific - **macOS:** Unsupported. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/predefinedMenuItem.ts#L64](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/predefinedMenuItem.ts#L64) |

* * *

### CheckMenuItemOptions

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/checkMenuItem.ts#L10](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/checkMenuItem.ts#L10)

Options for creating a new check menu item.

#### Extends

-   [`MenuItemOptions`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#menuitemoptions)

#### Properties

| Property | Type | Description | Inherited from | Defined in |
| --- | --- | --- | --- | --- |
| `accelerator?` | `string` | Specify an accelerator (keyboard shortcut) for the new menu item, for example `'CmdOrCtrl+Shift+K'`. The string is a list of zero or more modifiers followed by exactly one key, joined with `+`. Matching is case insensitive and spaces around each token are ignored, so `'CmdOrCtrl+Shift+K'` and `'cmdorctrl + shift + k'` are equivalent. All modifiers must come before the key. Accepted modifiers: - `Shift` - `Control`, `Ctrl` - `Alt`, `Option` - `Command`, `Cmd`, `Super` - `CmdOrCtrl`, `CmdOrControl`, `CommandOrCtrl`, `CommandOrControl` — `Command` on macOS and `Control` everywhere else, which is what you usually want for application shortcuts. Accepted keys: - Letters `A`\-`Z` (also written `KeyA`\-`KeyZ`) and digits `0`\-`9` (also `Digit0`\-`Digit9`). - Punctuation, either as the character or by name: `` ` ``/`Backquote`, `\`/`Backslash`, `[`/`BracketLeft`, `]`/`BracketRight`, `,`/`Comma`, `=`/`Equal`, `-`/`Minus`, `.`/`Period`, `'`/`Quote`, `;`/`Semicolon`, `/`/`Slash`. - `Backspace`, `CapsLock`, `Enter`, `Space`, `Tab`, `Delete`, `End`, `Home`, `Insert`, `PageDown`, `PageUp`, `PrintScreen`, `ScrollLock`, `NumLock`, `Escape` (also `Esc`). - Arrows: `ArrowUp`, `ArrowDown`, `ArrowLeft`, `ArrowRight` (also `Up`, `Down`, `Left`, `Right`). - Function keys `F1` through `F24`. - Numpad keys: `Numpad0`\-`Numpad9` (also `Num0`\-`Num9`), `NumpadAdd`, `NumpadSubtract`, `NumpadMultiply`, `NumpadDivide`, `NumpadDecimal`, `NumpadEnter`, `NumpadEqual` (each also accepted with the `Num` prefix, e.g. `NumAdd`). - Media keys: `AudioVolumeUp`, `AudioVolumeDown`, `AudioVolumeMute` (also `VolumeUp`, `VolumeDown`, `VolumeMute`). **Example** `import { MenuItem } from '@tauri-apps/api/menu'; await MenuItem.new({ text: 'Find', accelerator: 'CmdOrCtrl+F' }); await MenuItem.new({ text: 'Command palette', accelerator: 'CmdOrCtrl+Shift+P' }); await MenuItem.new({ text: 'Refresh', accelerator: 'F5' });` An accelerator that cannot be parsed is ignored and the item is created without a shortcut, so double-check the spelling of the modifiers and key. | [`MenuItemOptions`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#menuitemoptions).[`accelerator`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#accelerator-2) | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menuItem.ts#L64](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menuItem.ts#L64) |
| `action?` | (`id`) => `void` | Specify a handler to be called when this menu item is activated. | [`MenuItemOptions`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#menuitemoptions).[`action`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#action-2) | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menuItem.ts#L66](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menuItem.ts#L66) |
| `checked?` | `boolean` | Whether the new check menu item is enabled or not. | \- | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/checkMenuItem.ts#L12](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/checkMenuItem.ts#L12) |
| `enabled?` | `boolean` | Whether the new menu item is enabled or not. | [`MenuItemOptions`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#menuitemoptions).[`enabled`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#enabled-2) | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menuItem.ts#L15](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menuItem.ts#L15) |
| `id?` | `string` | Specify an id to use for the new menu item. | [`MenuItemOptions`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#menuitemoptions).[`id`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#id-8) | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menuItem.ts#L11](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menuItem.ts#L11) |
| `text` | `string` | The text of the new menu item. | [`MenuItemOptions`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#menuitemoptions).[`text`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#text-7) | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menuItem.ts#L13](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menuItem.ts#L13) |

* * *

### IconMenuItemOptions

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L133](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L133)

Options for creating a new icon menu item.

#### Extends

-   [`MenuItemOptions`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#menuitemoptions)

#### Properties

| Property | Type | Description | Inherited from | Defined in |
| --- | --- | --- | --- | --- |
| `accelerator?` | `string` | Specify an accelerator (keyboard shortcut) for the new menu item, for example `'CmdOrCtrl+Shift+K'`. The string is a list of zero or more modifiers followed by exactly one key, joined with `+`. Matching is case insensitive and spaces around each token are ignored, so `'CmdOrCtrl+Shift+K'` and `'cmdorctrl + shift + k'` are equivalent. All modifiers must come before the key. Accepted modifiers: - `Shift` - `Control`, `Ctrl` - `Alt`, `Option` - `Command`, `Cmd`, `Super` - `CmdOrCtrl`, `CmdOrControl`, `CommandOrCtrl`, `CommandOrControl` — `Command` on macOS and `Control` everywhere else, which is what you usually want for application shortcuts. Accepted keys: - Letters `A`\-`Z` (also written `KeyA`\-`KeyZ`) and digits `0`\-`9` (also `Digit0`\-`Digit9`). - Punctuation, either as the character or by name: `` ` ``/`Backquote`, `\`/`Backslash`, `[`/`BracketLeft`, `]`/`BracketRight`, `,`/`Comma`, `=`/`Equal`, `-`/`Minus`, `.`/`Period`, `'`/`Quote`, `;`/`Semicolon`, `/`/`Slash`. - `Backspace`, `CapsLock`, `Enter`, `Space`, `Tab`, `Delete`, `End`, `Home`, `Insert`, `PageDown`, `PageUp`, `PrintScreen`, `ScrollLock`, `NumLock`, `Escape` (also `Esc`). - Arrows: `ArrowUp`, `ArrowDown`, `ArrowLeft`, `ArrowRight` (also `Up`, `Down`, `Left`, `Right`). - Function keys `F1` through `F24`. - Numpad keys: `Numpad0`\-`Numpad9` (also `Num0`\-`Num9`), `NumpadAdd`, `NumpadSubtract`, `NumpadMultiply`, `NumpadDivide`, `NumpadDecimal`, `NumpadEnter`, `NumpadEqual` (each also accepted with the `Num` prefix, e.g. `NumAdd`). - Media keys: `AudioVolumeUp`, `AudioVolumeDown`, `AudioVolumeMute` (also `VolumeUp`, `VolumeDown`, `VolumeMute`). **Example** `import { MenuItem } from '@tauri-apps/api/menu'; await MenuItem.new({ text: 'Find', accelerator: 'CmdOrCtrl+F' }); await MenuItem.new({ text: 'Command palette', accelerator: 'CmdOrCtrl+Shift+P' }); await MenuItem.new({ text: 'Refresh', accelerator: 'F5' });` An accelerator that cannot be parsed is ignored and the item is created without a shortcut, so double-check the spelling of the modifiers and key. | [`MenuItemOptions`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#menuitemoptions).[`accelerator`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#accelerator-2) | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menuItem.ts#L64](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menuItem.ts#L64) |
| `action?` | (`id`) => `void` | Specify a handler to be called when this menu item is activated. | [`MenuItemOptions`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#menuitemoptions).[`action`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#action-2) | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menuItem.ts#L66](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menuItem.ts#L66) |
| `enabled?` | `boolean` | Whether the new menu item is enabled or not. | [`MenuItemOptions`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#menuitemoptions).[`enabled`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#enabled-2) | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menuItem.ts#L15](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menuItem.ts#L15) |
| `icon?` | [`MenuIcon`](https://v2.tauri.app/reference/javascript/api/namespaceimage/#menuicon) | Icon to be used for the new icon menu item. Note that you may need the `image-ico` or `image-png` Cargo features to use this API. To enable it, change your Cargo.toml file: `[dependencies] tauri = { version = "...", features = ["...", "image-png"] }` | \- | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L144](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/iconMenuItem.ts#L144) |
| `id?` | `string` | Specify an id to use for the new menu item. | [`MenuItemOptions`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#menuitemoptions).[`id`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#id-8) | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menuItem.ts#L11](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menuItem.ts#L11) |
| `text` | `string` | The text of the new menu item. | [`MenuItemOptions`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#menuitemoptions).[`text`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#text-7) | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menuItem.ts#L13](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menuItem.ts#L13) |

* * *

### MenuItemOptions

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menuItem.ts#L9](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menuItem.ts#L9)

Options for creating a new menu item.

#### Extended by

-   [`CheckMenuItemOptions`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#checkmenuitemoptions)
-   [`IconMenuItemOptions`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#iconmenuitemoptions)

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `accelerator?` | `string` | Specify an accelerator (keyboard shortcut) for the new menu item, for example `'CmdOrCtrl+Shift+K'`. The string is a list of zero or more modifiers followed by exactly one key, joined with `+`. Matching is case insensitive and spaces around each token are ignored, so `'CmdOrCtrl+Shift+K'` and `'cmdorctrl + shift + k'` are equivalent. All modifiers must come before the key. Accepted modifiers: - `Shift` - `Control`, `Ctrl` - `Alt`, `Option` - `Command`, `Cmd`, `Super` - `CmdOrCtrl`, `CmdOrControl`, `CommandOrCtrl`, `CommandOrControl` — `Command` on macOS and `Control` everywhere else, which is what you usually want for application shortcuts. Accepted keys: - Letters `A`\-`Z` (also written `KeyA`\-`KeyZ`) and digits `0`\-`9` (also `Digit0`\-`Digit9`). - Punctuation, either as the character or by name: `` ` ``/`Backquote`, `\`/`Backslash`, `[`/`BracketLeft`, `]`/`BracketRight`, `,`/`Comma`, `=`/`Equal`, `-`/`Minus`, `.`/`Period`, `'`/`Quote`, `;`/`Semicolon`, `/`/`Slash`. - `Backspace`, `CapsLock`, `Enter`, `Space`, `Tab`, `Delete`, `End`, `Home`, `Insert`, `PageDown`, `PageUp`, `PrintScreen`, `ScrollLock`, `NumLock`, `Escape` (also `Esc`). - Arrows: `ArrowUp`, `ArrowDown`, `ArrowLeft`, `ArrowRight` (also `Up`, `Down`, `Left`, `Right`). - Function keys `F1` through `F24`. - Numpad keys: `Numpad0`\-`Numpad9` (also `Num0`\-`Num9`), `NumpadAdd`, `NumpadSubtract`, `NumpadMultiply`, `NumpadDivide`, `NumpadDecimal`, `NumpadEnter`, `NumpadEqual` (each also accepted with the `Num` prefix, e.g. `NumAdd`). - Media keys: `AudioVolumeUp`, `AudioVolumeDown`, `AudioVolumeMute` (also `VolumeUp`, `VolumeDown`, `VolumeMute`). **Example** `import { MenuItem } from '@tauri-apps/api/menu'; await MenuItem.new({ text: 'Find', accelerator: 'CmdOrCtrl+F' }); await MenuItem.new({ text: 'Command palette', accelerator: 'CmdOrCtrl+Shift+P' }); await MenuItem.new({ text: 'Refresh', accelerator: 'F5' });` An accelerator that cannot be parsed is ignored and the item is created without a shortcut, so double-check the spelling of the modifiers and key. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menuItem.ts#L64](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menuItem.ts#L64) |
| `action?` | (`id`) => `void` | Specify a handler to be called when this menu item is activated. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menuItem.ts#L66](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menuItem.ts#L66) |
| `enabled?` | `boolean` | Whether the new menu item is enabled or not. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menuItem.ts#L15](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menuItem.ts#L15) |
| `id?` | `string` | Specify an id to use for the new menu item. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menuItem.ts#L11](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menuItem.ts#L11) |
| `text` | `string` | The text of the new menu item. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menuItem.ts#L13](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menuItem.ts#L13) |

* * *

### MenuOptions

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menu.ts#L23](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menu.ts#L23)

Options for creating a new menu.

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `id?` | `string` | Specify an id to use for the new menu. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menu.ts#L25](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menu.ts#L25) |
| `items?` | ( \| [`Submenu`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#submenu) \| [`MenuItem`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#menuitem) \| [`PredefinedMenuItem`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#predefinedmenuitem) \| [`CheckMenuItem`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#checkmenuitem) \| [`IconMenuItem`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#iconmenuitem) \| [`MenuItemOptions`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#menuitemoptions) \| [`SubmenuOptions`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#submenuoptions) \| [`IconMenuItemOptions`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#iconmenuitemoptions) \| [`PredefinedMenuItemOptions`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#predefinedmenuitemoptions) \| [`CheckMenuItemOptions`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#checkmenuitemoptions))\[\] | List of items to add to the new menu. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menu.ts#L27](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/menu.ts#L27) |

* * *

### PredefinedMenuItemOptions

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/predefinedMenuItem.ts#L84](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/predefinedMenuItem.ts#L84)

Options for creating a new predefined menu item.

#### Properties

| Property | Type | Description | Defined in |
| --- | --- | --- | --- |
| `item` | \| `"Separator"` \| `"Copy"` \| `"Cut"` \| `"Paste"` \| `"SelectAll"` \| `"Undo"` \| `"Redo"` \| `"Minimize"` \| `"Maximize"` \| `"Fullscreen"` \| `"Hide"` \| `"HideOthers"` \| `"ShowAll"` \| `"CloseWindow"` \| `"Quit"` \| `"Services"` \| `"BringAllToFront"` \| { `About`: \| [`AboutMetadata`](https://v2.tauri.app/reference/javascript/api/namespacemenu/#aboutmetadata) \| `null`; } | The predefined item type. Each variant maps to a native menu item whose behavior is implemented by the operating system, so there is no `action` to handle. Variants that are unsupported on a platform still create an item, but it does nothing there. - `Separator`: a horizontal separator line. All platforms. - `Copy`, `Cut`, `Paste`, `SelectAll`: the standard clipboard and selection commands, applied to the focused text input. All platforms. - `Undo`, `Redo`: undo/redo in the focused text input. **macOS only** (_Windows / Linux:_ unsupported). - `Minimize`: minimizes the focused window. _Linux:_ unsupported. - `Maximize`: maximizes the focused window. _Linux:_ unsupported. - `Fullscreen`: toggles fullscreen for the focused window. **macOS only** (_Windows / Linux:_ unsupported). - `Hide`: hides the application. _Linux:_ unsupported. - `HideOthers`: hides every other application. _Linux:_ unsupported. - `ShowAll`: shows all hidden applications. **macOS only** (_Windows / Linux:_ unsupported). - `CloseWindow`: closes the focused window. _Linux:_ unsupported. - `Quit`: quits the application. _Linux:_ unsupported. - `Services`: the macOS _Services_ submenu. **macOS only** (_Windows / Linux:_ unsupported). - `BringAllToFront`: brings all of the app’s windows to the front. **macOS only** (_Windows / Linux:_ unsupported). - \`{ About: AboutMetadata | null }`: opens an about dialog. All platforms; pass` null`to use the values from your`tauri.conf.json`, or see [`AboutMetadata`](/reference/javascript/api/namespacemenu/#aboutmetadata) for the per-field platform support. **Example**` import { Menu, PredefinedMenuItem, Submenu } from ‘@tauri-apps/api/menu’; const edit = await Submenu.new({ text: ‘Edit’, items: \[ { item: ‘Undo’ }, { item: ‘Redo’ }, { item: ‘Separator’ }, { item: ‘Cut’ }, { item: ‘Copy’ }, { item: ‘Paste’ }, { item: ‘SelectAll’ } \] }); const quit = await PredefinedMenuItem.new({ item: ‘Quit’, text: ‘Quit my app’ }); const menu = await Menu.new({ items: \[edit, quit\] });\` |
| `text?` | `string` | The text of the new predefined menu item. Defaults to the platform’s own label for the chosen item, so only set it to override or localize that label. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/predefinedMenuItem.ts#L91](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/predefinedMenuItem.ts#L91) |

## Type Aliases

### SubmenuOptions

```ts
type SubmenuOptions = Omit<MenuItemOptions, "accelerator" | "action"> & MenuOptions & object;
```

**Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/submenu.ts#L50](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/submenu.ts#L50)

#### Type Declaration

| Name | Type | Description | Defined in |
| --- | --- | --- | --- |
| `icon?` | [`MenuIcon`](https://v2.tauri.app/reference/javascript/api/namespaceimage/#menuicon) | Icon to be used for the submenu. Note: you may need the `image-ico` or `image-png` Cargo features to use this API. | **Source**: [https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/submenu.ts#L56](https://github.com/tauri-apps/tauri/blob/dev/packages/api/src/menu/submenu.ts#L56) |
