pub mod ai_assistant;
pub mod animation;
pub mod app;
pub mod canvas;
pub mod chart_engine;
pub mod elements;
pub mod image_engine;
pub mod pdf_export;
pub mod pptx_export;
pub mod pptx_import;
pub mod presentation;
pub mod slide;
pub mod storage;
pub mod templates;
pub mod text_engine;
pub mod transitions;
pub mod ui;

use thiserror::Error;

#[derive(Debug, Error)]
pub enum StudioError {
    #[error("I/O error: {0}")]
    Io(#[from] std::io::Error),
    #[error("Serialization error: {0}")]
    Serde(#[from] serde_json::Error),
    #[error("SQLite error: {0}")]
    Database(#[from] rusqlite::Error),
    #[error("ZIP archive error: {0}")]
    Zip(#[from] zip::result::ZipError),
    #[error("XML parse error: {0}")]
    Xml(String),
    #[error("Presentation validation error: {0}")]
    Validation(String),
}

pub type StudioResult<T> = Result<T, StudioError>;
