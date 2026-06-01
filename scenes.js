// ============================================================
//  SVG helpers
// ============================================================
const SVG = {
  // Reusable character parts
  momotaro(x, y, scale = 1, mood = 'normal') {
    const s = scale;
    const eyeL = mood === 'angry' ? '6,8 10,4 14,8' : mood === 'sad' ? '6,6 10,10 14,6' : '6,6 10,4 14,6';
    return `
      <g transform="translate(${x},${y}) scale(${s})" class="char-momotaro">
        <!-- Body -->
        <rect x="-18" y="20" width="36" height="40" rx="4" fill="#e8548a"/>
        <!-- Belt -->
        <rect x="-18" y="38" width="36" height="6" fill="#c8860a"/>
        <!-- Arms -->
        <rect x="-28" y="22" width="12" height="28" rx="6" fill="#f5c89a"/>
        <rect x="16" y="22" width="12" height="28" rx="6" fill="#f5c89a"/>
        <!-- Head -->
        <ellipse cx="0" cy="0" rx="20" ry="22" fill="#f5c89a"/>
        <!-- Hair topknot -->
        <ellipse cx="0" cy="-20" rx="10" ry="8" fill="#3d2000"/>
        <rect x="-4" y="-26" width="8" height="10" rx="4" fill="#3d2000"/>
        <!-- Eyes -->
        <polyline points="${eyeL}" fill="none" stroke="#3d2000" stroke-width="2" stroke-linecap="round" transform="translate(-10,-2)"/>
        <!-- Cheeks -->
        <circle cx="-12" cy="4" r="5" fill="#f08080" opacity="0.5"/>
        <circle cx="12" cy="4" r="5" fill="#f08080" opacity="0.5"/>
        <!-- Mouth -->
        ${mood === 'angry' ? '<path d="M-6,12 Q0,8 6,12" fill="none" stroke="#c04040" stroke-width="2"/>' :
          mood === 'sad' ? '<path d="M-6,10 Q0,14 6,10" fill="none" stroke="#806040" stroke-width="2"/>' :
          '<path d="M-6,10 Q0,16 6,10" fill="none" stroke="#c04040" stroke-width="2"/>'}
        <!-- Legs -->
        <rect x="-14" y="60" width="12" height="24" rx="4" fill="#e8548a"/>
        <rect x="2" y="60" width="12" height="24" rx="4" fill="#e8548a"/>
        <!-- Feet -->
        <ellipse cx="-8" cy="84" rx="8" ry="5" fill="#c8a060"/>
        <ellipse cx="8" cy="84" rx="8" ry="5" fill="#c8a060"/>
      </g>`;
  },

  // Booking Momotaro — darker, cooler
  bookingMomotaro(x, y, scale = 1) {
    const s = scale;
    return `
      <g transform="translate(${x},${y}) scale(${s})" class="char-booking">
        <!-- Body dark -->
        <rect x="-18" y="20" width="36" height="40" rx="4" fill="#1a1a3a"/>
        <!-- Cape -->
        <path d="M-20,22 L-28,70 L0,60 L28,70 L20,22 Z" fill="#2a006a" opacity="0.8"/>
        <!-- Gold trim -->
        <rect x="-18" y="38" width="36" height="6" fill="#ffd700"/>
        <!-- Arms -->
        <rect x="-28" y="22" width="12" height="28" rx="6" fill="#f5c89a"/>
        <rect x="16" y="22" width="12" height="28" rx="6" fill="#f5c89a"/>
        <!-- Head -->
        <ellipse cx="0" cy="0" rx="20" ry="22" fill="#f5c89a"/>
        <!-- Hair — spiky cool -->
        <polygon points="0,-26 -8,-18 -4,-16 0,-24 4,-16 8,-18" fill="#1a1a1a"/>
        <polygon points="-6,-24 -14,-16 -10,-14" fill="#1a1a1a"/>
        <polygon points="6,-24 14,-16 10,-14" fill="#1a1a1a"/>
        <!-- Cool eyes — sharp -->
        <polyline points="-14,-4 -10,-6 -6,-4" fill="none" stroke="#1a1aaa" stroke-width="2.5" stroke-linecap="round"/>
        <polyline points="6,-4 10,-6 14,-4" fill="none" stroke="#1a1aaa" stroke-width="2.5" stroke-linecap="round"/>
        <!-- Smirk -->
        <path d="M-4,10 Q2,14 6,10" fill="none" stroke="#804040" stroke-width="2"/>
        <!-- Star mark on forehead -->
        <text x="0" y="-8" text-anchor="middle" font-size="10" fill="#ffd700">★</text>
        <!-- Legs -->
        <rect x="-14" y="60" width="12" height="24" rx="4" fill="#1a1a3a"/>
        <rect x="2" y="60" width="12" height="24" rx="4" fill="#1a1a3a"/>
        <ellipse cx="-8" cy="84" rx="8" ry="5" fill="#2a1a60"/>
        <ellipse cx="8" cy="84" rx="8" ry="5" fill="#2a1a60"/>
      </g>`;
  },

  shibaInu(x, y, scale = 1, painted = false) {
    const bodyColor = painted ? '#888' : '#e8a050';
    const earColor = painted ? '#666' : '#c06020';
    return `
      <g transform="translate(${x},${y}) scale(${s = scale})">
        <!-- Body -->
        <ellipse cx="0" cy="20" rx="22" ry="16" fill="${bodyColor}"/>
        <!-- Head -->
        <ellipse cx="0" cy="0" rx="18" ry="16" fill="${bodyColor}"/>
        <!-- Ears -->
        <polygon points="-18,-4 -14,-20 -8,-6" fill="${earColor}"/>
        <polygon points="18,-4 14,-20 8,-6" fill="${earColor}"/>
        <!-- Eyes -->
        <circle cx="-6" cy="-2" r="4" fill="#1a0a00"/>
        <circle cx="6" cy="-2" r="4" fill="#1a0a00"/>
        <circle cx="-5" cy="-3" r="1.5" fill="#fff"/>
        <circle cx="7" cy="-3" r="1.5" fill="#fff"/>
        <!-- Nose -->
        <ellipse cx="0" cy="6" rx="5" ry="3" fill="#1a0a00"/>
        <!-- Mouth -->
        <path d="M-3,9 Q0,13 3,9" fill="none" stroke="#1a0a00" stroke-width="1.5"/>
        <!-- Tongue (happy) -->
        <ellipse cx="0" cy="14" rx="4" ry="5" fill="#f06080"/>
        <!-- Tail (wagging) -->
        <path d="M22,16 Q38,4 32,-8" fill="none" stroke="${bodyColor}" stroke-width="8" stroke-linecap="round" class="animate-sway"/>
        <!-- Legs -->
        <rect x="-20" y="30" width="10" height="18" rx="5" fill="${bodyColor}"/>
        <rect x="-8" y="30" width="10" height="18" rx="5" fill="${bodyColor}"/>
        <rect x="4" y="30" width="10" height="18" rx="5" fill="${bodyColor}"/>
        ${painted ? '<text x="0" y="-30" text-anchor="middle" font-size="10" fill="#555">（灰色に塗装中…）</text>' : ''}
      </g>`;
  },

  monkey(x, y, scale = 1) {
    return `
      <g transform="translate(${x},${y}) scale(${scale})">
        <!-- Body -->
        <ellipse cx="0" cy="24" rx="16" ry="18" fill="#8B4513"/>
        <!-- Face -->
        <ellipse cx="0" cy="0" rx="16" ry="15" fill="#8B4513"/>
        <ellipse cx="0" cy="6" rx="10" ry="9" fill="#f5c8a0"/>
        <!-- Ears -->
        <circle cx="-17" cy="-2" r="7" fill="#8B4513"/>
        <circle cx="-17" cy="-2" r="4" fill="#f5a090"/>
        <circle cx="17" cy="-2" r="7" fill="#8B4513"/>
        <circle cx="17" cy="-2" r="4" fill="#f5a090"/>
        <!-- Eyes -->
        <circle cx="-6" cy="-4" r="4" fill="#1a0a00"/>
        <circle cx="6" cy="-4" r="4" fill="#1a0a00"/>
        <circle cx="-5" cy="-5" r="1.5" fill="#fff"/>
        <circle cx="7" cy="-5" r="1.5" fill="#fff"/>
        <!-- Nose -->
        <circle cx="-2" cy="2" r="2" fill="#1a0a00"/>
        <circle cx="2" cy="2" r="2" fill="#1a0a00"/>
        <!-- Grin -->
        <path d="M-7,10 Q0,16 7,10" fill="none" stroke="#1a0a00" stroke-width="2"/>
        <!-- Arms long -->
        <path d="M-16,18 Q-32,26 -30,42" fill="none" stroke="#8B4513" stroke-width="10" stroke-linecap="round"/>
        <path d="M16,18 Q32,26 30,42" fill="none" stroke="#8B4513" stroke-width="10" stroke-linecap="round"/>
        <!-- Hands -->
        <circle cx="-30" cy="44" r="7" fill="#8B4513"/>
        <circle cx="30" cy="44" r="7" fill="#8B4513"/>
        <!-- Legs -->
        <rect x="-12" y="38" width="10" height="22" rx="5" fill="#8B4513"/>
        <rect x="2" y="38" width="10" height="22" rx="5" fill="#8B4513"/>
        <!-- Tail -->
        <path d="M0,40 Q20,50 22,34 Q24,18 14,14" fill="none" stroke="#8B4513" stroke-width="6" stroke-linecap="round"/>
      </g>`;
  },

  pheasant(x, y, scale = 1) {
    return `
      <g transform="translate(${x},${y}) scale(${scale})">
        <!-- Body -->
        <ellipse cx="0" cy="10" rx="20" ry="14" fill="#8B6914"/>
        <!-- Wing -->
        <ellipse cx="-4" cy="10" rx="18" ry="10" fill="#6B8B14" transform="rotate(-10)"/>
        <!-- Tail feathers -->
        <path d="M16,14 Q30,0 36,-10" fill="none" stroke="#6B8B14" stroke-width="4" stroke-linecap="round"/>
        <path d="M16,16 Q32,8 40,0" fill="none" stroke="#2a6a2a" stroke-width="3" stroke-linecap="round"/>
        <path d="M16,18 Q30,18 36,12" fill="none" stroke="#8B4514" stroke-width="3" stroke-linecap="round"/>
        <!-- Head -->
        <circle cx="-16" cy="-6" r="10" fill="#1a4a8a"/>
        <!-- Red face patch -->
        <ellipse cx="-19" cy="-4" rx="5" ry="4" fill="#e83030"/>
        <!-- Beak -->
        <polygon points="-26,-8 -30,-4 -26,-2" fill="#c8a820"/>
        <!-- Eye -->
        <circle cx="-13" cy="-8" r="3" fill="#1a0a00"/>
        <circle cx="-12" cy="-9" r="1" fill="#fff"/>
        <!-- Legs -->
        <line x1="-4" y1="22" x2="-8" y2="36" stroke="#c8a820" stroke-width="3"/>
        <line x1="4" y1="22" x2="4" y2="36" stroke="#c8a820" stroke-width="3"/>
        <path d="M-8,36 L-14,40 M-8,36 L-4,41" stroke="#c8a820" stroke-width="2"/>
        <path d="M4,36 L-2,40 M4,36 L8,41" stroke="#c8a820" stroke-width="2"/>
      </g>`;
  },

  wolf(x, y, scale = 1) {
    return `
      <g transform="translate(${x},${y}) scale(${scale})">
        <!-- Body -->
        <ellipse cx="0" cy="20" rx="26" ry="20" fill="#888"/>
        <!-- Head -->
        <ellipse cx="-20" cy="0" rx="22" ry="18" fill="#888"/>
        <!-- Snout -->
        <ellipse cx="-38" cy="4" rx="12" ry="9" fill="#aaa"/>
        <!-- Nose -->
        <ellipse cx="-44" cy="2" rx="4" ry="3" fill="#1a0a00"/>
        <!-- Ears pointed -->
        <polygon points="-28,-16 -22,-30 -16,-16" fill="#666"/>
        <polygon points="-10,-14 -6,-26 -2,-14" fill="#666"/>
        <!-- Eyes fierce -->
        <ellipse cx="-24" cy="-4" rx="5" ry="4" fill="#ffd700"/>
        <ellipse cx="-10" cy="-4" rx="5" ry="4" fill="#ffd700"/>
        <ellipse cx="-24" cy="-4" rx="2" ry="3" fill="#1a0a00"/>
        <ellipse cx="-10" cy="-4" rx="2" ry="3" fill="#1a0a00"/>
        <!-- Fangs -->
        <path d="M-46,6 L-44,14 L-42,6" fill="#fff"/>
        <path d="M-40,6 L-38,14 L-36,6" fill="#fff"/>
        <!-- Legs -->
        <rect x="-18" y="34" width="10" height="22" rx="5" fill="#666"/>
        <rect x="-4" y="34" width="10" height="22" rx="5" fill="#666"/>
        <rect x="8" y="34" width="10" height="22" rx="5" fill="#888"/>
        <!-- Tail -->
        <path d="M24,18 Q44,10 46,-4" fill="none" stroke="#888" stroke-width="10" stroke-linecap="round"/>
      </g>`;
  },

  gorilla(x, y, scale = 1) {
    return `
      <g transform="translate(${x},${y}) scale(${scale})">
        <!-- Body massive -->
        <ellipse cx="0" cy="30" rx="36" ry="34" fill="#1a1a1a"/>
        <!-- Chest lighter -->
        <ellipse cx="0" cy="28" rx="24" ry="22" fill="#2a2a2a"/>
        <!-- Head -->
        <ellipse cx="0" cy="-6" rx="28" ry="26" fill="#1a1a1a"/>
        <!-- Face -->
        <ellipse cx="0" cy="2" rx="20" ry="16" fill="#2a2a2a"/>
        <!-- Nose flat -->
        <ellipse cx="0" cy="0" rx="8" ry="6" fill="#1a0a00"/>
        <!-- Nostrils -->
        <circle cx="-4" cy="0" r="3" fill="#000"/>
        <circle cx="4" cy="0" r="3" fill="#000"/>
        <!-- Eyes -->
        <circle cx="-12" cy="-10" r="6" fill="#2a1a00"/>
        <circle cx="12" cy="-10" r="6" fill="#2a1a00"/>
        <circle cx="-11" cy="-11" r="2" fill="#fff"/>
        <circle cx="13" cy="-11" r="2" fill="#fff"/>
        <!-- Brow ridge -->
        <path d="M-20,-14 Q0,-22 20,-14" fill="none" stroke="#111" stroke-width="6" stroke-linecap="round"/>
        <!-- Ears -->
        <circle cx="-28" cy="-4" r="10" fill="#1a1a1a"/>
        <circle cx="28" cy="-4" r="10" fill="#1a1a1a"/>
        <!-- Huge arms -->
        <path d="M-36,10 Q-56,26 -52,52" fill="none" stroke="#1a1a1a" stroke-width="20" stroke-linecap="round"/>
        <path d="M36,10 Q56,26 52,52" fill="none" stroke="#1a1a1a" stroke-width="20" stroke-linecap="round"/>
        <!-- Knuckles on ground -->
        <ellipse cx="-52" cy="54" rx="12" ry="8" fill="#1a1a1a"/>
        <ellipse cx="52" cy="54" rx="12" ry="8" fill="#1a1a1a"/>
        <!-- Legs -->
        <rect x="-20" y="58" width="16" height="26" rx="8" fill="#1a1a1a"/>
        <rect x="4" y="58" width="16" height="26" rx="8" fill="#1a1a1a"/>
      </g>`;
  },

  hawk(x, y, scale = 1) {
    return `
      <g transform="translate(${x},${y}) scale(${scale})">
        <!-- Body -->
        <ellipse cx="0" cy="0" rx="16" ry="12" fill="#8B5014"/>
        <!-- Wings spread -->
        <path d="M-16,-4 Q-36,-20 -56,-16 Q-44,-8 -16,4 Z" fill="#6B3a0a"/>
        <path d="M16,-4 Q36,-20 56,-16 Q44,-8 16,4 Z" fill="#6B3a0a"/>
        <!-- Wing tips -->
        <path d="M-56,-16 Q-62,-12 -58,-6" fill="none" stroke="#4a2a00" stroke-width="2"/>
        <path d="M56,-16 Q62,-12 58,-6" fill="none" stroke="#4a2a00" stroke-width="2"/>
        <!-- Head -->
        <circle cx="-14" cy="-8" r="10" fill="#c8a020"/>
        <!-- Fierce eye -->
        <circle cx="-17" cy="-10" r="4" fill="#1a0a00"/>
        <circle cx="-16" cy="-11" r="1.5" fill="#fff"/>
        <!-- Hooked beak -->
        <path d="M-24,-10 Q-30,-8 -26,-4 Q-22,-6 -22,-10 Z" fill="#c8a020"/>
        <!-- Tail -->
        <path d="M10,4 L18,18 M12,6 L22,18 M14,8 L26,18" stroke="#8B5014" stroke-width="3" stroke-linecap="round"/>
        <!-- Talons -->
        <path d="M-6,10 L-10,22 M-2,10 L-2,22 M2,10 L4,22" stroke="#c8a020" stroke-width="2.5" stroke-linecap="round"/>
      </g>`;
  },

  oni(x, y, scale = 1, color = '#e83030') {
    const hornColor = color === '#e83030' ? '#c82020' : '#2020c8';
    return `
      <g transform="translate(${x},${y}) scale(${scale})">
        <!-- Body -->
        <rect x="-20" y="20" width="40" height="45" rx="5" fill="${color}"/>
        <!-- Leopard pattern -->
        <circle cx="-8" cy="35" r="5" fill="${color === '#e83030' ? '#c02020' : '#2020a0'}" opacity="0.5"/>
        <circle cx="8" cy="45" r="4" fill="${color === '#e83030' ? '#c02020' : '#2020a0'}" opacity="0.5"/>
        <!-- Club -->
        <rect x="20" y="0" width="10" height="50" rx="5" fill="#5a3510"/>
        <ellipse cx="25" cy="0" rx="12" ry="10" fill="#5a3510"/>
        <circle cx="20" cy="-4" r="4" fill="#888"/>
        <circle cx="30" cy="-4" r="4" fill="#888"/>
        <circle cx="25" cy="6" r="4" fill="#888"/>
        <!-- Head -->
        <ellipse cx="0" cy="0" rx="22" ry="20" fill="${color}"/>
        <!-- Horns -->
        <polygon points="-10,-18 -6,-36 -2,-18" fill="${hornColor}"/>
        <polygon points="10,-18 14,-36 18,-18" fill="${hornColor}"/>
        <!-- Eyebrows fierce -->
        <path d="M-16,-6 L-8,-10" stroke="#1a0a00" stroke-width="3" stroke-linecap="round"/>
        <path d="M8,-10 L16,-6" stroke="#1a0a00" stroke-width="3" stroke-linecap="round"/>
        <!-- Eyes -->
        <circle cx="-10" cy="-2" r="5" fill="#fff"/>
        <circle cx="10" cy="-2" r="5" fill="#fff"/>
        <circle cx="-10" cy="-2" r="3" fill="#1a0a00"/>
        <circle cx="10" cy="-2" r="3" fill="#1a0a00"/>
        <!-- Tusks -->
        <path d="M-8,14 L-6,24 L-2,14" fill="#fff"/>
        <path d="M2,14 L4,24 L8,14" fill="#fff"/>
        <!-- Mouth -->
        <path d="M-10,14 Q0,20 10,14" fill="none" stroke="#1a0a00" stroke-width="2"/>
        <!-- Legs -->
        <rect x="-16" y="65" width="13" height="20" rx="5" fill="${color}"/>
        <rect x="3" y="65" width="13" height="20" rx="5" fill="${color}"/>
      </g>`;
  },

  peach(x, y, scale = 1) {
    return `
      <g transform="translate(${x},${y}) scale(${scale})">
        <path d="M0,-30 Q28,-28 30,0 Q30,30 0,40 Q-30,30 -30,0 Q-28,-28 0,-30 Z" fill="#f5809a"/>
        <path d="M0,-30 Q-4,-10 0,40 Q4,-10 0,-30 Z" fill="#e86088" opacity="0.5"/>
        <path d="M0,-32 Q4,-44 14,-38" fill="none" stroke="#3a7020" stroke-width="3" stroke-linecap="round"/>
        <path d="M2,-36 Q14,-38 14,-30" fill="none" stroke="#3a7020" stroke-width="2" stroke-linecap="round"/>
        <ellipse cx="0" cy="6" rx="30" ry="34" fill="#f5a0b8" opacity="0.3"/>
      </g>`;
  },

  // Kibidango (millet dumpling on skewer)
  kibidango(x, y, scale = 1) {
    return `
      <g transform="translate(${x},${y}) scale(${scale})">
        <line x1="0" y1="-30" x2="0" y2="30" stroke="#8B5014" stroke-width="3"/>
        <circle cx="0" cy="-20" r="10" fill="#f5c840"/>
        <circle cx="0" cy="0" r="10" fill="#f5c840"/>
        <circle cx="0" cy="20" r="10" fill="#f5c840"/>
        <circle cx="0" cy="-20" r="8" fill="#e8b820" opacity="0.5"/>
        <circle cx="0" cy="0" r="8" fill="#e8b820" opacity="0.5"/>
        <circle cx="0" cy="20" r="8" fill="#e8b820" opacity="0.5"/>
      </g>`;
  },

  stars(count = 20) {
    let s = '';
    for (let i = 0; i < count; i++) {
      const x = Math.random() * 800;
      const y = Math.random() * 200;
      const r = Math.random() * 2 + 0.5;
      const delay = Math.random() * 2;
      s += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(1)}" fill="#fff" opacity="${(0.4 + Math.random() * 0.6).toFixed(2)}" class="star" style="animation-delay:${delay.toFixed(1)}s"/>`;
    }
    return s;
  }
};

