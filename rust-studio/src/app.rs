use eframe::egui;
use crate::canvas::CanvasController;
use crate::presentation::Presentation;
use crate::slide::Slide;

pub struct PresentationStudioApp {
    pub presentation: Presentation,
    pub active_slide_index: usize,
    pub canvas: CanvasController,
    pub dark_mode: bool,
    pub slideshow_active: bool,
    pub undo_stack: Vec<Presentation>,
    pub redo_stack: Vec<Presentation>,
}

impl PresentationStudioApp {
    pub fn new(_cc: &eframe::CreationContext<'_>) -> Self {
        Self {
            presentation: Presentation::new("Rust Presentation Studio"),
            active_slide_index: 0,
            canvas: CanvasController::default(),
            dark_mode: false,
            slideshow_active: false,
            undo_stack: Vec::new(),
            redo_stack: Vec::new(),
        }
    }

    pub fn add_blank_slide(&mut self) {
        self.undo_stack.push(self.presentation.clone());
        self.redo_stack.clear();
        let next_num = self.presentation.slides.len() + 1;
        self.presentation.slides.push(Slide::new(format!("Slide {}", next_num)));
        self.active_slide_index = self.presentation.slides.len() - 1;
    }

    pub fn export_current_pptx(&self) -> crate::StudioResult<Vec<u8>> {
        crate::pptx_export::export_pptx_bytes(&self.presentation)
    }
}

impl eframe::App for PresentationStudioApp {
    fn update(&mut self, ctx: &egui::Context, _frame: &mut eframe::Frame) {
        if self.dark_mode {
            ctx.set_visuals(egui::Visuals::dark());
        } else {
            ctx.set_visuals(egui::Visuals::light());
        }
        crate::ui::render_workspace(self, ctx);
    }
}
