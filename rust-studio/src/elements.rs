use serde::{Deserialize, Serialize};
use crate::animation::ElementAnimation;
use crate::chart_engine::ChartKind;

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ElementBase {
    pub id: String,
    pub x: f32,
    pub y: f32,
    pub width: f32,
    pub height: f32,
    pub rotation: f32,
    pub opacity: f32,
    pub z_index: i32,
    pub group_id: Option<String>,
    pub animation: Option<ElementAnimation>,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize)]
pub enum ShapeKind {
    Rect,
    Rounded,
    Ellipse,
    Triangle,
    Diamond,
    Star,
    ArrowRight,
    Line,
    Callout,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ChartSeries {
    pub name: String,
    pub color: String,
    pub values: Vec<f64>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(tag = "type")]
pub enum SlideElement {
    Text {
        #[serde(flatten)]
        base: ElementBase,
        text: String,
        font_family: String,
        font_size: f32,
        bold: bool,
        italic: bool,
        color: String,
        align: String,
    },
    Shape {
        #[serde(flatten)]
        base: ElementBase,
        shape_kind: ShapeKind,
        fill: String,
        stroke: String,
        stroke_width: f32,
        label: Option<String>,
    },
    Image {
        #[serde(flatten)]
        base: ElementBase,
        src: String,
        alt: String,
    },
    Table {
        #[serde(flatten)]
        base: ElementBase,
        rows: Vec<Vec<String>>,
        header_row: bool,
    },
    Chart {
        #[serde(flatten)]
        base: ElementBase,
        chart_type: ChartKind,
        title: String,
        labels: Vec<String>,
        series: Vec<ChartSeries>,
    },
    Equation {
        #[serde(flatten)]
        base: ElementBase,
        latex: String,
        font_size: f32,
        color: String,
    },
}

impl SlideElement {
    pub fn base(&self) -> &ElementBase {
        match self {
            Self::Text { base, .. }
            | Self::Shape { base, .. }
            | Self::Image { base, .. }
            | Self::Table { base, .. }
            | Self::Chart { base, .. }
            | Self::Equation { base, .. } => base,
        }
    }

    pub fn base_mut(&mut self) -> &mut ElementBase {
        match self {
            Self::Text { base, .. }
            | Self::Shape { base, .. }
            | Self::Image { base, .. }
            | Self::Table { base, .. }
            | Self::Chart { base, .. }
            | Self::Equation { base, .. } => base,
        }
    }
}