// ============================================================
//  Scene definitions
// ============================================================
const SCENES = [
  // ── 0. TITLE ──
  {
    id: 'title',
    bg: '#0d0520',
    label: 'オープニング',
    text: '',
    renderSVG: () => `
      <svg viewBox="0 0 800 520" xmlns="http://www.w3.org/2000/svg">
        ${SVG.stars(40)}
        <!-- Moon -->
        <circle cx="650" cy="80" r="50" fill="#fff9e0" opacity="0.9"/>
        <circle cx="668" cy="68" r="44" fill="#0d0520"/>
        <!-- Mountains -->
        <polygon points="0,400 150,180 300,400" fill="#1a1040"/>
        <polygon points="200,400 380,150 560,400" fill="#120d38"/>
        <polygon points="500,400 680,200 800,400" fill="#1a1040"/>
        <!-- Island in distance -->
        <ellipse cx="620" cy="370" rx="100" ry="30" fill="#2a0a0a"/>
        <!-- Sea reflection -->
        <rect x="0" y="380" width="800" height="140" fill="#050318" opacity="0.9"/>
        <path d="M0,380 Q100,370 200,380 Q300,390 400,380 Q500,370 600,380 Q700,390 800,380" fill="#0a0830" opacity="0.5"/>
        <!-- Title -->
        <text x="400" y="200" text-anchor="middle" font-size="62" font-family="'Hiragino Mincho ProN','Yu Mincho',serif" fill="#ffd700" filter="url(#glow)">ブッキング</text>
        <text x="400" y="276" text-anchor="middle" font-size="72" font-family="'Hiragino Mincho ProN','Yu Mincho',serif" fill="#ff8888">桃太郎</text>
        <text x="400" y="320" text-anchor="middle" font-size="18" fill="#c8a060" letter-spacing="6">〜 ダブルブッキングの鬼ヶ島 〜</text>
        <!-- Glow filter -->
        <defs>
          <filter id="glow"><feGaussianBlur stdDeviation="4" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        </defs>
        <!-- Small peach floating -->
        <g class="animate-float" style="animation-duration:4s">
          ${SVG.peach(120, 300, 0.5)}
        </g>
        <g class="animate-float" style="animation-duration:3.5s;animation-delay:1s">
          ${SVG.peach(680, 280, 0.4)}
        </g>
      </svg>`,
    narration: '昔々、あるところに……\nスクロールで時代が始まる。'
  },

  // ── 1. PEACH BIRTH ──
  {
    id: 'peach-birth',
    bg: '#1a2a10',
    label: '第一章：桃から生まれた',
    text: '',
    renderSVG: () => `
      <svg viewBox="0 0 800 520" xmlns="http://www.w3.org/2000/svg">
        <!-- Sky gradient -->
        <defs>
          <linearGradient id="sky1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#87ceeb"/>
            <stop offset="100%" stop-color="#e0f4ff"/>
          </linearGradient>
          <linearGradient id="river" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#4488cc"/>
            <stop offset="100%" stop-color="#66aaee"/>
          </linearGradient>
        </defs>
        <rect width="800" height="520" fill="url(#sky1)"/>
        <!-- Clouds -->
        <ellipse cx="150" cy="80" rx="60" ry="30" fill="#fff" opacity="0.9"/>
        <ellipse cx="200" cy="70" rx="50" ry="25" fill="#fff" opacity="0.9"/>
        <ellipse cx="600" cy="100" rx="70" ry="30" fill="#fff" opacity="0.8"/>
        <!-- Hills -->
        <ellipse cx="0" cy="400" rx="200" ry="120" fill="#3a8020"/>
        <ellipse cx="800" cy="400" rx="200" ry="120" fill="#3a8020"/>
        <!-- Ground -->
        <rect x="0" y="380" width="800" height="140" fill="#4a9030"/>
        <!-- River -->
        <path d="M0,340 Q200,320 400,340 Q600,360 800,340 L800,400 Q600,380 400,400 Q200,420 0,400 Z" fill="url(#river)" opacity="0.85"/>
        <!-- Wave lines -->
        <path d="M50,355 Q100,345 150,355" fill="none" stroke="#fff" stroke-width="2" opacity="0.5"/>
        <path d="M300,365 Q360,355 420,365" fill="none" stroke="#fff" stroke-width="2" opacity="0.5"/>
        <path d="M600,348 Q650,340 700,348" fill="none" stroke="#fff" stroke-width="2" opacity="0.5"/>
        <!-- GIANT PEACH floating down river -->
        <g class="animate-float" style="animation-duration:3s">
          <g transform="translate(380,290) scale(2)">
            ${SVG.peach(0, 0, 1)}
          </g>
        </g>
        <!-- Old woman surprised -->
        <g transform="translate(160, 300)">
          <!-- Kimono body -->
          <rect x="-15" y="15" width="30" height="50" rx="5" fill="#8080c0"/>
          <!-- Head -->
          <circle cx="0" cy="0" r="18" fill="#f5c89a"/>
          <!-- White hair bun -->
          <ellipse cx="0" cy="-16" rx="12" ry="8" fill="#e0e0e0"/>
          <!-- Surprise eyes -->
          <circle cx="-7" cy="-2" r="5" fill="#fff"/>
          <circle cx="7" cy="-2" r="5" fill="#fff"/>
          <circle cx="-7" cy="-2" r="3" fill="#1a0a00"/>
          <circle cx="7" cy="-2" r="3" fill="#1a0a00"/>
          <!-- Open mouth -->
          <ellipse cx="0" cy="8" rx="5" ry="4" fill="#c04040"/>
          <!-- Arms reaching -->
          <path d="M-15,20 Q-30,10 -36,20" fill="none" stroke="#f5c89a" stroke-width="8" stroke-linecap="round"/>
          <!-- Basket -->
          <rect x="-44" y="14" width="16" height="14" rx="3" fill="#8B5014"/>
          <path d="-44,14 Q-36,8 -28,14" fill="none" stroke="#8B5014" stroke-width="2"/>
          <!-- Speech bubble -->
          <g class="fade-in-up">
            <rect x="20" y="-50" width="120" height="40" rx="10" fill="#fff" stroke="#c8860a" stroke-width="2"/>
            <polygon points="20,0 30,-10 40,0" fill="#fff" stroke="#c8860a" stroke-width="1"/>
            <text x="80" y="-34" text-anchor="middle" font-size="12" fill="#1a0a00">おやまあ！</text>
            <text x="80" y="-18" text-anchor="middle" font-size="11" fill="#666">なんと大きな桃じゃ</text>
          </g>
        </g>
      </svg>`,
    narration: '川上から、ドンブラコ、ドンブラコと……\n大きな桃が流れてきました。\nおばあさんが桃を家へ持って帰ると——'
  },

  // ── 2. MOMOTARO BORN ──
  {
    id: 'momotaro-born',
    bg: '#1a2a10',
    label: '誕生',
    renderSVG: () => `
      <svg viewBox="0 0 800 520" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="burst" cx="50%" cy="50%">
            <stop offset="0%" stop-color="#fff9c0" stop-opacity="1"/>
            <stop offset="40%" stop-color="#ffd700" stop-opacity="0.6"/>
            <stop offset="100%" stop-color="#ff8800" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <!-- Room background -->
        <rect width="800" height="520" fill="#f0e8d0"/>
        <rect x="0" y="380" width="800" height="140" fill="#c8a060"/>
        <!-- Burst of light -->
        <circle cx="400" cy="260" r="200" fill="url(#burst)" class="animate-sparkle" style="animation-duration:2s"/>
        <!-- Sparkles -->
        <text x="300" y="140" font-size="24" class="star">✦</text>
        <text x="500" y="140" font-size="20" class="star" style="animation-delay:0.3s">✦</text>
        <text x="240" y="240" font-size="18" class="star" style="animation-delay:0.6s">✦</text>
        <text x="560" y="220" font-size="22" class="star" style="animation-delay:0.9s">✦</text>
        <text x="350" y="160" font-size="16" class="star" style="animation-delay:1.2s">✦</text>
        <!-- Broken peach halves -->
        <path d="M220,280 Q260,200 340,260 L340,380 Q280,380 220,380 Z" fill="#f5809a"/>
        <path d="M460,280 Q540,200 580,280 L580,380 Q520,380 460,380 Z" fill="#f5809a"/>
        <!-- Baby Momotaro stands in peach -->
        <g class="animate-bounce" style="animation-delay:0.5s">
          ${SVG.momotaro(400, 300, 0.8)}
        </g>
        <!-- Old couple reactions -->
        <g transform="translate(120,310)" class="fade-in-up" style="animation-delay:0.8s">
          <text x="0" y="0" text-anchor="middle" font-size="30">👴</text>
          <text x="0" y="30" text-anchor="middle" font-size="11" fill="#666">じいさん</text>
        </g>
        <g transform="translate(680,310)" class="fade-in-up" style="animation-delay:0.8s">
          <text x="0" y="0" text-anchor="middle" font-size="30">👵</text>
          <text x="0" y="30" text-anchor="middle" font-size="11" fill="#666">ばあさん</text>
        </g>
        <!-- Title banner -->
        <rect x="200" y="50" width="400" height="60" rx="8" fill="rgba(0,0,0,0.7)"/>
        <text x="400" y="90" text-anchor="middle" font-size="28" font-family="serif" fill="#ffd700">桃太郎、誕生！</text>
      </svg>`,
    narration: 'パカーン！！\n桃の中から元気な男の子が生まれました。\nその子は「桃太郎」と名付けられ、\nすくすくと育ち、やがて鬼退治を志すのでした。'
  },

  // ── 3. COMPANIONS ──
  {
    id: 'companions',
    bg: '#1a3010',
    label: '第二章：仲間集め',
    renderSVG: () => `
      <svg viewBox="0 0 800 520" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="sky2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#6ab0e8"/>
            <stop offset="100%" stop-color="#c8e8ff"/>
          </linearGradient>
        </defs>
        <rect width="800" height="520" fill="url(#sky2)"/>
        <!-- Path road -->
        <path d="M0,440 Q400,400 800,440 L800,520 L0,520 Z" fill="#8B6914"/>
        <path d="M380,420 Q400,410 420,420 L430,520 L370,520 Z" fill="#a07820" opacity="0.5"/>
        <!-- Trees -->
        <g transform="translate(80,280)">
          <rect x="-8" y="20" width="16" height="60" fill="#5a3510"/>
          <circle cx="0" cy="0" r="40" fill="#2a6020"/>
          <circle cx="-20" cy="10" r="30" fill="#3a7030"/>
          <circle cx="20" cy="10" r="30" fill="#3a7030"/>
        </g>
        <g transform="translate(700,280)">
          <rect x="-8" y="20" width="16" height="60" fill="#5a3510"/>
          <circle cx="0" cy="0" r="40" fill="#2a6020"/>
          <circle cx="-20" cy="10" r="30" fill="#3a7030"/>
        </g>
        <!-- Momotaro walking -->
        <g class="animate-float" style="animation-duration:2s">
          ${SVG.momotaro(300, 360, 1.1)}
        </g>
        <!-- Flag -->
        <g transform="translate(320,290)">
          <line x1="0" y1="0" x2="0" y2="-60" stroke="#8B5014" stroke-width="3"/>
          <polygon points="0,0 40,-15 0,-30" fill="#e83030"/>
          <text x="20" y="-12" text-anchor="middle" font-size="8" fill="#fff">鬼退治</text>
        </g>
        <!-- Shiba Inu -->
        <g transform="translate(460,388) scale(0.85)" class="animate-float" style="animation-duration:1.8s">
          ${SVG.shibaInu(0, 0, 1)}
        </g>
        <!-- Monkey on shoulder -->
        <g transform="translate(272,280) scale(0.6)" class="animate-sway">
          ${SVG.monkey(0, 0, 1)}
        </g>
        <!-- Pheasant flying -->
        <g transform="translate(580,240) scale(0.7)" class="animate-float" style="animation-duration:2.5s">
          ${SVG.pheasant(0, 0, 1)}
        </g>
        <!-- Kibidango exchange speech bubble -->
        <rect x="440" y="180" width="180" height="55" rx="10" fill="#fff" stroke="#c8860a" stroke-width="2"/>
        <polygon points="460,235 470,250 480,235" fill="#fff" stroke="#c8860a" stroke-width="1"/>
        <text x="530" y="202" text-anchor="middle" font-size="12" fill="#1a0a00">きびだんご一つで</text>
        <text x="530" y="220" text-anchor="middle" font-size="12" fill="#1a0a00">お供します！🍡</text>
        <!-- Label -->
        <text x="400" y="50" text-anchor="middle" font-size="22" font-family="serif" fill="#1a0a00">いざ、鬼ヶ島へ！</text>
        <text x="230" y="480" text-anchor="middle" font-size="12" fill="#444">犬</text>
        <text x="390" y="480" text-anchor="middle" font-size="12" fill="#444">桃太郎</text>
        <text x="540" y="480" text-anchor="middle" font-size="12" fill="#444">猿</text>
        <text x="600" y="300" text-anchor="middle" font-size="12" fill="#444">きじ</text>
      </svg>`,
    narration: '桃太郎は腰にきびだんごをつけて旅に出ました。\n道中、柴犬・猿・きじがきびだんごに釣られて仲間に。\n「日本一のきびだんごだもの、しゃーない」\nこうして4人旅が始まったのです。'
  },

  // ── 4. ARRIVAL / DISCOVERY ──
  {
    id: 'arrival',
    bg: '#200a0a',
    label: '第三章：鬼ヶ島に到着',
    renderSVG: () => `
      <svg viewBox="0 0 800 520" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="darkSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#0d0520"/>
            <stop offset="60%" stop-color="#3d0a0a"/>
            <stop offset="100%" stop-color="#600808"/>
          </linearGradient>
          <linearGradient id="darkSea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#0a0830"/>
            <stop offset="100%" stop-color="#050318"/>
          </linearGradient>
        </defs>
        <rect width="800" height="520" fill="url(#darkSky)"/>
        ${SVG.stars(25)}
        <!-- Ominous moon red -->
        <circle cx="680" cy="90" r="55" fill="#c83030" opacity="0.8"/>
        <circle cx="680" cy="90" r="48" fill="#e04040" opacity="0.6"/>
        <!-- Island silhouette -->
        <path d="M100,400 Q200,300 300,320 Q360,280 420,300 Q480,260 560,310 Q640,280 700,340 L700,520 L100,520 Z" fill="#1a0808"/>
        <!-- Castle on island -->
        <rect x="340" y="220" width="120" height="100" fill="#2a0808"/>
        <rect x="360" y="180" width="80" height="50" fill="#2a0808"/>
        <rect x="370" y="160" width="60" height="30" fill="#1a0808"/>
        <!-- Castle towers -->
        <rect x="330" y="200" width="20" height="80" fill="#2a0808"/>
        <polygon points="330,200 340,180 350,200" fill="#c83030"/>
        <rect x="450" y="200" width="20" height="80" fill="#2a0808"/>
        <polygon points="450,200 460,180 470,200" fill="#c83030"/>
        <!-- Fire torches -->
        <g style="animation: flicker 0.5s ease-in-out infinite">
          <ellipse cx="340" cy="196" rx="6" ry="10" fill="#ff8800" opacity="0.9"/>
          <ellipse cx="340" cy="192" rx="4" ry="6" fill="#ffcc00"/>
        </g>
        <g style="animation: flicker 0.5s ease-in-out infinite; animation-delay: 0.2s">
          <ellipse cx="460" cy="196" rx="6" ry="10" fill="#ff8800" opacity="0.9"/>
          <ellipse cx="460" cy="192" rx="4" ry="6" fill="#ffcc00"/>
        </g>
        <!-- Sea -->
        <rect x="0" y="420" width="800" height="100" fill="url(#darkSea)" opacity="0.9"/>
        <!-- Boat -->
        <path d="M160,400 Q220,390 280,400 L270,430 L170,430 Z" fill="#5a3510"/>
        <rect x="210" y="370" width="4" height="36" fill="#3a2000"/>
        <polygon points="214,374 214,410 250,392" fill="#c8a060" opacity="0.8"/>
        <!-- Team on boat -->
        <g transform="translate(200,380) scale(0.5)">
          ${SVG.momotaro(0, 0, 1, 'angry')}
        </g>
        <g transform="translate(240,385) scale(0.35)">
          ${SVG.shibaInu(0, 0, 1)}
        </g>
        <!-- Exclamation -->
        <text x="400" y="100" text-anchor="middle" font-size="18" fill="#ff6666">！？　鬼ヶ島に近づくと……</text>
        <text x="400" y="130" text-anchor="middle" font-size="14" fill="#cc8888">異変が…城から聞こえるのは鬼の悲鳴ではなく</text>
        <text x="400" y="155" text-anchor="middle" font-size="14" fill="#cc8888">「従います！！」という声だった——</text>
      </svg>`,
    narration: '鬼ヶ島に近づくと、なにかがおかしい。\n鬼の叫び声が聞こえると思っていたのに……\n聞こえてくるのは「はい！わかりました！！」という声。\n桃太郎たちが上陸すると、衝撃の光景が広がっていた。'
  },

  // ── 5. BOOKING MOMOTARO ──
  {
    id: 'booking-momotaro',
    bg: '#0d0520',
    label: '第四章：ブッキング桃太郎',
    renderSVG: () => `
      <svg viewBox="0 0 800 520" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="evil-aura" cx="50%" cy="50%">
            <stop offset="0%" stop-color="#6600cc" stop-opacity="0.4"/>
            <stop offset="100%" stop-color="#000" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="800" height="520" fill="#0d0520"/>
        ${SVG.stars(30)}
        <!-- Evil aura behind booking momotaro -->
        <circle cx="580" cy="240" r="160" fill="url(#evil-aura)"/>
        <!-- Throne -->
        <rect x="520" y="260" width="120" height="120" rx="5" fill="#2a1050"/>
        <rect x="520" y="220" width="120" height="50" rx="5" fill="#2a1050"/>
        <rect x="510" y="200" width="20" height="180" rx="5" fill="#3a1a70"/>
        <rect x="630" y="200" width="20" height="180" rx="5" fill="#3a1a70"/>
        <polygon points="510,200 520,176 530,200" fill="#ffd700"/>
        <polygon points="630,200 640,176 650,200" fill="#ffd700"/>
        <!-- Booking Momotaro on throne -->
        <g transform="translate(580,220)">
          ${SVG.bookingMomotaro(0, 0, 1.15)}
        </g>
        <!-- Wolf bodyguard -->
        <g transform="translate(440,320) scale(0.75)">
          ${SVG.wolf(0, 0, 1)}
        </g>
        <!-- Hawk on shoulder -->
        <g transform="translate(614,216) scale(0.55)">
          ${SVG.hawk(0, 0, 1)}
        </g>
        <!-- Gorilla behind -->
        <g transform="translate(700,290) scale(0.7)">
          ${SVG.gorilla(0, 0, 1)}
        </g>
        <!-- Oni bowing submissively -->
        <g transform="translate(160,340) scale(0.7)">
          ${SVG.oni(0, 0, 1, '#e83030')}
          <!-- Bow gesture -->
          <g transform="translate(0,90) rotate(45)">
            <rect x="-8" y="-30" width="16" height="30" rx="4" fill="#e83030"/>
          </g>
        </g>
        <g transform="translate(260,350) scale(0.65)">
          ${SVG.oni(0, 0, 1, '#3030e8')}
        </g>
        <!-- "BOOKING" label -->
        <rect x="460" y="100" width="240" height="50" rx="25" fill="#ffd700"/>
        <text x="580" y="133" text-anchor="middle" font-size="22" font-weight="bold" fill="#1a0a00">上位互換 桃太郎</text>
        <!-- Shock of our momotaro and team at left edge -->
        <g transform="translate(70,340) scale(0.65)">
          ${SVG.momotaro(0, 0, 1, 'sad')}
        </g>
        <!-- Speech bubble from Booking -->
        <rect x="350" y="150" width="200" height="60" rx="10" fill="#1a0a3a" stroke="#ffd700" stroke-width="2"/>
        <polygon points="560,175 580,180 560,190" fill="#1a0a3a" stroke="#ffd700" stroke-width="1"/>
        <text x="450" y="175" text-anchor="middle" font-size="13" fill="#ffd700">鬼ヶ島は</text>
        <text x="450" y="194" text-anchor="middle" font-size="13" fill="#ffd700">我が支配下だ 😏</text>
        <!-- Labels -->
        <text x="160" y="430" text-anchor="middle" font-size="11" fill="#cc4444">赤鬼（服従中）</text>
        <text x="260" y="440" text-anchor="middle" font-size="11" fill="#4444cc">青鬼（服従中）</text>
        <text x="440" y="450" text-anchor="middle" font-size="11" fill="#aaa">狼</text>
        <text x="700" y="430" text-anchor="middle" font-size="11" fill="#aaa">ゴリラ</text>
      </svg>`,
    narration: '——なんと！　もう一人の桃太郎がいた！！\n\nその桃太郎は「上位互換桃太郎」。\n狼・ゴリラ・鷹という最強部隊を率い、鬼ヶ島を制圧済み。\n鬼たちは全員、絶対服従させられていた。\n\n「かわいそうに……鬼を解放してあげたい」\n桃太郎は思った。だが——相手はあきらかに格上だ。'
  },

  // ── 6. STRATEGY ──
  {
    id: 'strategy',
    bg: '#0a1a0a',
    label: '第五章：作戦会議',
    renderSVG: () => `
      <svg viewBox="0 0 800 520" xmlns="http://www.w3.org/2000/svg">
        <!-- Night forest hideout -->
        <rect width="800" height="520" fill="#050e05"/>
        <!-- Trees silhouettes -->
        <rect x="60" y="100" width="20" height="420" fill="#0a1a0a"/>
        <circle cx="70" cy="100" r="50" fill="#0a1a0a"/>
        <rect x="700" y="80" width="20" height="440" fill="#0a1a0a"/>
        <circle cx="710" cy="80" r="55" fill="#0a1a0a"/>
        <!-- Campfire -->
        <g transform="translate(400,380)">
          <ellipse cx="0" cy="20" rx="30" ry="8" fill="#3a2000"/>
          <rect x="-20" y="0" width="8" height="24" rx="3" fill="#5a3510" transform="rotate(-15)"/>
          <rect x="12" y="0" width="8" height="24" rx="3" fill="#5a3510" transform="rotate(15)"/>
          <ellipse cx="0" cy="0" rx="18" ry="24" fill="#ff8800" style="animation: flicker 0.4s ease-in-out infinite"/>
          <ellipse cx="0" cy="-4" rx="12" ry="16" fill="#ffcc00" style="animation: flicker 0.4s ease-in-out infinite; animation-delay:0.1s"/>
          <ellipse cx="0" cy="-8" rx="6" ry="10" fill="#fff4a0" style="animation: flicker 0.3s ease-in-out infinite; animation-delay:0.2s"/>
        </g>
        <!-- Team sitting around fire -->
        <g transform="translate(220,340) scale(0.85)">
          ${SVG.momotaro(0, 0, 1)}
        </g>
        <g transform="translate(310,360) scale(0.65)">
          ${SVG.shibaInu(0, 0, 1)}
        </g>
        <g transform="translate(500,345) scale(0.7)">
          ${SVG.monkey(0, 0, 1)}
        </g>
        <g transform="translate(580,340) scale(0.6)">
          ${SVG.pheasant(0, 0, 1)}
        </g>
        <!-- Thought bubble from Momotaro — plan -->
        <g class="fade-in-up">
          <ellipse cx="220" cy="240" rx="100" ry="60" fill="rgba(255,255,255,0.95)" stroke="#c8860a" stroke-width="2"/>
          <circle cx="220" cy="305" r="6" fill="rgba(255,255,255,0.95)" stroke="#c8860a" stroke-width="1.5"/>
          <circle cx="222" cy="320" r="4" fill="rgba(255,255,255,0.95)" stroke="#c8860a" stroke-width="1.5"/>
          <!-- Plan text in bubble -->
          <text x="220" y="220" text-anchor="middle" font-size="11" fill="#1a0a00">①狼→しば犬で突破</text>
          <text x="220" y="237" text-anchor="middle" font-size="11" fill="#1a0a00">②ゴリラ→猿で突破</text>
          <text x="220" y="254" text-anchor="middle" font-size="11" fill="#1a0a00">③鷹→きじで突破</text>
          <text x="220" y="271" text-anchor="middle" font-size="11" fill="#c83030">④ボス戦→きびだんご</text>
          <text x="220" y="200" text-anchor="middle" font-size="14" fill="#c8860a">作戦！</text>
        </g>
        <!-- Title -->
        <rect x="250" y="40" width="300" height="50" rx="8" fill="rgba(0,0,0,0.8)"/>
        <text x="400" y="72" text-anchor="middle" font-size="22" font-family="serif" fill="#c8860a">夜の作戦会議</text>
        <!-- Stars -->
        ${SVG.stars(15)}
      </svg>`,
    narration: '桃太郎は仲間と頭を寄せ合い、作戦を立てた。\n\n「鬼ヶ城には三つの関門がある。\n狼の門番、ゴリラの衛兵、鷹の哨戒。\n正面から行ったら秒でやられる。知恵を使おう！」\n\n三匹の目が光った。「まかせて！」'
  },

  // ── 7. WOLF GATE ──
  {
    id: 'wolf-gate',
    bg: '#100808',
    label: '第六章：狼の門番',
    renderSVG: () => `
      <svg viewBox="0 0 800 520" xmlns="http://www.w3.org/2000/svg">
        <rect width="800" height="520" fill="#100808"/>
        <!-- Castle gate -->
        <rect x="300" y="100" width="200" height="420" fill="#1a0808"/>
        <rect x="280" y="80" width="240" height="40" rx="4" fill="#2a1010"/>
        <!-- Gate door arch -->
        <path d="M340,180 L340,380 Q400,420 460,380 L460,180 Q400,160 340,180 Z" fill="#0a0404"/>
        <!-- Iron bars on gate -->
        <line x1="360" y1="180" x2="360" y2="380" stroke="#333" stroke-width="6"/>
        <line x1="380" y1="180" x2="380" y2="380" stroke="#333" stroke-width="6"/>
        <line x1="400" y1="180" x2="400" y2="380" stroke="#333" stroke-width="6"/>
        <line x1="420" y1="180" x2="420" y2="380" stroke="#333" stroke-width="6"/>
        <line x1="440" y1="180" x2="440" y2="380" stroke="#333" stroke-width="6"/>
        <line x1="340" y1="250" x2="460" y2="250" stroke="#333" stroke-width="6"/>
        <line x1="340" y1="310" x2="460" y2="310" stroke="#333" stroke-width="6"/>
        <!-- Torches -->
        <g>
          <rect x="295" y="140" width="8" height="25" fill="#5a3510"/>
          <ellipse cx="299" cy="136" rx="7" ry="10" fill="#ff8800" style="animation: flicker 0.4s infinite"/>
        </g>
        <g>
          <rect x="497" y="140" width="8" height="25" fill="#5a3510"/>
          <ellipse cx="501" cy="136" rx="7" ry="10" fill="#ff8800" style="animation: flicker 0.5s infinite; animation-delay:0.2s"/>
        </g>
        <!-- WOLF guard -->
        <g transform="translate(540,330) scale(0.9)">
          ${SVG.wolf(0, 0, 1)}
        </g>
        <!-- Gray-painted Shiba Inu pretending to be wolf -->
        <g transform="translate(200,360) scale(0.85)">
          ${SVG.shibaInu(0, 0, 1, true)}
        </g>
        <!-- Paint bucket -->
        <g transform="translate(130,390)">
          <rect x="-12" y="0" width="24" height="20" rx="3" fill="#444"/>
          <ellipse cx="0" cy="0" rx="12" ry="5" fill="#666"/>
          <path d="M-12,0 Q0,-14 12,0" fill="none" stroke="#888" stroke-width="3"/>
          <!-- Dripping gray paint -->
          <path d="M-8,20 L-10,36" stroke="#888" stroke-width="3" stroke-linecap="round"/>
        </g>
        <!-- Monkey hiding behind bush -->
        <g transform="translate(180,360) scale(0.5)" style="opacity:0.7">
          <ellipse cx="0" cy="0" rx="30" ry="20" fill="#2a4a10"/>
          <circle cx="-10" cy="-5" r="8" fill="#2a4a10"/>
          <circle cx="10" cy="-5" r="8" fill="#2a4a10"/>
          <circle cx="0" cy="10" r="8" fill="#2a4a10"/>
        </g>
        <g transform="translate(184,348) scale(0.45)" style="opacity:0.85">
          ${SVG.monkey(0, 0, 1)}
        </g>
        <!-- Speech from Shiba -->
        <rect x="60" y="220" width="170" height="50" rx="10" fill="#fff" stroke="#888" stroke-width="2"/>
        <polygon points="170,270 190,290 200,270" fill="#fff" stroke="#888" stroke-width="1"/>
        <text x="145" y="243" text-anchor="middle" font-size="12" fill="#333">（灰色に塗られた）</text>
        <text x="145" y="262" text-anchor="middle" font-size="13" fill="#1a0a00">う、ワォ〜ン…🐺</text>
        <!-- Wolf confused reaction -->
        <rect x="560" y="200" width="160" height="50" rx="10" fill="#1a0808" stroke="#c83030" stroke-width="2"/>
        <polygon points="560,225 545,230 560,240" fill="#1a0808" stroke="#c83030" stroke-width="1"/>
        <text x="640" y="223" text-anchor="middle" font-size="12" fill="#e88888">む？同族か…</text>
        <text x="640" y="242" text-anchor="middle" font-size="12" fill="#e88888">でも尻尾が…🤔</text>
        <!-- Title -->
        <rect x="220" y="40" width="360" height="44" rx="8" fill="rgba(0,0,0,0.85)"/>
        <text x="400" y="68" text-anchor="middle" font-size="20" font-family="serif" fill="#e88888">第一関門：狼の門番</text>
      </svg>`,
    narration: '鬼ヶ城の正門。番をしているのは屈強な狼だ。\n\n桃太郎の作戦その①——\n柴犬を灰色に塗り、「同族の狼」として門へ向かわせる！\n\n「う……ワォ〜ン…（ばれるな、ばれるな）」\n柴犬は緊張しながらも、狼の前に立った。\nしかし柴犬のしっぽは勝手に激しく振れてしまっていた。\n「……なんか尻尾の振り方がウキウキしすぎじゃないか？」'
  },

  // ── 8. WOLF DEFEATED ──
  {
    id: 'wolf-defeated',
    bg: '#100808',
    label: '狼撃破',
    renderSVG: () => `
      <svg viewBox="0 0 800 520" xmlns="http://www.w3.org/2000/svg">
        <rect width="800" height="520" fill="#100808"/>
        <!-- Gate same as before -->
        <rect x="300" y="100" width="200" height="420" fill="#1a0808"/>
        <rect x="280" y="80" width="240" height="40" rx="4" fill="#2a1010"/>
        <path d="M340,180 L340,380 Q400,420 460,380 L460,180 Q400,160 340,180 Z" fill="#0a0404"/>
        <!-- Gate open now -->
        <path d="M340,180 L300,380 Q350,420 340,380" fill="#1a0808" transform="rotate(-40, 340, 280)"/>
        <!-- Banana peel on ground -->
        <g transform="translate(560,400)">
          <path d="M-20,0 Q-10,-15 0,-5 Q10,-20 20,-5 Q10,5 0,0 Q-10,5 -20,0 Z" fill="#f5e040" stroke="#c8b010" stroke-width="1"/>
          <text x="0" y="-20" text-anchor="middle" font-size="24">🍌</text>
        </g>
        <!-- Wolf slipped and fallen -->
        <g transform="translate(580,380) rotate(90)">
          ${SVG.wolf(0, 0, 0.8)}
        </g>
        <!-- Stars of pain spinning -->
        <text x="620" y="320" font-size="20" class="star">★</text>
        <text x="650" y="300" font-size="16" class="star" style="animation-delay:0.3s">☆</text>
        <text x="600" y="295" font-size="18" class="star" style="animation-delay:0.6s">★</text>
        <!-- Monkey triumphant -->
        <g transform="translate(440,330) scale(0.8)">
          ${SVG.monkey(0, 0, 1)}
        </g>
        <!-- Shiba Inu running through -->
        <g transform="translate(200,360) scale(0.7) slide-in">
          ${SVG.shibaInu(0, 0, 1)}
        </g>
        <!-- Momotaro rushing in -->
        <g transform="translate(130,350) scale(0.8)">
          ${SVG.momotaro(0, 0, 1)}
        </g>
        <!-- Action text -->
        <text x="400" y="80" text-anchor="middle" font-size="40" fill="#ff8800" class="animate-sparkle" font-family="serif">ズルリ！！</text>
        <!-- Explanation -->
        <rect x="20" y="140" width="270" height="120" rx="10" fill="rgba(0,0,0,0.85)" stroke="#c8860a" stroke-width="1.5"/>
        <text x="155" y="168" text-anchor="middle" font-size="13" fill="#f5e6c8">狼が疑い始めた瞬間——</text>
        <text x="155" y="190" text-anchor="middle" font-size="13" fill="#f5e6c8">猿がバナナの皮を</text>
        <text x="155" y="210" text-anchor="middle" font-size="13" fill="#f5e6c8">そっと足元に置いた！</text>
        <text x="155" y="234" text-anchor="middle" font-size="13" fill="#ffd700">狼：ズルリ→バタン💥</text>
        <text x="400" y="470" text-anchor="middle" font-size="14" fill="#88cc88">第一関門 突破！！ 🎉</text>
      </svg>`,
    narration: '狼が柴犬を疑い始めたその瞬間——\n\n猿がバナナの皮を、狼の足元にそっと滑らせた！\n\n「ズルリ！！　ドターン！！」\n\n狼は盛大に転倒。その隙に桃太郎チームは一目散に門を通過！\n「第一関門、突破ぁ！！」\n狼「ウォォ……なんじゃこりゃァ！！」'
  },

  // ── 9. GORILLA ──
  {
    id: 'gorilla',
    bg: '#0a0a18',
    label: '第七章：ゴリラの衛兵',
    renderSVG: () => `
      <svg viewBox="0 0 800 520" xmlns="http://www.w3.org/2000/svg">
        <rect width="800" height="520" fill="#0a0a18"/>
        <!-- Castle courtyard -->
        <rect x="0" y="380" width="800" height="140" fill="#1a1420"/>
        <rect x="0" y="370" width="800" height="15" fill="#2a1a30"/>
        <!-- Walls -->
        <rect x="0" y="0" width="60" height="520" fill="#1a0a20"/>
        <rect x="740" y="0" width="60" height="520" fill="#1a0a20"/>
        <!-- Gorilla guarding -->
        <g transform="translate(500,290) scale(1.0)">
          ${SVG.gorilla(0, 0, 1)}
        </g>
        <!-- Monkey doing grooming pantomime -->
        <g transform="translate(320,330) scale(0.9)">
          ${SVG.monkey(0, 0, 1)}
        </g>
        <!-- Grooming action arrows -->
        <path d="M360,310 Q420,280 460,310" fill="none" stroke="#ffd700" stroke-width="2" stroke-dasharray="5,3" marker-end="url(#arr)"/>
        <defs>
          <marker id="arr" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="#ffd700"/>
          </marker>
        </defs>
        <!-- Monkey speech -->
        <rect x="100" y="180" width="200" height="80" rx="10" fill="#fff" stroke="#8B4513" stroke-width="2"/>
        <polygon points="250,260 270,280 270,260" fill="#fff" stroke="#8B4513" stroke-width="1"/>
        <text x="200" y="208" text-anchor="middle" font-size="12" fill="#1a0a00">ねぇねぇゴリラくん、</text>
        <text x="200" y="226" text-anchor="middle" font-size="12" fill="#1a0a00">のみとりしてあげる！</text>
        <text x="200" y="244" text-anchor="middle" font-size="12" fill="#c83030">（霊長類の弱点）</text>
        <!-- Gorilla reaction -->
        <rect x="530" y="100" width="190" height="60" rx="10" fill="#0a0a18" stroke="#666" stroke-width="2"/>
        <polygon points="530,128 516,133 530,140" fill="#0a0a18" stroke="#666" stroke-width="1"/>
        <text x="625" y="126" text-anchor="middle" font-size="13" fill="#ccc">う……気持ち</text>
        <text x="625" y="148" text-anchor="middle" font-size="13" fill="#ccc">いいかも…🦍</text>
        <!-- Momotaro + dog sneaking at edge -->
        <g transform="translate(90,360) scale(0.6)" style="opacity:0.85">
          ${SVG.momotaro(0, 0, 1)}
        </g>
        <g transform="translate(140,370) scale(0.5)" style="opacity:0.85">
          ${SVG.shibaInu(0, 0, 1)}
        </g>
        <text x="110" y="450" text-anchor="middle" font-size="11" fill="#88cc88">こっそり通過中…</text>
        <!-- Title -->
        <rect x="200" y="40" width="400" height="44" rx="8" fill="rgba(0,0,0,0.85)"/>
        <text x="400" y="68" text-anchor="middle" font-size="20" font-family="serif" fill="#aaaaff">第二関門：ゴリラの衛兵</text>
      </svg>`,
    narration: '城の中庭では、巨大なゴリラが仁王立ちで見張っていた。\n\n桃太郎の作戦その②——\n「猿よ、霊長類の絆でどうにかしてくれ！」\n\n猿はゴリラに近づき「のみとりしてあげる」と申し出た。\nゴリラはすぐに崩れた。霊長類はのみとりに弱い。\nその隙に桃太郎と柴犬が壁沿いをこっそり通過！'
  },

  // ── 10. GORILLA DEFEATED ──
  {
    id: 'gorilla-defeated',
    bg: '#0a0a18',
    label: 'ゴリラ撃破',
    renderSVG: () => `
      <svg viewBox="0 0 800 520" xmlns="http://www.w3.org/2000/svg">
        <rect width="800" height="520" fill="#0a0a18"/>
        <rect x="0" y="380" width="800" height="140" fill="#1a1420"/>
        <!-- Gorilla with flea hat -->
        <g transform="translate(500,290) scale(1.0)">
          ${SVG.gorilla(0, 0, 1)}
          <!-- Hat full of fleas -->
          <g transform="translate(0,-60)">
            <ellipse cx="0" cy="0" rx="30" ry="12" fill="#8B5014"/>
            <ellipse cx="0" cy="-8" rx="26" ry="20" fill="#a06020"/>
            <!-- Tiny fleas jumping -->
            <text x="-10" y="-24" font-size="10" class="star">🦟</text>
            <text x="5" y="-30" font-size="10" class="star" style="animation-delay:0.4s">🦟</text>
            <text x="-20" y="-20" font-size="10" class="star" style="animation-delay:0.8s">🦟</text>
          </g>
        </g>
        <!-- Gorilla rage arrows/sweat -->
        <text x="600" y="220" font-size="30" class="animate-shake">💢</text>
        <text x="650" y="260" font-size="20">😤</text>
        <!-- Monkey running away -->
        <g transform="translate(200,330) scale(0.8)">
          ${SVG.monkey(0, 0, 1)}
        </g>
        <!-- Speed lines -->
        <line x1="260" y1="330" x2="310" y2="320" stroke="#fff" stroke-width="1.5" opacity="0.5"/>
        <line x1="260" y1="345" x2="320" y2="340" stroke="#fff" stroke-width="1.5" opacity="0.5"/>
        <line x1="260" y1="360" x2="310" y2="360" stroke="#fff" stroke-width="1.5" opacity="0.5"/>
        <!-- Monkey laughing -->
        <rect x="60" y="180" width="180" height="60" rx="10" fill="#fff" stroke="#8B4513" stroke-width="2"/>
        <text x="150" y="206" text-anchor="middle" font-size="12" fill="#1a0a00">ノミだらけの帽子を</text>
        <text x="150" y="224" text-anchor="middle" font-size="12" fill="#1a0a00">被せて逃走〜！笑</text>
        <!-- Team ahead -->
        <g transform="translate(100,360) scale(0.65)" class="slide-in">
          ${SVG.momotaro(0, 0, 1)}
        </g>
        <!-- Title action -->
        <text x="400" y="80" text-anchor="middle" font-size="36" fill="#ff8800" font-family="serif" class="animate-sparkle">ウホォォォ！！</text>
        <text x="400" y="470" text-anchor="middle" font-size="14" fill="#88cc88">第二関門 突破！！ 🎉</text>
      </svg>`,
    narration: '猿がグルーミングの途中でゴリラに「これ、お土産」と\nノミだらけの帽子をサッと被せて全力ダッシュ！\n\n「ウホォォォ！！　かゆい！！　かゆいィィ！！」\n\nゴリラは帽子を取ろうと大暴れ。\n完全に注意が逸れた隙に第二関門を突破！\n桃太郎「猿、天才すぎる」　猿「えへ」'
  },

  // ── 11. HAWK ──
  {
    id: 'hawk',
    bg: '#141428',
    label: '第八章：鷹の哨戒',
    renderSVG: () => `
      <svg viewBox="0 0 800 520" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="nightSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#050318"/>
            <stop offset="100%" stop-color="#141428"/>
          </linearGradient>
        </defs>
        <rect width="800" height="520" fill="url(#nightSky)"/>
        ${SVG.stars(25)}
        <!-- Castle tower in background -->
        <rect x="580" y="200" width="100" height="320" fill="#1a0a20"/>
        <polygon points="580,200 630,150 680,200" fill="#2a1030"/>
        <!-- Hawk patrolling sky -->
        <g transform="translate(500,140) scale(1.2)" class="animate-float" style="animation-duration:2.5s">
          ${SVG.hawk(0, 0, 1)}
        </g>
        <!-- Pheasant challenging -->
        <g transform="translate(300,200) scale(0.9)" class="animate-float" style="animation-duration:2s">
          ${SVG.pheasant(0, 0, 1)}
        </g>
        <!-- Pheasant speech -->
        <rect x="100" y="100" width="220" height="80" rx="10" fill="#fff" stroke="#6B8B14" stroke-width="2"/>
        <polygon points="270,180 290,200 270,180" fill="#fff"/>
        <text x="210" y="128" text-anchor="middle" font-size="12" fill="#1a0a00">ねえ鷹くん、</text>
        <text x="210" y="146" text-anchor="middle" font-size="12" fill="#1a0a00">この島の木、</text>
        <text x="210" y="164" text-anchor="middle" font-size="12" fill="#1a0a00">何本あるか数えてみて！</text>
        <!-- Hawk puzzled -->
        <rect x="530" y="60" width="180" height="60" rx="10" fill="#141428" stroke="#888" stroke-width="2"/>
        <text x="620" y="86" text-anchor="middle" font-size="12" fill="#aaa">え…知らん</text>
        <text x="620" y="105" text-anchor="middle" font-size="12" fill="#aaa">（でも気になる）🦅</text>
        <!-- Thought from hawk — territory instinct -->
        <ellipse cx="540" cy="40" rx="35" ry="18" fill="rgba(255,255,255,0.1)" stroke="#888" stroke-width="1"/>
        <text x="540" y="45" text-anchor="middle" font-size="10" fill="#aaa">縄張り把握…</text>
        <!-- Trees to count -->
        <g transform="translate(680,380) scale(0.4)">
          <rect x="-8" y="0" width="16" height="80" fill="#3a2000"/>
          <circle cx="0" cy="0" r="40" fill="#1a4a10"/>
        </g>
        <g transform="translate(710,360) scale(0.35)">
          <rect x="-8" y="0" width="16" height="80" fill="#3a2000"/>
          <circle cx="0" cy="0" r="40" fill="#1a4a10"/>
        </g>
        <!-- Team sneaking below -->
        <g transform="translate(120,400) scale(0.6)" style="opacity:0.8">
          ${SVG.momotaro(0, 0, 1)}
        </g>
        <g transform="translate(175,408) scale(0.5)" style="opacity:0.8">
          ${SVG.shibaInu(0, 0, 1)}
        </g>
        <g transform="translate(240,404) scale(0.5)" style="opacity:0.8">
          ${SVG.monkey(0, 0, 1)}
        </g>
        <text x="190" y="490" text-anchor="middle" font-size="11" fill="#88cc88">地上をこっそり移動中…</text>
        <!-- Title -->
        <rect x="220" y="30" width="360" height="44" rx="8" fill="rgba(0,0,0,0.85)"/>
        <text x="400" y="58" text-anchor="middle" font-size="20" font-family="serif" fill="#c8c8ff">第三関門：鷹の哨戒</text>
      </svg>`,
    narration: '城の上空を鷹が旋回していた。空の哨戒は突破が難しい。\n\n桃太郎の作戦その③——\nきじが鷹に話しかける。\n「ねえ鷹くん、この島の木、全部で何本あるか数えてみて！」\n\n鷹は縄張り意識が非常に強い鳥だ。\n自分の縄張りのことを問われて、気にならないはずがなかった。'
  },

  // ── 12. HAWK DEFEATED ──
  {
    id: 'hawk-defeated',
    bg: '#141428',
    label: '鷹撃破',
    renderSVG: () => `
      <svg viewBox="0 0 800 520" xmlns="http://www.w3.org/2000/svg">
        <rect width="800" height="520" fill="#141428"/>
        ${SVG.stars(20)}
        <!-- Hawk tangled in tree branches far away -->
        <g transform="translate(680,180) scale(0.8) rotate(45)">
          ${SVG.hawk(0, 0, 1)}
        </g>
        <!-- Tree branches trapping hawk -->
        <path d="M620,100 Q650,80 680,120 Q720,60 750,140" fill="none" stroke="#3a2000" stroke-width="12" stroke-linecap="round"/>
        <path d="M660,80 Q700,100 720,80" fill="none" stroke="#2a4a10" stroke-width="20" stroke-linecap="round" opacity="0.9"/>
        <!-- Hawk stuck indicator -->
        <text x="700" y="100" font-size="16" class="star">💫</text>
        <text x="680" y="80" font-size="14" class="star" style="animation-delay:0.5s">⭐</text>
        <!-- Count number as distraction -->
        <g style="opacity:0.5">
          <text x="560" y="80" font-size="11" fill="#aaa">えーと…1本…2本…</text>
          <text x="560" y="100" font-size="11" fill="#aaa">3本…あれ迷子…</text>
        </g>
        <!-- Pheasant triumphant flying past -->
        <g transform="translate(350,200) scale(1.0)" class="animate-float">
          ${SVG.pheasant(0, 0, 1)}
        </g>
        <!-- Pheasant bubble -->
        <rect x="140" y="140" width="190" height="60" rx="10" fill="#fff" stroke="#6B8B14" stroke-width="2"/>
        <polygon points="280,200 300,220 290,200" fill="#fff"/>
        <text x="235" y="166" text-anchor="middle" font-size="12" fill="#1a0a00">木を数えに飛んでいった</text>
        <text x="235" y="184" text-anchor="middle" font-size="12" fill="#1a0a00">隙に木の罠を起動！</text>
        <!-- Team now inside castle entrance -->
        <g transform="translate(160,380) scale(0.8)">
          ${SVG.momotaro(0, 0, 1, 'angry')}
        </g>
        <g transform="translate(235,390) scale(0.6)">
          ${SVG.shibaInu(0, 0, 1)}
        </g>
        <g transform="translate(300,385) scale(0.65)">
          ${SVG.monkey(0, 0, 1)}
        </g>
        <!-- Castle entrance ahead -->
        <rect x="500" y="200" width="300" height="320" fill="#1a0808"/>
        <path d="M540,240 L540,520 Q620,480 700,520 L700,240 Q620,220 540,240 Z" fill="#0a0404"/>
        <text x="620" y="290" text-anchor="middle" font-size="14" fill="#c83030">鬼ヶ城　本丸</text>
        <!-- Big success text -->
        <text x="400" y="80" text-anchor="middle" font-size="36" fill="#c8c8ff" font-family="serif" class="animate-sparkle">木の罠！大成功！</text>
        <text x="400" y="490" text-anchor="middle" font-size="14" fill="#88cc88">全三関門 突破！！ 🎉🎉🎉</text>
      </svg>`,
    narration: '鷹は数えに飛んでいった。その隙に——\n猿と柴犬が木と木の間にこっそり仕掛けておいた蔓の罠！\n\nドサッ。数を数えながら戻ってきた鷹が罠に引っかかった。\n\n「ギャアアア！！　何本だったか忘れたぁ！！」\n\n桃太郎チーム、三つの関門を全て突破！！\nいよいよ本丸——上位互換桃太郎との決戦だ。'
  },

  // ── 13. FINAL BATTLE SETUP ──
  {
    id: 'final-battle',
    bg: '#0d0520',
    label: '最終章：決戦',
    renderSVG: () => `
      <svg viewBox="0 0 800 520" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="arena" cx="50%" cy="50%">
            <stop offset="0%" stop-color="#1a0a3a"/>
            <stop offset="100%" stop-color="#0d0520"/>
          </radialGradient>
          <radialGradient id="aura-hero" cx="50%" cy="50%">
            <stop offset="0%" stop-color="#ff8888" stop-opacity="0.3"/>
            <stop offset="100%" stop-color="transparent"/>
          </radialGradient>
          <radialGradient id="aura-evil" cx="50%" cy="50%">
            <stop offset="0%" stop-color="#8844ff" stop-opacity="0.3"/>
            <stop offset="100%" stop-color="transparent"/>
          </radialGradient>
        </defs>
        <rect width="800" height="520" fill="url(#arena)"/>
        ${SVG.stars(30)}
        <!-- Floor with pattern -->
        <rect x="0" y="380" width="800" height="140" fill="#1a0a20"/>
        <line x1="0" y1="380" x2="800" y2="380" stroke="#2a1a30" stroke-width="3"/>
        <!-- Center line -->
        <line x1="400" y1="380" x2="400" y2="520" stroke="#ffd700" stroke-width="2" stroke-dasharray="10,6" opacity="0.5"/>
        <!-- Auras -->
        <circle cx="220" cy="330" r="120" fill="url(#aura-hero)"/>
        <circle cx="580" cy="320" r="130" fill="url(#aura-evil)"/>
        <!-- Momotaro + team left -->
        <g transform="translate(220,330) scale(1.1)">
          ${SVG.momotaro(0, 0, 1, 'angry')}
        </g>
        <!-- Kibidango held up -->
        <g transform="translate(254,272) scale(0.8)">
          ${SVG.kibidango(0, 0, 1)}
        </g>
        <!-- Team behind -->
        <g transform="translate(100,370) scale(0.6)">
          ${SVG.shibaInu(0, 0, 1)}
        </g>
        <g transform="translate(155,360) scale(0.55)">
          ${SVG.monkey(0, 0, 1)}
        </g>
        <g transform="translate(95,310) scale(0.5)">
          ${SVG.pheasant(0, 0, 1)}
        </g>
        <!-- Booking Momotaro right -->
        <g transform="translate(580,320) scale(1.15)">
          ${SVG.bookingMomotaro(0, 0, 1)}
        </g>
        <!-- His team behind getting distracted -->
        <g transform="translate(680,350) scale(0.7)">
          ${SVG.gorilla(0, 0, 1)}
        </g>
        <!-- Gorilla sniffing kibidango direction -->
        <path d="M680,300 Q640,260 400,250" fill="none" stroke="#f5c840" stroke-width="2" stroke-dasharray="6,4" opacity="0.6" marker-end="url(#arr2)"/>
        <defs>
          <marker id="arr2" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="#f5c840"/>
          </marker>
        </defs>
        <text x="540" y="240" font-size="12" fill="#f5c840" opacity="0.8">あの香り……🍡</text>
        <!-- VS effect -->
        <text x="400" y="350" text-anchor="middle" font-size="50" font-family="serif" fill="#ffd700" class="animate-sparkle" style="animation-duration:1.5s">VS</text>
        <!-- Title -->
        <rect x="220" y="40" width="360" height="54" rx="8" fill="rgba(0,0,0,0.9)"/>
        <text x="400" y="66" text-anchor="middle" font-size="16" font-family="serif" fill="#ff8888">最終決戦</text>
        <text x="400" y="86" text-anchor="middle" font-size="18" font-family="serif" fill="#ffd700">桃太郎 VS 上位互換桃太郎</text>
      </svg>`,
    narration: 'ついに本丸——上位互換桃太郎と対峙した！\n\n「よく来たな、下位互換。勝ち目はないぞ」\n\n桃太郎は静かに腰の巾着に手を入れた。\nそして取り出したのは——きびだんご。\n\n「俺の秘策はこれだ！！」\n\n上位互換桃太郎「……は？　正気か？」'
  },

  // ── 14. KIBIDANGO MAGIC ──
  {
    id: 'kibidango-magic',
    bg: '#0d0520',
    label: 'きびだんごの奇跡',
    renderSVG: () => `
      <svg viewBox="0 0 800 520" xmlns="http://www.w3.org/2000/svg">
        <rect width="800" height="520" fill="#0d0520"/>
        ${SVG.stars(20)}
        <rect x="0" y="400" width="800" height="120" fill="#1a0a20"/>
        <!-- Kibidango in center with glow -->
        <defs>
          <radialGradient id="kbglow" cx="50%" cy="50%">
            <stop offset="0%" stop-color="#ffd700" stop-opacity="0.9"/>
            <stop offset="60%" stop-color="#f5c840" stop-opacity="0.4"/>
            <stop offset="100%" stop-color="transparent"/>
          </radialGradient>
        </defs>
        <circle cx="400" cy="260" r="100" fill="url(#kbglow)" class="animate-sparkle" style="animation-duration:1s"/>
        <g transform="translate(400,260) scale(1.4)" class="animate-float">
          ${SVG.kibidango(0, 0, 1)}
        </g>
        <!-- Wolf approaching kibidango (defecting) -->
        <g transform="translate(550,340) scale(0.7)">
          ${SVG.wolf(0, 0, 1)}
        </g>
        <!-- Hearts from wolf -->
        <text x="610" y="280" font-size="18" class="animate-float" style="animation-delay:0.2s">❤️</text>
        <text x="640" y="260" font-size="14" class="animate-float" style="animation-delay:0.6s">💛</text>
        <!-- Gorilla approaching -->
        <g transform="translate(660,340) scale(0.55)">
          ${SVG.gorilla(0, 0, 1)}
        </g>
        <text x="700" y="280" font-size="16" class="animate-float" style="animation-delay:0.4s">❤️</text>
        <!-- Hawk swooping down -->
        <g transform="translate(480,180) scale(0.7) rotate(30)">
          ${SVG.hawk(0, 0, 1)}
        </g>
        <text x="520" y="150" font-size="14" class="animate-float" style="animation-delay:0s">💛</text>
        <!-- Speech bubbles from defectors -->
        <rect x="500" y="380" width="140" height="36" rx="8" fill="rgba(255,255,255,0.9)"/>
        <text x="570" y="403" text-anchor="middle" font-size="12" fill="#1a0a00">きびだんご……</text>
        <!-- Booking Momotaro shocked and alone -->
        <g transform="translate(160,340) scale(0.9)">
          ${SVG.bookingMomotaro(0, 0, 1)}
        </g>
        <!-- Shock lines -->
        <line x1="130" y1="280" x2="100" y2="260" stroke="#fff" stroke-width="2" opacity="0.7"/>
        <line x1="160" y1="270" x2="140" y2="240" stroke="#fff" stroke-width="2" opacity="0.7"/>
        <line x1="190" y1="275" x2="200" y2="248" stroke="#fff" stroke-width="2" opacity="0.7"/>
        <rect x="30" y="200" width="160" height="60" rx="10" fill="#1a0a3a" stroke="#ffd700" stroke-width="2"/>
        <text x="110" y="224" text-anchor="middle" font-size="12" fill="#ffd700">え……まさか</text>
        <text x="110" y="244" text-anchor="middle" font-size="13" fill="#ff4444">裏切り者ぁ！？</text>
        <!-- Momotaro victorious -->
        <g transform="translate(300,360) scale(0.8)">
          ${SVG.momotaro(0, 0, 1)}
        </g>
        <!-- Title -->
        <text x="400" y="60" text-anchor="middle" font-size="28" font-family="serif" fill="#ffd700" class="animate-sparkle">きびだんごの誘惑！</text>
      </svg>`,
    narration: 'きびだんごの甘い香りが本丸に漂った瞬間——\n\n狼「あの……お腹空いてて……」\nゴリラ「ウホ。きびだんご……」\n鷹「（スーッと降下）」\n\n上位互換桃太郎の三匹が、一斉にきびだんごに引き寄せられた！！\n\n上位互換桃太郎「お、おいお前たち！！なにやってんだ！！」'
  },

  // ── 15. TRUTH REVEALED ──
  {
    id: 'truth',
    bg: '#0d0520',
    label: '真実',
    renderSVG: () => `
      <svg viewBox="0 0 800 520" xmlns="http://www.w3.org/2000/svg">
        <rect width="800" height="520" fill="#0d0520"/>
        ${SVG.stars(15)}
        <rect x="0" y="420" width="800" height="100" fill="#1a0a20"/>
        <!-- Booking Momotaro sitting alone, crying -->
        <g transform="translate(400,300) scale(1.2)">
          ${SVG.bookingMomotaro(0, 0, 1)}
          <!-- Tears -->
          <circle cx="-8" cy="10" r="4" fill="#88ccff" opacity="0.8" class="animate-float" style="animation-duration:1.5s"/>
          <circle cx="8" cy="12" r="3" fill="#88ccff" opacity="0.8" class="animate-float" style="animation-duration:2s;animation-delay:0.5s"/>
        </g>
        <!-- Spotlight on him -->
        <path d="M400,0 L340,420 L460,420 Z" fill="#fff" opacity="0.03"/>
        <!-- Regular Momotaro listening compassionately -->
        <g transform="translate(200,360) scale(0.8)">
          ${SVG.momotaro(0, 0, 1, 'sad')}
        </g>
        <!-- Speech from Booking Momotaro — confession -->
        <rect x="180" y="100" width="440" height="140" rx="12" fill="rgba(20,10,40,0.95)" stroke="#8844ff" stroke-width="2"/>
        <polygon points="400,240 392,260 408,240" fill="rgba(20,10,40,0.95)" stroke="#8844ff" stroke-width="1"/>
        <text x="400" y="130" text-anchor="middle" font-size="13" fill="#c8aaff">俺……強くなれば</text>
        <text x="400" y="152" text-anchor="middle" font-size="13" fill="#c8aaff">友達ができると思って……</text>
        <text x="400" y="174" text-anchor="middle" font-size="13" fill="#c8aaff">お金で雇った仲間だったけど</text>
        <text x="400" y="196" text-anchor="middle" font-size="13" fill="#c8aaff">それでも一緒にいてほしかった……</text>
        <text x="400" y="218" text-anchor="middle" font-size="13" fill="#ff8888">鬼を支配したのも……寂しかったから……</text>
        <!-- Title -->
        <rect x="200" y="40" width="400" height="44" rx="8" fill="rgba(0,0,0,0.85)"/>
        <text x="400" y="68" text-anchor="middle" font-size="20" font-family="serif" fill="#c8aaff">上位互換桃太郎の真実</text>
      </svg>`,
    narration: '孤立した上位互換桃太郎が、突然泣き崩れた。\n\n「俺……本当はずっと一人だったんだ。\n強くなれば仲間ができると思って……\nでもみんな、お金や力で従っていただけで……\n本当の友達じゃなかった」\n\n桃太郎は剣を下ろした。\n「……そうか。それは、寂しかったな」'
  },

  // ── 16. PEACE ENDING ──
  {
    id: 'peace',
    bg: '#0d2010',
    label: 'エピローグ：真の平和',
    renderSVG: () => `
      <svg viewBox="0 0 800 520" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="dawn" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#ff9944" stop-opacity="0.8"/>
            <stop offset="40%" stop-color="#ffcc88" stop-opacity="0.6"/>
            <stop offset="100%" stop-color="#88ddff"/>
          </linearGradient>
          <radialGradient id="sun" cx="50%" cy="50%">
            <stop offset="0%" stop-color="#fff4a0"/>
            <stop offset="100%" stop-color="#ffa020"/>
          </radialGradient>
        </defs>
        <rect width="800" height="520" fill="url(#dawn)"/>
        <!-- Sun rising -->
        <circle cx="400" cy="420" r="120" fill="url(#sun)" opacity="0.9"/>
        <!-- Rays -->
        <g transform="translate(400,420)" opacity="0.4">
          ${[0,30,60,90,120,150,180,210,240,270,300,330].map(a =>
            `<line x1="0" y1="-130" x2="0" y2="-180" stroke="#ffd700" stroke-width="3" stroke-linecap="round" transform="rotate(${a})"/>`
          ).join('')}
        </g>
        <!-- Ground -->
        <rect x="0" y="420" width="800" height="100" fill="#3a7020"/>
        <!-- Everyone together: both Momotaros, team, Oni, defected animals -->
        <!-- Booking Momotaro reformed -->
        <g transform="translate(400,340) scale(0.9)">
          ${SVG.bookingMomotaro(0, 0, 1)}
        </g>
        <!-- Regular Momotaro -->
        <g transform="translate(300,350) scale(0.9)">
          ${SVG.momotaro(0, 0, 1)}
        </g>
        <!-- Shiba -->
        <g transform="translate(180,390) scale(0.65)">
          ${SVG.shibaInu(0, 0, 1)}
        </g>
        <!-- Monkey -->
        <g transform="translate(240,375) scale(0.6)">
          ${SVG.monkey(0, 0, 1)}
        </g>
        <!-- Pheasant flying above -->
        <g transform="translate(350,270) scale(0.7)" class="animate-float">
          ${SVG.pheasant(0, 0, 1)}
        </g>
        <!-- Wolf (friendly now) -->
        <g transform="translate(500,380) scale(0.65)">
          ${SVG.wolf(0, 0, 1)}
        </g>
        <!-- Gorilla (small, friendly) -->
        <g transform="translate(600,360) scale(0.55)">
          ${SVG.gorilla(0, 0, 1)}
        </g>
        <!-- Hawk (friendly) -->
        <g transform="translate(680,330) scale(0.6)" class="animate-float" style="animation-duration:3s">
          ${SVG.hawk(0, 0, 1)}
        </g>
        <!-- Oni (freed, happy) -->
        <g transform="translate(110,370) scale(0.65)">
          ${SVG.oni(0, 0, 1, '#e83030')}
        </g>
        <!-- Kibidango party -->
        <g transform="translate(350,320) scale(0.7)">
          ${SVG.kibidango(0, 0, 1)}
        </g>
        <g transform="translate(430,315) scale(0.7)">
          ${SVG.kibidango(0, 0, 1)}
        </g>
        <!-- Celebration hearts/stars -->
        <text x="200" y="270" font-size="24" class="animate-float">🎊</text>
        <text x="600" y="250" font-size="24" class="animate-float" style="animation-delay:0.5s">🎊</text>
        <text x="150" y="300" font-size="20" class="animate-sparkle">✨</text>
        <text x="660" y="300" font-size="20" class="animate-sparkle" style="animation-delay:0.8s">✨</text>
        <!-- Title banner -->
        <rect x="150" y="50" width="500" height="70" rx="10" fill="rgba(255,255,200,0.95)" stroke="#c8860a" stroke-width="3"/>
        <text x="400" y="85" text-anchor="middle" font-size="26" font-family="serif" fill="#8B4500">真の平和、訪れる</text>
        <text x="400" y="108" text-anchor="middle" font-size="14" fill="#8B6014">きびだんごは、最強の外交ツールだった</text>
      </svg>`,
    narration: '桃太郎はきびだんごを全員に配った。\n狼も、ゴリラも、鷹も、鬼たちも、上位互換桃太郎も。\n\nきびだんごを口にした全員の顔が、ほころんだ。\n\n「うまい……」\n\n鬼ヶ島に、本物の平和が訪れた。\n上位互換桃太郎は「下位互換のくせに」と言いかけて、やめた。\n\nきびだんごの前では、上位も下位もない。\n\n——めでたし、めでたし。'
  },

  // ── 17. CREDITS ──
  {
    id: 'credits',
    bg: '#050318',
    label: 'おわり',
    renderSVG: () => `
      <svg viewBox="0 0 800 520" xmlns="http://www.w3.org/2000/svg">
        <rect width="800" height="520" fill="#050318"/>
        ${SVG.stars(50)}
        <!-- Moon -->
        <circle cx="400" cy="160" r="70" fill="#fff9e0"/>
        <circle cx="420" cy="148" r="62" fill="#050318"/>
        <!-- Title -->
        <text x="400" y="300" text-anchor="middle" font-size="52" font-family="'Hiragino Mincho ProN','Yu Mincho',serif" fill="#ffd700">おわり</text>
        <text x="400" y="340" text-anchor="middle" font-size="18" fill="#c8a060">ブッキング桃太郎</text>
        <text x="400" y="380" text-anchor="middle" font-size="14" fill="#666">きびだんごは、最強の外交ツール</text>
        <!-- Restart prompt -->
        <rect x="280" y="420" width="240" height="50" rx="25" fill="rgba(200,134,10,0.2)" stroke="#c8860a" stroke-width="2"/>
        <text x="400" y="451" text-anchor="middle" font-size="14" fill="#c8860a">▶ もう一度読む</text>
        <!-- Small characters at bottom -->
        <g transform="translate(120,480) scale(0.35)">
          ${SVG.momotaro(0, 0, 1)}
        </g>
        <g transform="translate(200,488) scale(0.28)">
          ${SVG.shibaInu(0, 0, 1)}
        </g>
        <g transform="translate(250,485) scale(0.27)">
          ${SVG.monkey(0, 0, 1)}
        </g>
        <g transform="translate(580,480) scale(0.35)">
          ${SVG.bookingMomotaro(0, 0, 1)}
        </g>
        <g transform="translate(650,485) scale(0.3)">
          ${SVG.wolf(0, 0, 1)}
        </g>
      </svg>`,
    narration: 'ありがとうございました。\n\n「ブッキング桃太郎」\n\n〜きびだんごは、最強の外交ツールだった〜\n\nご覧いただきありがとうございます。'
  }
];
