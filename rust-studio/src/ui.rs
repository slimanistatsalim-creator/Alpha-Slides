use egui::{CentralPanel, Context, SidePanel, TopBottomPanel};
use crate::app::PresentationStudioApp;

pub fn render_workspace(app: &mut PresentationStudioApp, ctx: &Context) {
    TopBottomPanel::top("top_ribbon").show(ctx, |ui| {
        ui.horizontal(|ui| {
            ui.heading(&app.presentation.title);
            ui.separator();
            if ui.button("New Slide").clicked() {
                app.add_blank_slide();
            }
            if ui.button("Export PPTX").clicked() {
                let _ = app.export_current_pptx();
            }
            if ui.button("Present").clicked() {
                app.slideshow_active = !app.slideshow_active;
            }
            ui.with_layout(egui::Layout::right_to_left(egui::Align::Center), |ui| {
                let label = if app.dark_mode { "Light Mode" } else { "Dark Mode" };
                if ui.button(label).clicked() {
                    app.dark_mode = !app.dark_mode;
                }
            });
        });
    });

    SidePanel::left("slide_thumbnails").default_width(210.0).show(ctx, |ui| {
        ui.label(format!("Slides ({})", app.presentation.slides.len()));
        ui.separator();
        for (idx, slide) in app.presentation.slides.iter().enumerate() {
            let selected = idx == app.active_slide_index;
            if ui.selectable_label(selected, format!("{}. {}", idx + 1, slide.title)).clicked() {
                app.active_slide_index = idx;
            }
        }
    });

    SidePanel::right("properties_inspector").default_width(260.0).show(ctx, |ui| {
        ui.label("Properties Inspector");
        ui.separator();
        if let Some(slide) = app.presentation.slides.get_mut(app.active_slide_index) {
            ui.label("Slide Title");
            ui.text_edit_singleline(&mut slide.title);
            ui.label("Speaker Notes");
            ui.text_edit_multiline(&mut slide.notes);
        }
    });

    CentralPanel::default().show(ctx, |ui| {
        if let Some(slide) = app.presentation.slides.get(app.active_slide_index) {
            ui.centered_and_justified(|ui| {
                ui.label(format!(
                    "Canvas: {} ({} elements) · Zoom {:.0}%",
                    slide.title,
                    slide.elements.len(),
                    app.canvas.zoom * 100.0
                ));
            });
        }
    });
}
