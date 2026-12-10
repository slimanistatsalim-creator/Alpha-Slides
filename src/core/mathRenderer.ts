const GREEK_MAP: Record<string, string> = {
  alpha: 'α',
  beta: 'β',
  gamma: 'γ',
  delta: 'δ',
  epsilon: 'ε',
  theta: 'θ',
  lambda: 'λ',
  mu: 'μ',
  pi: 'π',
  rho: 'ρ',
  sigma: 'σ',
  tau: 'τ',
  phi: 'φ',
  omega: 'ω',
  Delta: 'Δ',
  Sigma: 'Σ',
  Omega: 'Ω',
  sum: '∑',
  prod: '∏',
  int: '∫',
  partial: '∂',
  nabla: '∇',
  infty: '∞',
  approx: '≈',
  neq: '≠',
  leq: '≤',
  geq: '≥',
  pm: '±',
  times: '×',
  cdot: '·',
  div: '÷',
  rightarrow: '→',
  leftarrow: '←',
  leftrightarrow: '↔',
  in: '∈',
  forall: '∀',
  exists: '∃',
  sqrt: '√',
};

const SUPERSCRIPTS: Record<string, string> = {
  '0': '⁰',
  '1': '¹',
  '2': '²',
  '3': '³',
  '4': '⁴',
  '5': '⁵',
  '6': '⁶',
  '7': '⁷',
  '8': '⁸',
  '9': '⁹',
  '+': '⁺',
  '-': '⁻',
  '=': '⁼',
  '(': '⁽',
  ')': '⁾',
  n: 'ⁿ',
  i: 'ⁱ',
  T: 'ᵀ',
};

const SUBSCRIPTS: Record<string, string> = {
  '0': '₀',
  '1': '₁',
  '2': '₂',
  '3': '₃',
  '4': '₄',
  '5': '₅',
  '6': '₆',
  '7': '₇',
  '8': '₈',
  '9': '₉',
  '+': '₊',
  '-': '₋',
  i: 'ᵢ',
  j: 'ⱼ',
  k: 'ₖ',
  n: 'ₙ',
  x: 'ₓ',
};

function mapChars(str: string, table: Record<string, string>): string {
  return [...str].map((ch) => table[ch] ?? ch).join('');
}

/**
 * Converts LaTeX-like mathematical notation into clean Unicode-typeset math strings
 * suitable for both React canvas rendering and standalone SVG/PDF export.
 */
export function formatLatexToUnicode(input: string): string {
  let out = input.trim();

  // Fractions: \frac{a}{b} -> (a)/(b) or a/b
  out = out.replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, '($1)/($2)');
  // Square roots: \sqrt{x} -> √(x)
  out = out.replace(/\\sqrt\{([^{}]+)\}/g, '√($1)');
  // Hats & bars: \hat{y}, \bar{x}
  out = out.replace(/\\hat\{([^{}]+)\}/g, '$1\u0302');
  out = out.replace(/\\bar\{([^{}]+)\}/g, '$1\u0304');
  out = out.replace(/\\vec\{([^{}]+)\}/g, '$1\u20d7');

  // Named LaTeX symbols
  out = out.replace(/\\([a-zA-Z]+)/g, (_m, name: string) => GREEK_MAP[name] ?? name);

  // Superscripts _{...} and ^{...}
  out = out.replace(/\^\{([^{}]+)\}/g, (_m, inner: string) => mapChars(inner, SUPERSCRIPTS));
  out = out.replace(/\^([a-zA-Z0-9+-])/g, (_m, ch: string) => SUPERSCRIPTS[ch] ?? `^${ch}`);

  out = out.replace(/_\{([^{}]+)\}/g, (_m, inner: string) => mapChars(inner, SUBSCRIPTS));
  out = out.replace(/_([a-zA-Z0-9+-])/g, (_m, ch: string) => SUBSCRIPTS[ch] ?? `_${ch}`);

  return out;
}

export const EQUATION_PRESETS: { label: string; latex: string }[] = [
  { label: 'OLS Estimator', latex: '\\hat{\\beta} = (X^T X)^{-1} X^T y' },
  { label: 'Normal PDF', latex: 'f(x) = \\frac{1}{\\sigma\\sqrt{2\\pi}} e^{-\\frac{1}{2}((x-\\mu)/\\sigma)^2}' },
  { label: 'Mass-Energy', latex: 'E = m c^2' },
  { label: 'Bayes Theorem', latex: 'P(A|B) = \\frac{P(B|A) P(A)}{P(B)}' },
  { label: 'Fourier Transform', latex: '\\hat{f}(\\omega) = \\int_{-\\infty}^{\\infty} f(t) e^{-i\\omega t} dt' },
  { label: 'Sample Variance', latex: 's^2 = \\frac{1}{n-1} \\sum_{i=1}^{n} (x_i - \\bar{x})^2' },
];
