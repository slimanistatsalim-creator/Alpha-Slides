use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize)]
pub enum TransitionKind {
    None,
    Fade,
    Push,
    Wipe,
    Split,
    Morph,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct SlideTransition {
    pub kind: TransitionKind,
    pub duration_ms: u32,
}

impl Default for SlideTransition {
    fn default() -> Self {
        Self {
            kind: TransitionKind::Fade,
            duration_ms: 400,
        }
    }
}
