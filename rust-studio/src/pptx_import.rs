use std::io::{Cursor, Read};
use quick_xml::events::Event;
use quick_xml::Reader;
use zip::ZipArchive;
use crate::elements::{ElementBase, SlideElement};
use crate::presentation::Presentation;
use crate::slide::Slide;
use crate::{StudioError, StudioResult};

pub fn import_pptx_bytes(bytes: &[u8], title: &str) -> StudioResult<Presentation> {
    let reader = Cursor::new(bytes);
    let mut archive = ZipArchive::new(reader)?;
    let mut pres = Presentation::new(title);
    pres.slides.clear();

    let mut slide_names: Vec<String> = (0..archive.len())
        .filter_map(|i| {
            let name = archive.by_index(i).ok()?.name().to_string();
            if name.starts_with("ppt/slides/slide") && name.ends_with(".xml") {
                Some(name)
            } else {
                None
            }
        })
        .collect();
    slide_names.sort();

    if slide_names.is_empty() {
        return Err(StudioError::Xml("No slides found inside PPTX archive".into()));
    }

    for (idx, name) in slide_names.iter().enumerate() {
        let mut file = archive.by_name(name)?;
        let mut xml = String::new();
        file.read_to_string(&mut xml)?;

        let mut slide = Slide::new(format!("Slide {}", idx + 1));
        let mut xml_reader = Reader::from_str(&xml);
        let mut in_text = false;
        let mut collected_texts = Vec::new();

        loop {
            match xml_reader.read_event() {
                Ok(Event::Start(e)) if e.name().as_ref() == b"a:t" => in_text = true,
                Ok(Event::End(e)) if e.name().as_ref() == b"a:t" => in_text = false,
                Ok(Event::Text(e)) if in_text => {
                    if let Ok(t) = e.unescape() {
                        let s = t.trim();
                        if !s.is_empty() {
                            collected_texts.push(s.to_string());
                        }
                    }
                }
                Ok(Event::Eof) => break,
                Err(err) => return Err(StudioError::Xml(err.to_string())),
                _ => {}
            }
        }

        if !collected_texts.is_empty() {
            slide.add_element(SlideElement::Text {
                base: ElementBase {
                    id: uuid::Uuid::new_v4().to_string(),
                    x: 64.0,
                    y: 72.0,
                    width: 820.0,
                    height: 360.0,
                    rotation: 0.0,
                    opacity: 1.0,
                    z_index: 1,
                    group_id: None,
                    animation: None,
                },
                text: collected_texts.join("\n"),
                font_family: "DM Sans".into(),
                font_size: 20.0,
                bold: false,
                italic: false,
                color: "#0F172A".into(),
                align: "left".into(),
            });
        }
        pres.slides.push(slide);
    }

    Ok(pres)
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::pptx_export::export_pptx_bytes;

    #[test]
    fn round_trips_pptx_in_rust() {
        let mut pres = Presentation::new("Rust PPTX Test");
        pres.slides[0].add_element(SlideElement::Text {
            base: ElementBase {
                id: "t1".into(),
                x: 40.0,
                y: 40.0,
                width: 400.0,
                height: 80.0,
                rotation: 0.0,
                opacity: 1.0,
                z_index: 1,
                group_id: None,
                animation: None,
            },
            text: "Hello Open XML".into(),
            font_family: "DM Sans".into(),
            font_size: 24.0,
            bold: true,
            italic: false,
            color: "#0F172A".into(),
            align: "left".into(),
        });

        let bytes = export_pptx_bytes(&pres).unwrap();
        let imported = import_pptx_bytes(&bytes, "Rust PPTX Test").unwrap();
        assert_eq!(imported.slides.len(), 1);
    }
}
