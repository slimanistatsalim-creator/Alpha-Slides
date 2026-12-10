use crate::elements::SlideElement;
use crate::slide::Slide;

pub struct CanvasController {
    pub zoom: f32,
    pub show_grid: bool,
    pub selected_ids: Vec<String>,
}

impl Default for CanvasController {
    fn default() -> Self {
        Self {
            zoom: 1.0,
            show_grid: false,
            selected_ids: Vec::new(),
        }
    }
}

impl CanvasController {
    pub fn hit_test<'a>(&self, slide: &'a Slide, x: f32, y: f32) -> Option<&'a SlideElement> {
        slide
            .sorted_elements()
            .into_iter()
            .rev()
            .find(|el| {
                let b = el.base();
                x >= b.x && x <= b.x + b.width && y >= b.y && y <= b.y + b.height
            })
    }

    pub fn align_center_horizontal(slide: &mut Slide, ids: &[String], canvas_width: f32) {
        for el in &mut slide.elements {
            let b = el.base_mut();
            if ids.contains(&b.id) {
                b.x = (canvas_width - b.width) / 2.0;
            }
        }
    }
}
