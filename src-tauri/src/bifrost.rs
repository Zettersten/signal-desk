use tauri::WebviewWindow;

pub const ENDPOINT: &str = "https://bifrost.shared.he2pi.com/openai/v1";

#[tauri::command]
pub async fn bifrost_models(window: WebviewWindow, token: String) -> Result<Vec<String>, String> {
    if window.label() != "workspace" || !valid_key(&token) {
        return Err("Enter a valid BiFrost API key.".into());
    }
    let client = reqwest::Client::builder()
        .redirect(reqwest::redirect::Policy::none())
        .timeout(std::time::Duration::from_secs(12))
        .build()
        .map_err(|_| "Could not initialize BiFrost connection.")?;
    let mut response = client
        .get(format!("{ENDPOINT}/models"))
        .bearer_auth(token)
        .send()
        .await
        .map_err(|_| "BiFrost is unreachable. Connect to the company network or VPN and retry.")?;
    if !response.status().is_success() {
        return Err(match response.status().as_u16() {
            401 | 403 => "BiFrost rejected this key or it does not allow model discovery.".into(),
            status => format!("BiFrost model discovery failed (HTTP {status})."),
        });
    }
    let mut bytes = Vec::new();
    while let Some(chunk) = response
        .chunk()
        .await
        .map_err(|_| "Could not read BiFrost models.")?
    {
        if bytes.len() + chunk.len() > 2_000_000 {
            return Err("BiFrost returned too much model data.".into());
        }
        bytes.extend_from_slice(&chunk);
    }
    #[derive(serde::Deserialize)]
    struct Models {
        data: Vec<Model>,
    }
    #[derive(serde::Deserialize)]
    struct Model {
        id: String,
    }
    let parsed: Models = serde_json::from_slice(&bytes)
        .map_err(|_| "BiFrost did not return an OpenAI-compatible model list.")?;
    let mut ids: Vec<String> = parsed
        .data
        .into_iter()
        .map(|model| model.id)
        .filter(|id| !id.trim().is_empty() && id.len() <= 200 && !id.chars().any(char::is_control))
        .collect();
    ids.sort();
    ids.dedup();
    if ids.is_empty() {
        return Err("No models are available for this BiFrost key.".into());
    }
    Ok(ids)
}

pub fn valid_key(token: &str) -> bool {
    !token.is_empty() && token.len() <= 8192 && token.bytes().all(|b| b.is_ascii_graphic())
}

#[cfg(test)]
mod tests {
    #[test]
    fn validates_bearer_keys_without_accepting_header_delimiters() {
        assert!(super::valid_key("sk-bf-example"));
        for key in ["", " ", "a\nb", "a\rb", "a b", "é"] {
            assert!(!super::valid_key(key));
        }
    }
}
