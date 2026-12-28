// Multi-shape colorful vector SVG illustration renderer for all domain visual asset items

function esc(s: string): string {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function wrapSvg(id: string, bgStart: string, bgEnd: string, accent: string, innerBody: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" width="96" height="96">
  <defs>
    <linearGradient id="g-${esc(id)}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${esc(bgStart)}"/>
      <stop offset="100%" stop-color="${esc(bgEnd)}"/>
    </linearGradient>
    <linearGradient id="sh-${esc(id)}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.35"/>
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect x="4" y="4" width="88" height="88" rx="22" fill="url(#g-${esc(id)})" stroke="${esc(accent)}" stroke-width="2.5"/>
  <path d="M12 20 Q48 8 84 20 L84 36 Q48 26 12 36 Z" fill="url(#sh-${esc(id)})"/>
  ${innerBody}
</svg>`;
}

const CUSTOM_BODY: Record<string, (accent: string, secondary: string) => string> = {
  // === VEGETABLES ===
  tomato: () => `
    <circle cx="48" cy="54" r="24" fill="#ef4444" stroke="#991b1b" stroke-width="2"/>
    <ellipse cx="40" cy="46" rx="6" ry="9" fill="#fca5a5" fill-opacity="0.45" transform="rotate(-25 40 46)"/>
    <path d="M48 30 C44 22 36 24 38 30 C43 29 45 31 48 34 C51 31 53 29 58 30 C60 24 52 22 48 30 Z" fill="#16a34a" stroke="#14532d" stroke-width="1.5"/>
    <path d="M48 30 L48 22" stroke="#15803d" stroke-width="3" stroke-linecap="round"/>`,
  carrot: () => `
    <path d="M58 26 L66 18 M60 28 L72 24 M56 24 L60 15" stroke="#16a34a" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M30 68 C26 72 24 70 28 64 L48 30 C53 24 62 28 66 34 C70 40 66 48 60 52 Z" fill="#f97316" stroke="#9a3412" stroke-width="2"/>
    <path d="M44 42 L51 47 M39 51 L45 55 M50 34 L57 39" stroke="#fed7aa" stroke-width="2" stroke-linecap="round"/>`,
  cucumber: () => `
    <rect x="26" y="38" width="46" height="20" rx="10" transform="rotate(-30 48 48)" fill="#22c55e" stroke="#14532d" stroke-width="2"/>
    <circle cx="38" cy="54" r="2" fill="#166534"/><circle cx="48" cy="48" r="2" fill="#166534"/><circle cx="58" cy="42" r="2" fill="#166534"/>`,
  potato: () => `
    <ellipse cx="48" cy="50" rx="25" ry="18" transform="rotate(-12 48 50)" fill="#d97706" stroke="#78350f" stroke-width="2"/>
    <ellipse cx="40" cy="44" rx="8" ry="4" fill="#fde68a" fill-opacity="0.45"/>
    <circle cx="56" cy="54" r="2" fill="#78350f"/><circle cx="44" cy="58" r="1.8" fill="#78350f"/>`,
  onion: () => `
    <path d="M48 20 L48 28" stroke="#ca8a04" stroke-width="3" stroke-linecap="round"/>
    <path d="M48 26 C34 34 26 46 28 60 C30 72 66 72 68 60 C70 46 62 34 48 26 Z" fill="#c084fc" stroke="#6b21a8" stroke-width="2"/>
    <path d="M48 28 C41 38 38 50 40 66 M48 28 C55 38 58 50 56 66" stroke="#7e22ce" stroke-width="1.5" fill="none"/>`,
  eggplant: () => `
    <path d="M48 20 C56 26 66 44 64 60 C62 72 34 74 32 60 C30 46 40 30 48 20 Z" fill="#7e22ce" stroke="#3b0764" stroke-width="2"/>
    <path d="M40 28 Q48 34 56 28 L52 20 L44 20 Z" fill="#22c55e" stroke="#14532d" stroke-width="1.5"/>`,
  pepper: () => `
    <path d="M32 34 C26 40 28 68 38 72 C44 74 48 70 48 70 C48 70 52 74 58 72 C68 68 70 40 64 34 C58 29 52 32 48 34 C44 32 38 29 32 34 Z" fill="#eab308" stroke="#854d0e" stroke-width="2"/>
    <path d="M48 34 C48 24 54 20 56 22" stroke="#16a34a" stroke-width="4" stroke-linecap="round" fill="none"/>`,
  broccoli: () => `
    <path d="M42 52 L39 74 L57 74 L54 52 Z" fill="#84cc16" stroke="#365314" stroke-width="2"/>
    <circle cx="34" cy="42" r="12" fill="#16a34a" stroke="#14532d" stroke-width="1.5"/>
    <circle cx="62" cy="42" r="12" fill="#16a34a" stroke="#14532d" stroke-width="1.5"/>
    <circle cx="48" cy="34" r="14" fill="#22c55e" stroke="#14532d" stroke-width="1.5"/>`,
  corn: () => `
    <ellipse cx="48" cy="44" rx="13" ry="24" fill="#facc15" stroke="#a16207" stroke-width="2"/>
    <path d="M40 30 L56 30 M37 40 L59 40 M37 50 L59 50 M40 60 L56 60" stroke="#ca8a04" stroke-width="1.5"/>
    <path d="M32 46 Q26 68 48 74 Q38 62 38 44 Z" fill="#22c55e" stroke="#14532d" stroke-width="1.5"/>
    <path d="M64 46 Q70 68 48 74 Q58 62 58 44 Z" fill="#16a34a" stroke="#14532d" stroke-width="1.5"/>`,
  pumpkin: () => `
    <path d="M48 24 L52 16" stroke="#15803d" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="36" cy="52" rx="15" ry="20" fill="#ea580c" stroke="#9a3412" stroke-width="1.8"/>
    <ellipse cx="60" cy="52" rx="15" ry="20" fill="#ea580c" stroke="#9a3412" stroke-width="1.8"/>
    <ellipse cx="48" cy="52" rx="13" ry="22" fill="#f97316" stroke="#9a3412" stroke-width="2"/>`,
  olive: () => `
    <path d="M26 64 Q48 40 70 28" stroke="#15803d" stroke-width="3" fill="none"/>
    <ellipse cx="42" cy="50" rx="8" ry="12" transform="rotate(-25 42 50)" fill="#65a30d" stroke="#365314" stroke-width="1.8"/>
    <ellipse cx="60" cy="48" rx="8" ry="12" transform="rotate(20 60 48)" fill="#4d7c0f" stroke="#365314" stroke-width="1.8"/>`,
  garlic: () => `
    <path d="M48 20 L48 28 C34 32 26 48 28 62 C30 72 66 72 68 62 C70 48 62 32 48 28 Z" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
    <path d="M48 28 Q38 48 40 68 M48 28 Q58 48 56 68 M48 28 L48 69" stroke="#cbd5e1" stroke-width="1.8" fill="none"/>`,
  mushroom: () => `
    <rect x="40" y="50" width="16" height="22" rx="6" fill="#fef3c7" stroke="#92400e" stroke-width="2"/>
    <path d="M22 52 C22 26 74 26 74 52 Z" fill="#ef4444" stroke="#7f1d1d" stroke-width="2"/>
    <circle cx="38" cy="40" r="4" fill="#ffffff"/><circle cx="54" cy="36" r="3.5" fill="#ffffff"/><circle cx="62" cy="46" r="3" fill="#ffffff"/>`,

  // === FRUITS ===
  apple: () => `
    <path d="M48 30 C48 22 56 18 60 22" stroke="#78350f" stroke-width="3" stroke-linecap="round" fill="none"/>
    <ellipse cx="56" cy="24" rx="7" ry="4" transform="rotate(-20 56 24)" fill="#22c55e"/>
    <path d="M48 32 C34 26 22 38 26 56 C29 70 40 74 48 70 C56 74 67 70 70 56 C74 38 62 26 48 32 Z" fill="#dc2626" stroke="#7f1d1d" stroke-width="2"/>
    <ellipse cx="36" cy="44" rx="4" ry="8" fill="#fca5a5" fill-opacity="0.5" transform="rotate(-15 36 44)"/>`,
  banana: () => `
    <path d="M26 62 C44 68 64 52 68 24 C66 22 60 22 58 26 C55 44 40 54 24 52 C20 52 20 60 26 62 Z" fill="#facc15" stroke="#a16207" stroke-width="2"/>
    <path d="M63 22 L67 18" stroke="#78350f" stroke-width="3" stroke-linecap="round"/>`,
  orange: () => `
    <circle cx="48" cy="52" r="23" fill="#f97316" stroke="#9a3412" stroke-width="2"/>
    <ellipse cx="55" cy="26" rx="8" ry="4.5" transform="rotate(-20 55 26)" fill="#22c55e" stroke="#14532d" stroke-width="1.5"/>
    <circle cx="38" cy="44" r="2" fill="#fed7aa"/><circle cx="44" cy="40" r="1.5" fill="#fed7aa"/>`,
  strawberry: () => `
    <path d="M48 72 C32 66 24 44 32 32 C40 24 56 24 64 32 C72 44 64 66 48 72 Z" fill="#e11d48" stroke="#881337" stroke-width="2"/>
    <path d="M34 30 L48 22 L62 30 L52 34 L48 28 L44 34 Z" fill="#22c55e" stroke="#14532d" stroke-width="1.5"/>
    <circle cx="40" cy="44" r="1.8" fill="#fef08a"/><circle cx="56" cy="44" r="1.8" fill="#fef08a"/><circle cx="48" cy="54" r="1.8" fill="#fef08a"/>`,
  grape: () => `
    <path d="M48 20 L48 30 M48 24 L58 20" stroke="#15803d" stroke-width="3" stroke-linecap="round"/>
    <circle cx="38" cy="38" r="8" fill="#9333ea" stroke="#581c87" stroke-width="1.5"/>
    <circle cx="56" cy="38" r="8" fill="#9333ea" stroke="#581c87" stroke-width="1.5"/>
    <circle cx="47" cy="48" r="8" fill="#a855f7" stroke="#581c87" stroke-width="1.5"/>
    <circle cx="38" cy="58" r="8" fill="#7e22ce" stroke="#581c87" stroke-width="1.5"/>
    <circle cx="56" cy="58" r="8" fill="#7e22ce" stroke="#581c87" stroke-width="1.5"/>
    <circle cx="47" cy="68" r="8" fill="#6b21a8" stroke="#581c87" stroke-width="1.5"/>`,
  watermelon: () => `
    <path d="M22 46 A28 28 0 0 0 74 46 Z" fill="#16a34a" stroke="#14532d" stroke-width="2"/>
    <path d="M27 46 A23 23 0 0 0 69 46 Z" fill="#ef4444"/>
    <circle cx="38" cy="54" r="2" fill="#1e293b"/><circle cx="48" cy="58" r="2" fill="#1e293b"/><circle cx="58" cy="54" r="2" fill="#1e293b"/>`,
  lemon: () => `
    <path d="M22 50 C26 32 70 32 74 50 C70 68 26 68 22 50 Z" fill="#fde047" stroke="#a16207" stroke-width="2"/>
    <ellipse cx="42" cy="42" rx="8" ry="3" fill="#ffffff" fill-opacity="0.6"/>`,
  pineapple: () => `
    <path d="M40 34 L34 18 L46 28 L48 14 L52 28 L62 18 L56 34 Z" fill="#16a34a" stroke="#14532d" stroke-width="1.5"/>
    <ellipse cx="48" cy="54" rx="17" ry="21" fill="#eab308" stroke="#854d0e" stroke-width="2"/>
    <path d="M36 44 L60 64 M36 64 L60 44" stroke="#a16207" stroke-width="1.6"/>`,
  dates: () => `
    <ellipse cx="40" cy="48" rx="11" ry="17" transform="rotate(-18 40 48)" fill="#92400e" stroke="#451a03" stroke-width="2"/>
    <ellipse cx="58" cy="54" rx="11" ry="17" transform="rotate(15 58 54)" fill="#78350f" stroke="#451a03" stroke-width="2"/>`,

  // === FOOD & DRINKS ===
  bread: () => `
    <path d="M24 54 C20 38 36 28 48 28 C60 28 76 38 72 54 L68 68 L28 68 Z" fill="#f59e0b" stroke="#78350f" stroke-width="2"/>
    <path d="M36 38 L44 46 M48 35 L56 44 M60 39 L65 46" stroke="#fde68a" stroke-width="3" stroke-linecap="round"/>`,
  coffee: () => `
    <path d="M38 26 Q34 20 38 15 M48 26 Q44 20 48 15 M58 26 Q54 20 58 15" stroke="#ffffff" stroke-width="2.2" fill="none" stroke-linecap="round"/>
    <path d="M28 34 L64 34 L58 66 L34 66 Z" fill="#78350f" stroke="#ffffff" stroke-width="2"/>
    <path d="M63 38 C73 38 73 54 61 54" stroke="#ffffff" stroke-width="3" fill="none"/>
    <rect x="24" y="68" width="44" height="5" rx="2.5" fill="#e2e8f0"/>`,
  pizza: () => `
    <path d="M48 20 L74 68 Q48 76 22 68 Z" fill="#facc15" stroke="#b45309" stroke-width="2"/>
    <path d="M20 68 Q48 78 76 68" stroke="#d97706" stroke-width="7" stroke-linecap="round" fill="none"/>
    <circle cx="48" cy="44" r="5" fill="#dc2626"/><circle cx="40" cy="58" r="5" fill="#dc2626"/><circle cx="57" cy="57" r="4.5" fill="#dc2626"/>`,
  burger: () => `
    <path d="M26 42 C26 24 70 24 70 42 Z" fill="#f59e0b" stroke="#78350f" stroke-width="2"/>
    <path d="M22 47 Q35 42 48 47 T74 47" stroke="#22c55e" stroke-width="4" fill="none"/>
    <rect x="24" y="50" width="48" height="9" rx="4" fill="#78350f"/>
    <path d="M26 61 L70 61 C70 70 26 70 26 61 Z" fill="#f59e0b" stroke="#78350f" stroke-width="2"/>`,
  honey: () => `
    <path d="M36 28 L60 28 L68 42 L64 70 L32 70 L28 42 Z" fill="#f59e0b" stroke="#78350f" stroke-width="2"/>
    <rect x="33" y="22" width="30" height="7" rx="3" fill="#fde047" stroke="#78350f" stroke-width="1.8"/>
    <polygon points="48,42 56,47 56,57 48,62 40,57 40,47" fill="#fef08a" stroke="#b45309" stroke-width="1.5"/>`,
  fish: () => `
    <path d="M24 48 C34 30 62 30 70 48 C62 66 34 66 24 48 Z" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/>
    <polygon points="70,48 82,36 82,60" fill="#0284c7" stroke="#0369a1" stroke-width="1.8"/>
    <circle cx="34" cy="45" r="3" fill="#ffffff"/><circle cx="34" cy="45" r="1.5" fill="#0f172a"/>`,

  // === HUMAN ANATOMY ===
  brain: () => `
    <path d="M47 26 C30 26 22 38 24 50 C22 60 32 68 46 66 Z" fill="#f472b6" stroke="#831843" stroke-width="2"/>
    <path d="M49 26 C66 26 74 38 72 50 C74 60 64 68 50 66 Z" fill="#ec4899" stroke="#831843" stroke-width="2"/>
    <path d="M32 42 Q38 36 42 42 M30 52 Q38 48 42 56 M54 42 Q60 36 64 42 M54 54 Q60 48 64 56" stroke="#fdf2f8" stroke-width="2.2" fill="none" stroke-linecap="round"/>`,
  heart: () => `
    <path d="M48 72 C24 56 20 34 32 26 C40 21 46 27 48 32 C50 27 56 21 64 26 C76 34 72 56 48 72 Z" fill="#e11d48" stroke="#881337" stroke-width="2"/>
    <path d="M42 26 L42 18 M54 24 L58 17" stroke="#2563eb" stroke-width="4" stroke-linecap="round"/>
    <path d="M28 48 L38 48 L43 38 L48 58 L54 44 L59 48 L68 48" stroke="#ffffff" stroke-width="2.2" fill="none" stroke-linecap="round"/>`,
  lungs: () => `
    <path d="M48 20 L48 40 M48 38 L38 46 M48 38 L58 46" stroke="#cbd5e1" stroke-width="4" stroke-linecap="round"/>
    <path d="M42 32 C28 32 20 50 22 68 C24 72 42 70 44 64 Z" fill="#fb7185" stroke="#9f1239" stroke-width="2"/>
    <path d="M54 32 C68 32 76 50 74 68 C72 72 54 70 52 64 Z" fill="#f43f5e" stroke="#9f1239" stroke-width="2"/>`,
  dna: () => `
    <path d="M32 20 C64 34 32 62 64 76" stroke="#38bdf8" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M64 20 C32 34 64 62 32 76" stroke="#f472b6" stroke-width="4" fill="none" stroke-linecap="round"/>
    <line x1="38" y1="30" x2="58" y2="30" stroke="#fde047" stroke-width="2.5"/>
    <line x1="42" y1="48" x2="54" y2="48" stroke="#4ade80" stroke-width="2.5"/>
    <line x1="38" y1="66" x2="58" y2="66" stroke="#fde047" stroke-width="2.5"/>`,
  eye: () => `
    <path d="M18 48 Q48 22 78 48 Q48 74 18 48 Z" fill="#ffffff" stroke="#1e293b" stroke-width="2.5"/>
    <circle cx="48" cy="48" r="13" fill="#0284c7" stroke="#0c4a6e" stroke-width="2"/>
    <circle cx="48" cy="48" r="6" fill="#0f172a"/>
    <circle cx="44" cy="44" r="3" fill="#ffffff"/>`,
  tooth: () => `
    <path d="M30 34 C30 22 44 24 48 28 C52 24 66 22 66 34 C66 48 60 72 54 72 C50 72 50 56 48 56 C46 56 46 72 42 72 C36 72 30 48 30 34 Z" fill="#ffffff" stroke="#64748b" stroke-width="2.5"/>`,
  skull: () => `
    <path d="M26 44 C26 24 70 24 70 44 C70 55 62 60 60 62 L60 70 L36 70 L36 62 C34 60 26 55 26 44 Z" fill="#f8fafc" stroke="#475569" stroke-width="2"/>
    <circle cx="38" cy="46" r="6" fill="#1e293b"/><circle cx="58" cy="46" r="6" fill="#1e293b"/>
    <path d="M46 54 L50 54 L48 49 Z" fill="#1e293b"/>
    <path d="M42 64 L42 70 M48 64 L48 70 M54 64 L54 70" stroke="#475569" stroke-width="2"/>`,
  kidney: () => `
    <path d="M42 28 C26 24 20 44 28 62 C34 72 46 66 44 56 C42 48 46 42 42 28 Z" fill="#b91c1c" stroke="#7f1d1d" stroke-width="2"/>
    <path d="M54 28 C70 24 76 44 68 62 C62 72 50 66 52 56 C54 48 50 42 54 28 Z" fill="#dc2626" stroke="#7f1d1d" stroke-width="2"/>`,

  // === PROFESSIONS & PEOPLE ===
  doctor: () => `
    <circle cx="48" cy="32" r="12" fill="#fed7aa" stroke="#9a3412" stroke-width="1.8"/>
    <path d="M28 74 L32 48 L64 48 L68 74 Z" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
    <path d="M39 48 C39 60 57 60 57 48" stroke="#0284c7" stroke-width="3" fill="none"/>
    <circle cx="48" cy="61" r="4" fill="#38bdf8"/>
    <rect x="44" y="18" width="8" height="8" rx="1.5" fill="#ffffff" stroke="#dc2626" stroke-width="1.2"/>
    <path d="M48 19 L48 25 M45 22 L51 22" stroke="#dc2626" stroke-width="1.8"/>`,
  engineer: () => `
    <path d="M32 30 C32 18 64 18 64 30 Z" fill="#facc15" stroke="#a16207" stroke-width="2"/>
    <rect x="28" y="29" width="40" height="4" rx="2" fill="#eab308"/>
    <circle cx="48" cy="40" r="10" fill="#fed7aa"/>
    <path d="M28 74 L34 52 L62 52 L68 74 Z" fill="#f97316" stroke="#9a3412" stroke-width="2"/>
    <rect x="40" y="54" width="4" height="20" fill="#fef08a"/><rect x="52" y="54" width="4" height="20" fill="#fef08a"/>`,
  astronaut: () => `
    <circle cx="48" cy="36" r="17" fill="#f8fafc" stroke="#475569" stroke-width="2"/>
    <rect x="36" y="28" width="24" height="14" rx="6" fill="#0284c7"/>
    <path d="M30 74 L34 52 L62 52 L66 74 Z" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>
    <rect x="42" y="56" width="12" height="9" rx="2" fill="#3b82f6"/>`,
  chef: () => `
    <path d="M32 34 C26 24 36 16 48 18 C60 16 70 24 64 34 Z" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
    <circle cx="48" cy="42" r="10" fill="#fed7aa"/>
    <path d="M30 74 L34 54 L62 54 L66 74 Z" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>`,
  teacher: () => `
    <rect x="20" y="22" width="56" height="36" rx="4" fill="#14532d" stroke="#a16207" stroke-width="3"/>
    <path d="M28 34 L46 34 M28 42 L56 42 M54 32 L64 46" stroke="#fde047" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="48" cy="64" r="8" fill="#fed7aa"/>
    <path d="M34 78 C34 70 62 70 62 78" fill="#3b82f6"/>`,
  journalist: () => `
    <rect x="38" y="22" width="20" height="28" rx="10" fill="#334155" stroke="#e2e8f0" stroke-width="2"/>
    <rect x="38" y="34" width="20" height="4" fill="#38bdf8"/>
    <path d="M44 50 L44 74 L52 74 L52 50 Z" fill="#64748b"/>
    <path d="M24 34 Q18 42 24 50 M72 34 Q78 42 72 50" stroke="#38bdf8" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,

  // === TOOLS ===
  hammer: () => `
    <rect x="44" y="34" width="9" height="40" rx="3" fill="#d97706" stroke="#78350f" stroke-width="2" transform="rotate(35 48 52)"/>
    <path d="M28 24 L58 24 L66 32 L58 38 L28 38 Z" fill="#94a3b8" stroke="#334155" stroke-width="2" transform="rotate(35 48 32)"/>`,
  wrench: () => `
    <path d="M58 22 A14 14 0 0 0 42 44 L24 62 A6 6 0 0 0 34 70 L52 52 A14 14 0 0 0 72 34 L62 42 L54 34 Z" fill="#cbd5e1" stroke="#334155" stroke-width="2"/>`,
  microscope: () => `
    <path d="M28 72 L68 72" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/>
    <path d="M54 34 C66 42 66 64 48 68" stroke="#cbd5e1" stroke-width="5" fill="none"/>
    <rect x="38" y="20" width="12" height="28" rx="3" transform="rotate(20 44 34)" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/>
    <rect x="30" y="54" width="24" height="4" fill="#64748b"/>`,
  stethoscope: () => `
    <path d="M30 22 L30 42 C30 56 52 56 52 42 L52 22" stroke="#38bdf8" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M41 54 L41 64 C41 72 64 72 64 60 L64 48" stroke="#0284c7" stroke-width="3.5" fill="none"/>
    <circle cx="64" cy="44" r="7" fill="#e2e8f0" stroke="#0284c7" stroke-width="2.5"/>`,
  telescope: () => `
    <line x1="48" y1="50" x2="32" y2="74" stroke="#cbd5e1" stroke-width="3.5" stroke-linecap="round"/>
    <line x1="48" y1="50" x2="64" y2="74" stroke="#cbd5e1" stroke-width="3.5" stroke-linecap="round"/>
    <polygon points="22,42 68,24 72,36 28,50" fill="#f59e0b" stroke="#78350f" stroke-width="2"/>`,
  camera: () => `
    <rect x="20" y="34" width="56" height="36" rx="8" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/>
    <path d="M34 34 L38 24 L58 24 L62 34 Z" fill="#334155"/>
    <circle cx="48" cy="52" r="12" fill="#38bdf8" stroke="#ffffff" stroke-width="2.5"/>
    <circle cx="48" cy="52" r="5" fill="#0f172a"/>`,
  laptop: () => `
    <rect x="22" y="24" width="52" height="34" rx="4" fill="#0f172a" stroke="#94a3b8" stroke-width="2.5"/>
    <rect x="27" y="29" width="42" height="24" rx="2" fill="#38bdf8" fill-opacity="0.25"/>
    <path d="M16 62 L80 62 L74 70 L22 70 Z" fill="#cbd5e1"/>`,

  // === VEHICLES ===
  car: () => `
    <path d="M26 48 L34 34 L62 34 L70 48 Z" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/>
    <rect x="18" y="46" width="60" height="16" rx="6" fill="#2563eb" stroke="#1e3a8a" stroke-width="2"/>
    <circle cx="32" cy="64" r="7" fill="#0f172a" stroke="#e2e8f0" stroke-width="2.5"/>
    <circle cx="64" cy="64" r="7" fill="#0f172a" stroke="#e2e8f0" stroke-width="2.5"/>`,
  airplane: () => `
    <path d="M48 16 L54 40 L78 52 L78 58 L54 52 L54 68 L64 74 L64 78 L48 74 L32 78 L32 74 L42 68 L42 52 L18 58 L18 52 L42 40 Z" fill="#f8fafc" stroke="#0284c7" stroke-width="2"/>`,
  rocket: () => `
    <path d="M48 14 C60 28 62 50 56 64 L40 64 C34 50 36 28 48 14 Z" fill="#f8fafc" stroke="#334155" stroke-width="2"/>
    <circle cx="48" cy="38" r="6" fill="#38bdf8" stroke="#1e293b" stroke-width="2"/>
    <path d="M36 52 L24 66 L38 64 Z M60 52 L72 66 L58 64 Z" fill="#ef4444"/>
    <path d="M42 66 L48 80 L54 66 Z" fill="#f97316"/>`,
  ship: () => `
    <rect x="34" y="30" width="28" height="18" rx="3" fill="#ffffff" stroke="#334155" stroke-width="2"/>
    <rect x="44" y="20" width="8" height="10" fill="#ef4444"/>
    <path d="M18 48 L78 48 L68 68 L28 68 Z" fill="#1e3a8a" stroke="#93c5fd" stroke-width="2"/>
    <path d="M16 74 Q32 68 48 74 T80 74" stroke="#38bdf8" stroke-width="3" fill="none"/>`,
  train: () => `
    <rect x="28" y="22" width="40" height="42" rx="10" fill="#0ea5e9" stroke="#0369a1" stroke-width="2"/>
    <rect x="34" y="28" width="28" height="16" rx="4" fill="#e0f2fe"/>
    <circle cx="36" cy="54" r="3.5" fill="#fde047"/><circle cx="60" cy="54" r="3.5" fill="#fde047"/>
    <line x1="26" y1="74" x2="36" y2="64" stroke="#cbd5e1" stroke-width="3"/><line x1="70" y1="74" x2="60" y2="64" stroke="#cbd5e1" stroke-width="3"/>`,

  // === REAL ESTATE & PLACES ===
  house: () => `
    <polygon points="48,20 18,46 78,46" fill="#ef4444" stroke="#7f1d1d" stroke-width="2"/>
    <rect x="24" y="46" width="48" height="28" rx="3" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
    <rect x="42" y="54" width="12" height="20" rx="2" fill="#92400e"/>
    <rect x="29" y="52" width="9" height="9" fill="#38bdf8" stroke="#1e293b" stroke-width="1.5"/>
    <rect x="58" y="52" width="9" height="9" fill="#38bdf8" stroke="#1e293b" stroke-width="1.5"/>`,
  skyscraper: () => `
    <rect x="32" y="18" width="32" height="58" rx="3" fill="#0284c7" stroke="#bae6fd" stroke-width="2"/>
    <path d="M40 26 L44 26 M52 26 L56 26 M40 36 L44 36 M52 36 L56 36 M40 46 L44 46 M52 46 L56 46 M40 56 L44 56 M52 56 L56 56" stroke="#fde047" stroke-width="4" stroke-linecap="round"/>`,
  key: () => `
    <circle cx="34" cy="48" r="14" fill="none" stroke="#fbbf24" stroke-width="6"/>
    <path d="M48 48 L78 48 L78 60 M68 48 L68 58" stroke="#fbbf24" stroke-width="6" stroke-linecap="round"/>`,
  pyramids: () => `
    <polygon points="40,26 16,70 64,70" fill="#f59e0b" stroke="#92400e" stroke-width="2"/>
    <polygon points="64,38 46,70 82,70" fill="#d97706" stroke="#78350f" stroke-width="2"/>`,
  eiffel: () => `
    <path d="M48 14 L52 42 L68 74 L56 74 Q48 60 40 74 L28 74 L44 42 Z" fill="#94a3b8" stroke="#f8fafc" stroke-width="1.5"/>
    <line x1="36" y1="54" x2="60" y2="54" stroke="#f8fafc" stroke-width="2.5"/>`,
  kaaba: () => `
    <rect x="24" y="26" width="48" height="48" rx="3" fill="#0f172a" stroke="#475569" stroke-width="2"/>
    <rect x="24" y="34" width="48" height="7" fill="#fbbf24"/>
    <rect x="52" y="48" width="10" height="18" fill="#f59e0b"/>`,
  mosque: () => `
    <path d="M48 16 C34 26 28 38 28 46 L68 46 C68 38 62 26 48 16 Z" fill="#10b981" stroke="#065f46" stroke-width="2"/>
    <rect x="24" y="46" width="48" height="28" fill="#f8fafc" stroke="#065f46" stroke-width="2"/>
    <path d="M44 74 L44 58 A4 4 0 0 1 52 58 L52 74 Z" fill="#065f46"/>`,

  // === SCIENCE & TECH & BUSINESS & HERITAGE ===
  atom: () => `
    <ellipse cx="48" cy="48" rx="28" ry="11" transform="rotate(30 48 48)" fill="none" stroke="#38bdf8" stroke-width="2.5"/>
    <ellipse cx="48" cy="48" rx="28" ry="11" transform="rotate(-30 48 48)" fill="none" stroke="#a855f7" stroke-width="2.5"/>
    <ellipse cx="48" cy="48" rx="28" ry="11" transform="rotate(90 48 48)" fill="none" stroke="#34d399" stroke-width="2.5"/>
    <circle cx="48" cy="48" r="6" fill="#fbbf24"/>`,
  planet: () => `
    <circle cx="48" cy="48" r="18" fill="#f97316" stroke="#fed7aa" stroke-width="2"/>
    <ellipse cx="48" cy="48" rx="34" ry="9" transform="rotate(-22 48 48)" fill="none" stroke="#fde047" stroke-width="3.5"/>`,
  robot: () => `
    <rect x="26" y="30" width="44" height="34" rx="10" fill="#64748b" stroke="#e2e8f0" stroke-width="2"/>
    <line x1="48" y1="30" x2="48" y2="18" stroke="#e2e8f0" stroke-width="3"/>
    <circle cx="48" cy="17" r="4" fill="#ef4444"/>
    <circle cx="38" cy="44" r="5" fill="#38bdf8"/><circle cx="58" cy="44" r="5" fill="#38bdf8"/>
    <rect x="38" y="54" width="20" height="4" rx="2" fill="#e2e8f0"/>`,
  microchip: () => `
    <rect x="28" y="28" width="40" height="40" rx="6" fill="#1e293b" stroke="#38bdf8" stroke-width="2.5"/>
    <rect x="36" y="36" width="24" height="24" rx="3" fill="#0ea5e9"/>
    <path d="M36 20 V28 M48 20 V28 M60 20 V28 M36 68 V76 M48 68 V76 M60 68 V76 M20 36 H28 M20 48 H28 M20 60 H28 M68 36 H76 M68 48 H76 M68 60 H76" stroke="#fbbf24" stroke-width="3" stroke-linecap="round"/>`,
  chart: () => `
    <rect x="22" y="52" width="12" height="22" rx="3" fill="#38bdf8"/>
    <rect x="42" y="38" width="12" height="36" rx="3" fill="#10b981"/>
    <rect x="62" y="24" width="12" height="50" rx="3" fill="#f59e0b"/>
    <path d="M22 44 L44 30 L72 18" stroke="#ffffff" stroke-width="3" fill="none" stroke-linecap="round"/>`,
  book: () => `
    <path d="M18 28 Q34 22 48 30 Q62 22 78 28 L78 68 Q62 62 48 70 Q34 62 18 68 Z" fill="#f8fafc" stroke="#1e293b" stroke-width="2"/>
    <line x1="48" y1="30" x2="48" y2="70" stroke="#94a3b8" stroke-width="2"/>
    <line x1="25" y1="38" x2="41" y2="38" stroke="#3b82f6" stroke-width="2.5"/><line x1="55" y1="38" x2="71" y2="38" stroke="#3b82f6" stroke-width="2.5"/>`,
  trophy: () => `
    <path d="M30 24 H66 V40 C66 54 56 60 48 60 C40 60 30 54 30 40 Z" fill="#fbbf24" stroke="#b45309" stroke-width="2"/>
    <path d="M30 28 H20 C20 42 26 46 32 46 M66 28 H76 C76 42 70 46 64 46" stroke="#f59e0b" stroke-width="3" fill="none"/>
    <rect x="44" y="60" width="8" height="10" fill="#d97706"/><rect x="34" y="70" width="28" height="6" rx="2" fill="#92400e"/>`,
  astrolabe: () => `
    <circle cx="48" cy="50" r="24" fill="#d97706" stroke="#fef08a" stroke-width="3"/>
    <circle cx="48" cy="50" r="17" fill="#78350f" stroke="#fbbf24" stroke-width="1.5"/>
    <line x1="48" y1="26" x2="48" y2="74" stroke="#fde047" stroke-width="2"/>
    <line x1="24" y1="50" x2="72" y2="50" stroke="#fde047" stroke-width="2"/>
    <circle cx="48" cy="20" r="5" fill="none" stroke="#fde047" stroke-width="2.5"/>`,
  lion: () => `
    <circle cx="48" cy="48" r="24" fill="#b45309" stroke="#78350f" stroke-width="2"/>
    <circle cx="48" cy="50" r="16" fill="#fbbf24"/>
    <circle cx="42" cy="46" r="2.5" fill="#1e293b"/><circle cx="54" cy="46" r="2.5" fill="#1e293b"/>
    <polygon points="45,52 51,52 48,56" fill="#78350f"/>`,
  palm: () => `
    <path d="M46 42 Q50 58 44 74 L52 74 Q56 58 52 42 Z" fill="#92400e"/>
    <path d="M48 40 Q26 28 20 42 Q34 38 48 40 Z M48 40 Q70 28 76 42 Q62 38 48 40 Z M48 40 Q34 18 24 22 Q40 28 48 40 Z M48 40 Q62 18 72 22 Q56 28 48 40 Z" fill="#16a34a" stroke="#14532d" stroke-width="1.5"/>`,
  soccer: () => `
    <circle cx="48" cy="48" r="24" fill="#ffffff" stroke="#1e293b" stroke-width="2.5"/>
    <polygon points="48,38 56,44 53,54 43,54 40,44" fill="#0f172a"/>
    <path d="M48 38 V24 M56 44 L70 40 M53 54 L62 66 M43 54 L34 66 M40 44 L26 40" stroke="#0f172a" stroke-width="2"/>`,
  gold_coin: () => `
    <circle cx="48" cy="48" r="24" fill="#fbbf24" stroke="#b45309" stroke-width="3"/>
    <circle cx="48" cy="48" r="18" fill="none" stroke="#fef08a" stroke-width="2"/>
    <text x="48" y="56" text-anchor="middle" font-size="22" font-weight="900" font-family="sans-serif" fill="#78350f">$</text>`,
};

export function renderDomainIllustrationSvg(params: {
  id: string;
  shapeKey?: string;
  glyph?: string;
  labelAr: string;
  bgStart: string;
  bgEnd: string;
  accent: string;
}): string {
  const fn = params.shapeKey ? CUSTOM_BODY[params.shapeKey] : undefined;
  if (fn) {
    return wrapSvg(params.id, params.bgStart, params.bgEnd, params.accent, fn(params.accent, params.bgEnd));
  }
  const glyph = params.glyph || '★';
  const fallbackBody = `
    <circle cx="48" cy="45" r="22" fill="#ffffff" fill-opacity="0.14" stroke="#ffffff" stroke-opacity="0.35" stroke-width="1.8"/>
    <text x="48" y="55" text-anchor="middle" font-size="30" font-family="sans-serif" fill="#ffffff">${esc(glyph)}</text>
    <text x="48" y="81" text-anchor="middle" font-size="9.5" font-weight="700" font-family="sans-serif" fill="#f8fafc">${esc(params.labelAr.slice(0, 14))}</text>`;
  return wrapSvg(params.id, params.bgStart, params.bgEnd, params.accent, fallbackBody);
}
