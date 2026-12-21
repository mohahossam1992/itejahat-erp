// ITEJAHAT ONE — original cartoon illustrations (inline SVG) and small UI animations.
// Palette from the company logo: navy #454f94, green #4caf5a, light blue #8e98d3.
window.ART = (() => {
  const css = `<style>
  .art-wheel{transform-box:fill-box;transform-origin:center;animation:artSpin .6s linear infinite}
  .art-bob{animation:artBob 1.2s ease-in-out infinite}
  .art-line{animation:artLine 1s linear infinite}
  .art-float{animation:artFloat 3s ease-in-out infinite}
  .art-blink{transform-box:fill-box;transform-origin:center;animation:artBlink 4s infinite}
  .art-coin{animation:artCoin 2.4s ease-in-out infinite}
  @keyframes artSpin{to{transform:rotate(360deg)}}
  @keyframes artBob{50%{transform:translateY(-3px)}}
  @keyframes artLine{0%{transform:translateX(0);opacity:1}100%{transform:translateX(26px);opacity:0}}
  @keyframes artFloat{50%{transform:translateY(-6px)}}
  @keyframes artBlink{0%,94%,100%{transform:scaleY(1)}97%{transform:scaleY(.1)}}
  @keyframes artCoin{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
  @media (prefers-reduced-motion:reduce){.art-wheel,.art-bob,.art-line,.art-float,.art-blink,.art-coin{animation:none}}
  </style>`;
  const rider = (w = 240) => `<svg viewBox="0 0 240 160" width="${w}" role="img" aria-label="سائق توصيل على دراجة">${css}
   <ellipse cx="120" cy="146" rx="92" ry="8" fill="#000" opacity=".06"/>
   <g class="art-line" stroke="#8e98d3" stroke-width="4" stroke-linecap="round"><path d="M14 92h30"/><path d="M6 108h34"/><path d="M18 124h24"/></g>
   <g class="art-bob">
    <rect x="58" y="56" width="52" height="44" rx="6" fill="#f6a54c"/><path d="M58 70h52" stroke="#e08b2f" stroke-width="3"/><rect x="74" y="62" width="20" height="5" rx="2" fill="#fff" opacity=".8"/>
    <path d="M70 118h96l14-24h-22l-8 14H96z" fill="#454f94"/>
    <path d="M150 94l16-36" stroke="#2a3156" stroke-width="6" stroke-linecap="round"/><path d="M160 58h18" stroke="#2a3156" stroke-width="6" stroke-linecap="round"/>
    <path d="M118 104l-6-30c-1-8 5-14 13-14h10c7 0 12 6 11 13l-4 31z" fill="#4caf5a"/>
    <path d="M140 72l22-6" stroke="#4caf5a" stroke-width="9" stroke-linecap="round"/><circle cx="164" cy="65" r="5" fill="#f2c9a0"/>
    <path d="M118 104l-4 22" stroke="#2a3156" stroke-width="9" stroke-linecap="round"/><path d="M110 128h12" stroke="#2a3156" stroke-width="7" stroke-linecap="round"/>
    <circle cx="131" cy="44" r="15" fill="#f2c9a0"/><circle cx="137" cy="47" r="3" fill="#f4a3a3" opacity=".8"/>
    <g class="art-blink"><circle cx="136" cy="41" r="2" fill="#2a3156"/></g><path d="M134 50q4 3 7 0" stroke="#2a3156" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M114 42a17 17 0 0 1 34-2h-34z" fill="#4caf5a"/><rect x="112" y="38" width="38" height="6" rx="3" fill="#3a9447"/><path d="M146 40h8" stroke="#8e98d3" stroke-width="4" stroke-linecap="round"/>
   </g>
   <g class="art-wheel"><circle cx="78" cy="124" r="18" fill="#2a3156"/><circle cx="78" cy="124" r="8" fill="#e3e8f2"/><path d="M78 108v32M62 124h32" stroke="#8e98d3" stroke-width="2"/></g>
   <g class="art-wheel"><circle cx="168" cy="124" r="18" fill="#2a3156"/><circle cx="168" cy="124" r="8" fill="#e3e8f2"/><path d="M168 108v32M152 124h32" stroke="#8e98d3" stroke-width="2"/></g>
  </svg>`;
  const car = (w = 260) => `<svg viewBox="0 0 260 160" width="${w}" role="img" aria-label="سيارة توصيل">${css}
   <ellipse cx="134" cy="146" rx="104" ry="8" fill="#000" opacity=".07"/>
   <g class="art-line" stroke="#8e98d3" stroke-width="4" stroke-linecap="round"><path d="M8 96h28"/><path d="M2 112h32"/><path d="M12 128h22"/></g>
   <g class="art-bob">
    <path d="M44 122v-26c0-6 4-10 10-12l26-8 22-24c4-4 9-6 15-6h58c8 0 14 3 19 9l20 24 14 4c7 2 12 8 12 15v24z" fill="#454f94"/>
    <path d="M110 56h42v26h-62z" fill="#cfe6ff"/><path d="M158 56h8c5 0 9 2 12 6l16 20h-36z" fill="#cfe6ff"/>
    <path d="M116 60l-14 18" stroke="#fff" stroke-width="3" opacity=".6"/>
    <circle cx="134" cy="70" r="9" fill="#f2c9a0"/><path d="M125 67a9 9 0 0 1 18 0z" fill="#4caf5a"/><g class="art-blink"><circle cx="131" cy="70" r="1.6" fill="#2a3156"/></g><path d="M130 74q3 2 6 0" stroke="#2a3156" stroke-width="1.5" fill="none" stroke-linecap="round"/>
    <rect x="52" y="92" width="194" height="8" fill="#4caf5a"/>
    <rect x="96" y="30" width="44" height="22" rx="4" fill="#f6a54c"/><path d="M96 38h44" stroke="#e08b2f" stroke-width="3"/><path d="M104 52v6M132 52v6" stroke="#2a3156" stroke-width="3"/>
    <rect x="236" y="98" width="12" height="7" rx="3" fill="#ffd166"/><rect x="44" y="100" width="8" height="8" rx="2" fill="#f4a3a3"/>
    <path d="M154 90h14" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
   </g>
   <g class="art-wheel"><circle cx="86" cy="124" r="18" fill="#2a3156"/><circle cx="86" cy="124" r="8" fill="#e3e8f2"/><path d="M86 108v32M70 124h32" stroke="#8e98d3" stroke-width="2"/></g>
   <g class="art-wheel"><circle cx="206" cy="124" r="18" fill="#2a3156"/><circle cx="206" cy="124" r="8" fill="#e3e8f2"/><path d="M206 108v32M190 124h32" stroke="#8e98d3" stroke-width="2"/></g>
  </svg>`;
  const money = (w = 220) => `<svg viewBox="0 0 220 160" width="${w}" role="img" aria-label="رسم للمالية">${css}
   <ellipse cx="110" cy="148" rx="86" ry="7" fill="#000" opacity=".06"/>
   <rect x="34" y="40" width="120" height="100" rx="10" fill="#fff" stroke="#e3e8f2" stroke-width="3"/>
   <rect x="50" y="104" width="16" height="24" rx="3" fill="#8e98d3"/><rect x="74" y="88" width="16" height="40" rx="3" fill="#8e98d3"/><rect x="98" y="72" width="16" height="56" rx="3" fill="#454f94"/><rect x="122" y="58" width="16" height="70" rx="3" fill="#4caf5a"/>
   <path d="M52 96l24-18 24 8 34-30" stroke="#f6a54c" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="134" cy="56" r="5" fill="#f6a54c"/>
   <g class="art-coin"><circle cx="176" cy="66" r="20" fill="#ffd166" stroke="#e8b33c" stroke-width="4"/><text x="176" y="73" font-size="18" font-weight="700" text-anchor="middle" fill="#b8860b" font-family="Arial">AED</text></g>
   <g class="art-coin" style="animation-delay:.6s"><circle cx="186" cy="112" r="14" fill="#ffd166" stroke="#e8b33c" stroke-width="3"/><text x="186" y="117" font-size="13" font-weight="700" text-anchor="middle" fill="#b8860b" font-family="Arial">%</text></g>
   <g class="art-float"><rect x="18" y="16" width="56" height="30" rx="8" fill="#4caf5a"/><path d="M30 31l8 7 14-14" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
  </svg>`;
  const team = (w = 220) => `<svg viewBox="0 0 220 160" width="${w}" role="img" aria-label="رسم لفريق العمل">${css}
   <ellipse cx="110" cy="148" rx="90" ry="7" fill="#000" opacity=".06"/>
   <g class="art-float" style="animation-delay:.3s"><path d="M30 140v-26c0-12 10-20 22-20s22 8 22 20v26z" fill="#8e98d3"/><circle cx="52" cy="76" r="15" fill="#d9a77b"/><path d="M37 72a15 15 0 0 1 30 0c-6-4-24-4-30 0z" fill="#2a3156"/></g>
   <g class="art-float"><path d="M78 140v-34c0-15 14-26 32-26s32 11 32 26v34z" fill="#4caf5a"/><circle cx="110" cy="58" r="20" fill="#f2c9a0"/><path d="M90 54a20 20 0 0 1 40 0c-8-6-32-6-40 0z" fill="#5b4030"/>
    <g class="art-blink"><circle cx="103" cy="58" r="2.2" fill="#2a3156"/><circle cx="117" cy="58" r="2.2" fill="#2a3156"/></g><path d="M104 66q6 5 12 0" stroke="#2a3156" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <rect x="98" y="96" width="24" height="16" rx="3" fill="#fff"/><path d="M102 102h16M102 107h10" stroke="#4caf5a" stroke-width="2"/></g>
   <g class="art-float" style="animation-delay:.6s"><path d="M146 140v-26c0-12 10-20 22-20s22 8 22 20v26z" fill="#454f94"/><circle cx="168" cy="76" r="15" fill="#f2c9a0"/><path d="M152 74a16 16 0 0 1 32 0v4c-4-8-28-8-32 0z" fill="#f6a54c"/></g>
   <path d="M60 30l6-10 6 10M150 24l5 8 5-8" stroke="#ffd166" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="110" cy="18" r="5" fill="#ffd166"/>
  </svg>`;
  const docs = (w = 200) => `<svg viewBox="0 0 200 160" width="${w}" role="img" aria-label="رسم للمستندات">${css}
   <ellipse cx="100" cy="148" rx="76" ry="7" fill="#000" opacity=".06"/>
   <rect x="46" y="30" width="96" height="112" rx="8" fill="#eceffa" transform="rotate(-6 94 86)"/>
   <rect x="54" y="24" width="96" height="116" rx="8" fill="#fff" stroke="#e3e8f2" stroke-width="3"/>
   <path d="M70 48h62M70 62h62M70 76h44M70 90h54" stroke="#8e98d3" stroke-width="5" stroke-linecap="round"/>
   <path d="M70 118c10-12 18 8 28-4s14 6 22-2" stroke="#454f94" stroke-width="3" fill="none" stroke-linecap="round"/>
   <g class="art-float"><circle cx="150" cy="112" r="22" fill="#4caf5a"/><path d="M140 112l7 7 14-14" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
  </svg>`;
  const empty = (w = 180) => `<svg viewBox="0 0 180 130" width="${w}" role="img" aria-label="لا توجد بيانات">${css}
   <ellipse cx="90" cy="120" rx="64" ry="6" fill="#000" opacity=".06"/>
   <g class="art-float"><path d="M40 52l50-22 50 22v52l-50 18-50-18z" fill="#f6a54c"/><path d="M40 52l50 20 50-20M90 72v50" stroke="#e08b2f" stroke-width="3" fill="none"/>
   <circle cx="78" cy="88" r="3" fill="#2a3156"/><circle cx="102" cy="88" r="3" fill="#2a3156"/><path d="M82 100q8-6 16 0" stroke="#2a3156" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>
   <path d="M140 24l4 8 8 4-8 4-4 8-4-8-8-4 8-4z" fill="#ffd166"/>
  </svg>`;
  // Animate numbers inside elements matching sel from 0 to their value.
  const countUp = (root = document, sel = '.kpi b') => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    root.querySelectorAll(sel).forEach(el => {
      const t = el.textContent, m = t.match(/-?[\d,]+(\.\d+)?/);
      if (!m || el.dataset.cu === t) return;
      const end = parseFloat(m[0].replace(/,/g, '')), dec = (m[1] || '').length ? m[1].length - 1 : 0;
      if (!isFinite(end) || Math.abs(end) < 2) { el.dataset.cu = t; return; }
      const pre = t.slice(0, m.index), post = t.slice(m.index + m[0].length), t0 = performance.now(), dur = 700;
      const step = now => {
        const k = Math.min(1, (now - t0) / dur), v = end * (1 - Math.pow(1 - k, 3));
        el.textContent = pre + v.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec }) + post;
        if (k < 1) requestAnimationFrame(step); else { el.textContent = t; el.dataset.cu = t; }
      };
      requestAnimationFrame(step);
    });
  };
  return { rider, car, money, team, docs, empty, countUp };
})();
