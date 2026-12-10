pub fn format_latex_unicode(input: &str) -> String {
    let mut out = input.trim().to_string();
    let replacements = [
        ("\\alpha", "α"),
        ("\\beta", "β"),
        ("\\sigma", "σ"),
        ("\\mu", "μ"),
        ("\\pi", "π"),
        ("\\sum", "∑"),
        ("\\int", "∫"),
        ("\\sqrt", "√"),
        ("\\infty", "∞"),
        ("\\approx", "≈"),
        ("\\leq", "≤"),
        ("\\geq", "≥"),
        ("^2", "²"),
        ("^T", "ᵀ"),
        ("^{-1}", "⁻¹"),
    ];
    for (pat, rep) in replacements {
        out = out.replace(pat, rep);
    }
    out
}

#[cfg(test)]
mod tests {
    use super::format_latex_unicode;

    #[test]
    fn formats_einstein_equation() {
        assert_eq!(format_latex_unicode("E = m c^2"), "E = m c²");
    }
}
