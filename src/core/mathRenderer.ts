const GREEK_MAP: Record<string, string> = {
  alpha: 'α',
  beta: 'β',
  gamma: 'γ',
  delta: 'δ',
  epsilon: 'ε',
  varepsilon: 'ε',
  zeta: 'ζ',
  eta: 'η',
  theta: 'θ',
  kappa: 'κ',
  lambda: 'λ',
  mu: 'μ',
  nu: 'ν',
  xi: 'ξ',
  pi: 'π',
  rho: 'ρ',
  sigma: 'σ',
  tau: 'τ',
  phi: 'φ',
  chi: 'χ',
  psi: 'ψ',
  omega: 'ω',
  Gamma: 'Γ',
  Delta: 'Δ',
  Theta: 'Θ',
  Lambda: 'Λ',
  Xi: 'Ξ',
  Pi: 'Π',
  Sigma: 'Σ',
  Phi: 'Φ',
  Psi: 'Ψ',
  Omega: 'Ω',
  sum: '∑',
  prod: '∏',
  int: '∫',
  iint: '∬',
  oint: '∮',
  partial: '∂',
  nabla: '∇',
  infty: '∞',
  approx: '≈',
  equiv: '≡',
  sim: '∼',
  propto: '∝',
  neq: '≠',
  leq: '≤',
  geq: '≥',
  ll: '≪',
  gg: '≫',
  pm: '±',
  mp: '∓',
  times: '×',
  cdot: '·',
  div: '÷',
  rightarrow: '→',
  leftarrow: '←',
  leftrightarrow: '↔',
  Rightarrow: '⇒',
  Leftrightarrow: '⇔',
  in: '∈',
  notin: '∉',
  subset: '⊂',
  cup: '∪',
  cap: '∩',
  forall: '∀',
  exists: '∃',
  sqrt: '√',
  log: 'log',
  ln: 'ln',
  exp: 'exp',
  lim: 'lim',
  sin: 'sin',
  cos: 'cos',
  tan: 'tan',
  max: 'max',
  min: 'min',
  det: 'det',
  quad: '  ',
  cdotp: '·',
  ldots: '…',
  dots: '…',
  mid: '|',
  vartheta: 'ϑ',
  varphi: 'ϕ',
  ell: 'ℓ',
  hbar: 'ℏ',
  prime: '′',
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
  k: 'ᵏ',
  x: 'ˣ',
  t: 'ᵗ',
  '*': '⁎',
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
  '=': '₌',
  '(': '₍',
  ')': '₎',
  i: 'ᵢ',
  j: 'ⱼ',
  k: 'ₖ',
  n: 'ₙ',
  x: 'ₓ',
  m: 'ₘ',
  t: 'ₜ',
  s: 'ₛ',
  p: 'ₚ',
  r: 'ᵣ',
  a: 'ₐ',
  e: 'ₑ',
  o: 'ₒ',
  u: 'ᵤ',
  v: 'ᵥ',
  h: 'ₕ',
  l: 'ₗ',
  b: 'b',
  w: 'w',
  y: 'y',
  c: 'c',
  d: 'd',
  f: 'f',
  g: 'g',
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

  // Spacing tokens
  out = out.replace(/\\[,;:!]/g, ' ');

  // Nested/simple fractions: run twice so simple nested fractions resolve
  for (let i = 0; i < 2; i++) {
    out = out.replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, '($1)/($2)');
  }
  // Square roots: \sqrt{x} -> √(x)
  out = out.replace(/\\sqrt\{([^{}]+)\}/g, '√($1)');
  // Hats, bars, tildes, vectors, text
  out = out.replace(/\\(?:hat|widehat)\{([^{}]+)\}/g, '$1\u0302');
  out = out.replace(/\\bar\{([^{}]+)\}/g, '$1\u0304');
  out = out.replace(/\\tilde\{([^{}]+)\}/g, '$1\u0303');
  out = out.replace(/\\vec\{([^{}]+)\}/g, '$1\u20d7');
  out = out.replace(/\\text\{([^{}]+)\}/g, '$1');
  out = out.replace(/\\mathrm\{([^{}]+)\}/g, '$1');

  // Named LaTeX symbols
  out = out.replace(/\\([a-zA-Z]+)/g, (_m, name: string) => GREEK_MAP[name] ?? name);

  // Superscripts ^{...} and ^x
  out = out.replace(/\^\{([^{}]+)\}/g, (_m, inner: string) => mapChars(inner, SUPERSCRIPTS));
  out = out.replace(/\^([a-zA-Z0-9+-])/g, (_m, ch: string) => SUPERSCRIPTS[ch] ?? `^${ch}`);

  // Subscripts _{...} and _x
  out = out.replace(/_\{([^{}]+)\}/g, (_m, inner: string) => mapChars(inner, SUBSCRIPTS));
  out = out.replace(/_([a-zA-Z0-9+-])/g, (_m, ch: string) => SUBSCRIPTS[ch] ?? `_${ch}`);

  return out;
}

