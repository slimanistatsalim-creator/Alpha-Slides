use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize)]
pub enum AnimationKind {
    None,
    Appear,
    Fade,
    FlyInLeft,
    FlyInUp,
    Zoom,
    Rotate,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ElementAnimation {
    pub kind: AnimationKind,
    pub duration_ms: u32,
    pub delay_ms: u32,
    pub order: u32,
}

impl ElementAnimation {
    pub fn progress_at(&self, elapsed_ms: u32) -> f32 {
        if elapsed_ms <= self.delay_ms {
            return 0.0;
        }
        let dt = elapsed_ms - self.delay_ms;
        if self.duration_ms == 0 {
            return 1.0;
        }
        (dt as f32 / self.duration_ms as f32).clamp(0.0, 1.0)
    }
}
