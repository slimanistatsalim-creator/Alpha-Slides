use serde::{Deserialize, Serialize};
use crate::{StudioError, StudioResult};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct AiRequest {
    pub topic: String,
    pub slide_count: usize,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct AiOutlineSlide {
    pub title: String,
    pub bullets: Vec<String>,
    pub speaker_notes: String,
}

pub struct AiAssistantClient {
    endpoint: String,
    api_key: String,
    http: reqwest::Client,
}

impl AiAssistantClient {
    pub fn new(endpoint: impl Into<String>, api_key: impl Into<String>) -> Self {
        Self {
            endpoint: endpoint.into(),
            api_key: api_key.into(),
            http: reqwest::Client::new(),
        }
    }

    pub async fn generate_outline(&self, req: &AiRequest) -> StudioResult<Vec<AiOutlineSlide>> {
        if self.api_key.trim().is_empty() {
            return Err(StudioError::Validation("AI API key is not configured".into()));
        }
        let resp = self
            .http
            .post(&self.endpoint)
            .bearer_auth(&self.api_key)
            .json(req)
            .send()
            .await
            .map_err(|e| StudioError::Validation(e.to_string()))?;

        resp.json::<Vec<AiOutlineSlide>>()
            .await
            .map_err(|e| StudioError::Validation(e.to_string()))
    }
}
