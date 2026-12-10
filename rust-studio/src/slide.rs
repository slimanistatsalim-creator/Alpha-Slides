use serde::{Deserialize, Serialize};
use crate::elements::SlideElement;
use crate::transitions::SlideTransition;

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Slide {
    pub id: String,
    pub title: String,
    pub background_color: String,
    pub transition: SlideTransition,
    pub notes: String,
    pub elements: Vec<SlideElement>,
}

impl Slide {
    pub fn new(title: impl Into<String>) -> Self {
        Self {
            id: uuid::Uuid::new_v4().to_string(),
            title: title.into(),
            background_color: "#FFFFFF".into(),
            transition: SlideTransition::default(),
            notes: String::new(),
            elements: Vec::new(),
        }
    }

    pub fn add_element(&mut self, element: SlideElement) {
        self.elements.push(element);
    }

    pub fn sorted_elements(&self) -> Vec<&SlideElement> {
        let mut refs: Vec<&SlideElement> = self.elements.iter().collect();
        refs.sort_by_key(|el| el.base().z_index);
        refs
    }
}
