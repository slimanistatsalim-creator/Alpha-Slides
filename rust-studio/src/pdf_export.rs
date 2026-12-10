use std::io::BufWriter;
use std::path::Path;
use printpdf::{BuiltinFont, Mm, PdfDocument};
use crate::elements::SlideElement;
use crate::presentation::Presentation;
use crate::StudioResult;

pub fn export_pdf_to_path(pres: &Presentation, out_path: &Path) -> StudioResult<()> {
    let w_mm = Mm(pres.dimensions.width * 0.264583);
    let h_mm = Mm(pres.dimensions.height * 0.264583);
    let (doc, page1, layer1) = PdfDocument::new(&pres.title, w_mm, h_mm, "Slide 1");
    let font = doc
        .add_builtin_font(BuiltinFont::Helvetica)
        .map_err(|e| crate::StudioError::Validation(e.to_string()))?;

    for (idx, slide) in pres.slides.iter().enumerate() {
        let (page, layer) = if idx == 0 {
            (page1, layer1)
        } else {
            doc.add_page(w_mm, h_mm, format!("Slide {}", idx + 1))
        };
        let current_layer = doc.get_page(page).get_layer(layer);

        for el in slide.sorted_elements() {
            if let SlideElement::Text { base, text, font_size, .. } = el {
                let y_mm = h_mm.0 - (base.y * 0.264583) - 6.0;
                current_layer.use_text(
                    text,
                    *font_size * 0.75,
                    Mm(base.x * 0.264583),
                    Mm(y_mm.max(4.0)),
                    &font,
                );
            }
        }
    }

    let file = std::fs::File::create(out_path)?;
    doc.save(&mut BufWriter::new(file))
        .map_err(|e| crate::StudioError::Validation(e.to_string()))?;
    Ok(())
}
