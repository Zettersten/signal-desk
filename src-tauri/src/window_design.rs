use std::{collections::HashMap, sync::Mutex};
use tauri::{Manager, State, WebviewWindow};

const SOLID: &str = "solid";

/// The material applied to each window, keyed by window label.
#[derive(Default)]
pub struct Materials(Mutex<HashMap<String, &'static str>>);

/// Applies the platform material for this window and remembers what was applied.
/// Windows without a native material keep the solid tokens.
pub fn apply_material(window: &WebviewWindow) {
    let label = window.label().to_owned();
    let material = native_material(window, &label).unwrap_or(SOLID);
    if let Ok(mut applied) = window.state::<Materials>().0.lock() {
        applied.insert(label, material);
    }
}

#[tauri::command]
pub fn window_material(window: WebviewWindow, materials: State<'_, Materials>) -> &'static str {
    materials
        .0
        .lock()
        .ok()
        .and_then(|applied| applied.get(window.label()).copied())
        .unwrap_or(SOLID)
}

#[cfg(windows)]
mod corners {
    use std::ffi::c_void;
    use tauri::WebviewWindow;

    const DWMWA_WINDOW_CORNER_PREFERENCE: u32 = 33;
    const DWMWCP_ROUND: u32 = 2;

    #[link(name = "dwmapi")]
    extern "system" {
        fn DwmSetWindowAttribute(
            hwnd: *mut c_void,
            attribute: u32,
            value: *const c_void,
            size: u32,
        ) -> i32;
    }

    /// Rounds the native window, and the acrylic drawn in it, so the material
    /// follows the CSS corners. Windows 10 ignores this and keeps square corners.
    pub fn round(window: &WebviewWindow) {
        let Ok(hwnd) = window.hwnd() else { return };
        let preference = DWMWCP_ROUND;
        unsafe {
            DwmSetWindowAttribute(
                hwnd.0,
                DWMWA_WINDOW_CORNER_PREFERENCE,
                (&preference as *const u32).cast(),
                std::mem::size_of::<u32>() as u32,
            );
        }
    }
}

#[cfg(windows)]
fn native_material(window: &WebviewWindow, label: &str) -> Option<&'static str> {
    if label == "inbox" {
        window_vibrancy::apply_acrylic(window, Some((25, 33, 45, 120))).ok()?;
        corners::round(window);
        Some("acrylic")
    } else {
        window_vibrancy::apply_mica(window, Some(true)).ok()?;
        Some("mica")
    }
}

#[cfg(target_os = "macos")]
fn native_material(window: &WebviewWindow, label: &str) -> Option<&'static str> {
    use window_vibrancy::{apply_vibrancy, NSVisualEffectMaterial, NSVisualEffectState};
    let (material, state, radius) = match label {
        "inbox" => (
            NSVisualEffectMaterial::Popover,
            NSVisualEffectState::Active,
            Some(13.0),
        ),
        "workspace" => (
            NSVisualEffectMaterial::Sidebar,
            NSVisualEffectState::FollowsWindowActiveState,
            None,
        ),
        _ => (
            NSVisualEffectMaterial::HeaderView,
            NSVisualEffectState::FollowsWindowActiveState,
            None,
        ),
    };
    apply_vibrancy(window, material, Some(state), radius).ok()?;
    Some("vibrancy")
}

#[cfg(not(any(windows, target_os = "macos")))]
fn native_material(_window: &WebviewWindow, _label: &str) -> Option<&'static str> {
    None
}
