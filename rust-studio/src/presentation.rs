use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize)]
pub enum AspectRatio {
    Widescreen16x9,
    Standard4x3,
    Custom,
}

#[derive(Debug, Clone, Copy, Serialize, Deserialize)]
pub struct SlideDimensions {
    pub aspect_ratio: AspectRatio,
    pub width: f32,
    pub height: f32,
}

impl Default for SlideDimensions {
    fn default() -> Self {
        Self {
            aspect_ratio: AspectRatio::Widescreen16x9,
            width: 960.0,
            height: 540.0,
        }
    }
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ThemeSpec {
    pub id: String,
    pub name: String,
    pub background: String,
    pub surface: String,
    pub primary_text: String,
    pub accent: String,
    pub heading_font: String,
    pub body_font: String,
}

impl Default for ThemeSpec {
    fn default() -> Self {
        Self {
            id: "slate-executive".into(),
            name: "Slate Executive".into(),
            background: "#FFFFFF".into(),
            surface: "#F8FAFC".into(),
            primary_text: "#0F172A".into(),
            accent: "#2563EB".into(),
            heading_font: "Plus Jakarta Sans".into(),
            body_font: "DM Sans".into(),
        }
    }
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Presentation {
    pub id: String,
    pub title: String,
    pub author: String,
    pub dimensions: SlideDimensions,
    pub theme: ThemeSpec,
    pub slides: Vec<crate::slide::Slide>,
    pub updated_at: String,
}

impl Presentation {
    pub fn new(title: impl Into<String>) -> Self {
        Self {
            id: uuid::Uuid::new_v4().to_string(),
            title: title.into(),
            author: "Studio User".into(),
            dimensions: SlideDimensions::default(),
            theme: ThemeSpec::default(),
            slides: vec![crate::slide::Slide::new("Title Slide")],
            updated_at: chrono::Utc::now().to_rfc3339(),
        }
    }

    pub fn duplicate_slide(&mut self, index: usize) -> Option<usize> {
        let slide = self.slides.get(index)?.clone();
        let mut cloned = slide;
        cloned.id = uuid::Uuid::new_v4().to_string();
        cloned.title = format!("{} (Copy)", cloned.title);
        let target = index + 1;
        self.slides.insert(target, cloned);
        Some(target)
    }

    pub fn reorder_slide(&mut self, from: usize, to: usize) {
        if from < self.slides.len() && to < self.slides.len() && from != to {
            let item = self.slides.remove(from);
            self.slides.insert(to, item);
        }
    }
}
