use rust_presentation_studio::app::PresentationStudioApp;

fn main() -> eframe::Result<()> {
    let options = eframe::NativeOptions {
        viewport: eframe::egui::ViewportBuilder::default()
            .with_inner_size([1440.0, 900.0])
            .with_title("Rust Presentation Studio"),
        ..Default::default()
    };

    eframe::run_native(
        "Rust Presentation Studio",
        options,
        Box::new(|cc| Ok(Box::new(PresentationStudioApp::new(cc)))),
    )
}