export type EquationCategory =
  | 'All'
  | 'Calculus & Algebra'
  | 'Linear Algebra'
  | 'Statistics & Prob.'
  | 'Physics'
  | 'Chemistry'
  | 'CS & AI / ML'
  | 'Finance & Econ.'
  | 'Biology & Med.';

export interface EquationPreset {
  label: string;
  latex: string;
  category: Exclude<EquationCategory, 'All'>;
  description?: string;
}

export const EQUATION_CATEGORIES: EquationCategory[] = [
  'All',
  'Calculus & Algebra',
  'Linear Algebra',
  'Statistics & Prob.',
  'Physics',
  'Chemistry',
  'CS & AI / ML',
  'Finance & Econ.',
  'Biology & Med.',
];

export const EQUATION_PRESETS: EquationPreset[] = [
  // Statistics & Prob.
  { label: 'OLS Estimator', latex: '\\hat{\\beta} = (X^T X)^{-1} X^T y', category: 'Statistics & Prob.', description: 'Ordinary least squares regression coefficients' },
  { label: 'Normal PDF', latex: 'f(x) = \\frac{1}{\\sigma\\sqrt{2\\pi}} e^{-\\frac{1}{2}((x-\\mu)/\\sigma)^2}', category: 'Statistics & Prob.', description: 'Gaussian probability density function' },
  { label: 'Bayes Theorem', latex: 'P(A|B) = \\frac{P(B|A) P(A)}{P(B)}', category: 'Statistics & Prob.', description: 'Conditional posterior probability' },
  { label: 'Sample Variance', latex: 's^2 = \\frac{1}{n-1} \\sum_{i=1}^{n} (x_i - \\bar{x})^2', category: 'Statistics & Prob.', description: 'Unbiased sample variance estimator' },
  { label: 'Z-Score', latex: 'z = \\frac{x - \\mu}{\\sigma}', category: 'Statistics & Prob.', description: 'Standardized score from the mean' },
  { label: 'Confidence Interval', latex: 'CI = \\bar{x} \\pm z_{\\alpha/2} \\frac{s}{\\sqrt{n}}', category: 'Statistics & Prob.', description: 'Mean confidence interval bounds' },
  { label: 'Binomial PMF', latex: 'P(X=k) = C(n,k) p^k (1-p)^{n-k}', category: 'Statistics & Prob.', description: 'Discrete probability of k successes' },
  { label: 'Pearson Correlation', latex: 'r = \\frac{\\sum (x_i - \\bar{x})(y_i - \\bar{y})}{\\sqrt{\\sum(x_i-\\bar{x})^2 \\sum(y_i-\\bar{y})^2}}', category: 'Statistics & Prob.', description: 'Linear correlation coefficient' },
  { label: 'Chi-Square Test', latex: '\\chi^2 = \\sum \\frac{(O_i - E_i)^2}{E_i}', category: 'Statistics & Prob.', description: 'Goodness-of-fit test statistic' },

  // Calculus & Algebra
  { label: 'Quadratic Formula', latex: 'x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}', category: 'Calculus & Algebra', description: 'Roots of ax² + bx + c = 0' },
  { label: 'Pythagorean Theorem', latex: 'a^2 + b^2 = c^2', category: 'Calculus & Algebra', description: 'Right triangle side relationship' },
  { label: 'Euler Identity', latex: 'e^{i\\pi} + 1 = 0', category: 'Calculus & Algebra', description: 'Links five fundamental constants' },
  { label: 'Derivative Definition', latex: 'f\'(x) = \\lim_{h \\rightarrow 0} \\frac{f(x+h) - f(x)}{h}', category: 'Calculus & Algebra', description: 'Instantaneous rate of change' },
  { label: 'Integration by Parts', latex: '\\int u dv = uv - \\int v du', category: 'Calculus & Algebra', description: 'Product rule integral form' },
  { label: 'Taylor Series', latex: 'f(x) = \\sum_{n=0}^{\\infty} \\frac{f^{(n)}(a)}{n!} (x-a)^n', category: 'Calculus & Algebra', description: 'Polynomial power expansion' },

  // Linear Algebra
  { label: 'Eigenvalue Equation', latex: 'A \\vec{v} = \\lambda \\vec{v}', category: 'Linear Algebra', description: 'Characteristic vectors & scalars' },
  { label: 'Cosine Similarity', latex: '\\cos(\\theta) = \\frac{\\vec{a} \\cdot \\vec{b}}{||a|| \\cdot ||b||}', category: 'Linear Algebra', description: 'Vector angle similarity metric' },
  { label: 'Determinant 2×2', latex: '\\det(A) = ad - bc', category: 'Linear Algebra', description: 'Area scaling factor of 2×2 matrix' },
  { label: 'SVD Decomposition', latex: 'A = U \\Sigma V^T', category: 'Linear Algebra', description: 'Singular value matrix factorization' },
  { label: 'Projection Matrix', latex: 'P = X (X^T X)^{-1} X^T', category: 'Linear Algebra', description: 'Orthogonal hat projection matrix' },

  // Physics
  { label: 'Mass-Energy', latex: 'E = m c^2', category: 'Physics', description: 'Einstein special relativity relation' },
  { label: 'Newton 2nd Law', latex: '\\vec{F} = m \\vec{a}', category: 'Physics', description: 'Force equals mass times acceleration' },
  { label: 'Kinetic Energy', latex: 'E_k = \\frac{1}{2} m v^2', category: 'Physics', description: 'Classical translational energy' },
  { label: 'Universal Gravitation', latex: 'F = G \\frac{m_1 m_2}{r^2}', category: 'Physics', description: 'Gravitational attraction between masses' },
  { label: 'Ohm Law', latex: 'V = I \\cdot R', category: 'Physics', description: 'Voltage, current, and resistance' },
  { label: 'Ideal Gas Law', latex: 'P V = n R T', category: 'Physics', description: 'Thermodynamic state equation' },
  { label: 'Schrödinger Equation', latex: 'i\\hbar \\frac{\\partial \\psi}{\\partial t} = \\hat{H} \\psi', category: 'Physics', description: 'Quantum wave function evolution' },
  { label: 'Wave Speed', latex: 'v = \\lambda \\cdot f', category: 'Physics', description: 'Wavelength times frequency' },

  // Chemistry
  { label: 'Gibbs Free Energy', latex: '\\Delta G = \\Delta H - T \\Delta S', category: 'Chemistry', description: 'Reaction spontaneity criterion' },
  { label: 'Henderson-Hasselbalch', latex: 'pH = pK_a + \\log([A^-]/[HA])', category: 'Chemistry', description: 'Buffer solution pH estimate' },
  { label: 'Arrhenius Equation', latex: 'k = A e^{-E_a / (R T)}', category: 'Chemistry', description: 'Temperature effect on rate constant' },
  { label: 'Nernst Equation', latex: 'E = E^0 - \\frac{RT}{nF} \\ln(Q)', category: 'Chemistry', description: 'Electrochemical cell potential' },

  // CS & AI / ML
  { label: 'Fourier Transform', latex: '\\hat{f}(\\omega) = \\int_{-\\infty}^{\\infty} f(t) e^{-i\\omega t} dt', category: 'CS & AI / ML', description: 'Frequency-domain signal decomposition' },
  { label: 'Softmax Function', latex: '\\sigma(z_i) = \\frac{e^{z_i}}{\\sum_j e^{z_j}}', category: 'CS & AI / ML', description: 'Multi-class probability normalization' },
  { label: 'Cross-Entropy Loss', latex: 'L = -\\sum y_i \\log(\\hat{y}_i)', category: 'CS & AI / ML', description: 'Classification training objective' },
  { label: 'Gradient Descent', latex: '\\theta_{t+1} = \\theta_t - \\eta \\nabla L(\\theta_t)', category: 'CS & AI / ML', description: 'Iterative parameter update rule' },
  { label: 'Attention Mechanism', latex: 'Attn(Q,K,V) = softmax(\\frac{QK^T}{\\sqrt{d_k}}) V', category: 'CS & AI / ML', description: 'Scaled dot-product transformer attention' },
  { label: 'Shannon Entropy', latex: 'H(X) = -\\sum p(x_i) \\log_2 p(x_i)', category: 'CS & AI / ML', description: 'Expected information content (bits)' },

  // Finance & Econ.
  { label: 'Compound Interest', latex: 'A = P(1 + r/n)^{nt}', category: 'Finance & Econ.', description: 'Accumulated capital with compounding' },
  { label: 'NPV Formula', latex: 'NPV = \\sum_{t=0}^{n} \\frac{CF_t}{(1+r)^t}', category: 'Finance & Econ.', description: 'Net present value of cash flows' },
  { label: 'CAPM Expected Return', latex: 'E(R_i) = R_f + \\beta_i (E(R_m) - R_f)', category: 'Finance & Econ.', description: 'Capital asset pricing model' },
  { label: 'Sharpe Ratio', latex: 'S = \\frac{R_p - R_f}{\\sigma_p}', category: 'Finance & Econ.', description: 'Risk-adjusted excess return' },

  // Biology & Med.
  { label: 'Michaelis-Menten', latex: 'v = \\frac{V_{max} [S]}{K_m + [S]}', category: 'Biology & Med.', description: 'Enzyme reaction kinetics rate' },
  { label: 'Hardy-Weinberg', latex: 'p^2 + 2pq + q^2 = 1', category: 'Biology & Med.', description: 'Population allele equilibrium' },
  { label: 'Body Mass Index', latex: 'BMI = \\frac{m}{h^2}', category: 'Biology & Med.', description: 'Clinical weight-to-height metric' },
];
