use crate::elements::{ElementBase, SlideElement};
use crate::presentation::{Presentation, ThemeSpec};
use crate::slide::Slide;

pub fn builtin_templates() -> Vec<(&'static str, &'static str, Presentation)> {
    let mut exec = Presentation::new("Executive Strategy Review");
    exec.slides[0].elements.push(SlideElement::Text {
        base: ElementBase {
            id: uuid::Uuid::new_v4().to_string(),
            x: 64.0,
            y: 140.0,
            width: 800.0,
            height: 96.0,
            rotation: 0.0,
            opacity: 1.0,
            z_index: 1,
            group_id: None,
            animation: None,
        },
        text: "Enterprise Growth & Operational Architecture".into(),
        font_family: "Plus Jakarta Sans".into(),
        font_size: 36.0,
        bold: true,
        italic: false,
        color: "#0F172A".into(),
        align: "left".into(),
    });

    let mut academic = Presentation::new("Academic Research & Thesis");
    academic.theme = ThemeSpec {
        id: "oxford-ivory".into(),
        name: "Oxford Ivory".into(),
        background: "#FAF9F6".into(),
        surface: "#F1EFEA".into(),
        primary_text: "#1C1917".into(),
        accent: "#B45309".into(),
        heading_font: "Plus Jakarta Sans".into(),
        body_font: "DM Sans".into(),
    };
    academic.slides[0] = Slide::new("Thesis Title");

    vec![
        ("business-executive", "Business", exec),
        ("academic-research", "Academic", academic),
    ]
}
