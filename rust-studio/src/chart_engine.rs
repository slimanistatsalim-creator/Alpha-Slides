use serde::{Deserialize, Serialize};
use crate::elements::ChartSeries;
use crate::{StudioError, StudioResult};

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize)]
pub enum ChartKind {
    Bar,
    Line,
    Pie,
    Scatter,
    Histogram,
    Area,
    BoxPlot,
    Heatmap,
}

#[derive(Debug, Clone, Copy, PartialEq)]
pub struct BoxPlotStats {
    pub min: f64,
    pub q1: f64,
    pub median: f64,
    pub q3: f64,
    pub max: f64,
}

pub fn compute_boxplot(values: &[f64]) -> BoxPlotStats {
    if values.is_empty() {
        return BoxPlotStats {
            min: 0.0,
            q1: 0.0,
            median: 0.0,
            q3: 0.0,
            max: 0.0,
        };
    }
    let mut sorted = values.to_vec();
    sorted.sort_by(|a, b| a.partial_cmp(b).unwrap_or(std::cmp::Ordering::Equal));
    let quantile = |p: f64| -> f64 {
        let idx = (sorted.len() - 1) as f64 * p;
        let lo = idx.floor() as usize;
        let hi = idx.ceil() as usize;
        if lo == hi {
            sorted[lo]
        } else {
            sorted[lo] * (hi as f64 - idx) + sorted[hi] * (idx - lo as f64)
        }
    };
    BoxPlotStats {
        min: sorted[0],
        q1: quantile(0.25),
        median: quantile(0.5),
        q3: quantile(0.75),
        max: sorted[sorted.len() - 1],
    }
}

pub fn parse_csv_series(csv_text: &str) -> StudioResult<(Vec<String>, Vec<ChartSeries>)> {
    let lines: Vec<&str> = csv_text.lines().map(str::trim).filter(|l| !l.is_empty()).collect();
    if lines.len() < 2 {
        return Err(StudioError::Validation("CSV requires header and data rows".into()));
    }
    let headers: Vec<&str> = lines[0].split(',').map(str::trim).collect();
    if headers.len() < 2 {
        return Err(StudioError::Validation("CSV requires at least 2 columns".into()));
    }
    let palette = ["#2563EB", "#0D9488", "#D97706", "#6366F1"];
    let mut labels = Vec::new();
    let mut cols: Vec<Vec<f64>> = vec![Vec::new(); headers.len() - 1];

    for line in &lines[1..] {
        let parts: Vec<&str> = line.split(',').map(str::trim).collect();
        labels.push(parts.first().copied().unwrap_or("").to_string());
        for (i, col) in cols.iter_mut().enumerate() {
            let val = parts.get(i + 1).and_then(|s| s.parse::<f64>().ok()).unwrap_or(0.0);
            col.push(val);
        }
    }

    let series = headers[1..]
        .iter()
        .enumerate()
        .map(|(i, name)| ChartSeries {
            name: (*name).to_string(),
            color: palette[i % palette.len()].to_string(),
            values: cols[i].clone(),
        })
        .collect();

    Ok((labels, series))
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn boxplot_computes_exact_quartiles() {
        let stats = compute_boxplot(&[10.0, 20.0, 30.0, 40.0, 50.0]);
        assert_eq!(stats.min, 10.0);
        assert_eq!(stats.q1, 20.0);
        assert_eq!(stats.median, 30.0);
        assert_eq!(stats.q3, 40.0);
        assert_eq!(stats.max, 50.0);
    }

    #[test]
    fn parses_csv_chart_data() {
        let (labels, series) = parse_csv_series("Q,Rev,Cost\nQ1,42,20\nQ2,50,24").unwrap();
        assert_eq!(labels, vec!["Q1", "Q2"]);
        assert_eq!(series[0].values, vec![42.0, 50.0]);
    }
}
