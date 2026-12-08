document.documentElement.classList.add('js');

// ---------- Configuración ----------
// Cambia este número por el WhatsApp de la tienda:
// código de país + número, sin "+", espacios ni guiones (Perú = 51).
const WHATSAPP_NUMBER = '51999999999';

// ---------- Utilidades ----------
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const waLink = (text) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

const hexToRgb = (h) => {
  const n = parseInt(h.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const mix = (a, b, t) => {
  const A = hexToRgb(a);
  const B = hexToRgb(b);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join('');
};
const lighten = (c, t) => mix(c, '#ffffff', t);
const darken = (c, t) => mix(c, '#000000', t);

// ---------- Datos ----------
const categories = {
  skincare: 'Cuidado de la piel',
  makeup: 'Maquillaje',
  fragrance: 'Fragancias',
};

const products = [
  {
    id: 'serum-vitc', name: 'Sérum Vitamina C 15%', cat: 'skincare', kind: 'Sérum · 30 ml',
    art: 'dropper', color: '#f0b45c', tint: '#fbe6cd', badge: 'Más pedido',
    desc: 'Ilumina, unifica el tono y suaviza manchas en 4 semanas.',
  },
  {
    id: 'labial-mate', name: 'Labial Mate Terciopelo', cat: 'makeup', kind: 'Labios · 3.5 g',
    art: 'lipstick', tint: '#f8dcd9',
    desc: 'Color intenso, acabado aterciopelado y confort todo el día.',
    shades: [
      { name: 'Rosa nude', color: '#c98a85' },
      { name: 'Rojo cereza', color: '#b3223a' },
      { name: 'Terracota', color: '#b8613f' },
      { name: 'Ciruela', color: '#6e2a47' },
    ],
  },
  {
    id: 'crema-hialuronica', name: 'Crema Ácido Hialurónico', cat: 'skincare', kind: 'Hidratante · 50 ml',
    art: 'jar', color: '#fff3ea', tint: '#f7e1dc',
    desc: 'Hidratación profunda de 48 horas con textura ligera.',
  },
  {
    id: 'perfume-jazmin', name: 'Eau de Parfum Jazmín', cat: 'fragrance', kind: 'Fragancia · 50 ml',
    art: 'perfume', color: '#f3dcae', tint: '#f5e9d3', badge: 'Más pedido',
    desc: 'Jazmín blanco, bergamota y un fondo cálido de ámbar.',
  },
  {
    id: 'limpiador-gel', name: 'Limpiador en Gel Suave', cat: 'skincare', kind: 'Limpieza · 150 ml',
    art: 'tube', color: '#cfe6df', tint: '#dcefe8',
    desc: 'Retira impurezas y maquillaje sin resecar la piel.',
  },
  {
    id: 'paleta-atardecer', name: 'Paleta de Sombras Atardecer', cat: 'makeup', kind: 'Ojos · 6 tonos',
    art: 'palette', pans: ['#ecc9a3', '#d6a07e', '#b9695a', '#8c4a4a', '#5b3340', '#f4e1cf'],
    tint: '#ecdde2', badge: 'Más pedido',
    desc: 'Seis tonos cálidos mates y satinados, de día a noche.',
  },
  {
    id: 'protector-solar', name: 'Protector Solar FPS 50', cat: 'skincare', kind: 'Protección · 50 ml',
    art: 'tube', color: '#f7d58b', tint: '#fdf0cf', badge: 'Nuevo',
    desc: 'Fluido ligero, sin residuo blanco. Apto para uso diario.',
  },
  {
    id: 'rubor-crema', name: 'Rubor en Crema', cat: 'makeup', kind: 'Rostro · 8 g',
    art: 'compact', tint: '#fbe3dc',
    desc: 'Efecto buena cara natural, fácil de difuminar con los dedos.',
    shades: [
      { name: 'Durazno', color: '#f2a28a' },
      { name: 'Rosa', color: '#e58a9b' },
      { name: 'Coral', color: '#ee7b66' },
    ],
  },
  {
    id: 'serum-niacinamida', name: 'Sérum Niacinamida 10%', cat: 'skincare', kind: 'Sérum · 30 ml',
    art: 'dropper', color: '#c5dcf0', tint: '#e0ebf6',
    desc: 'Minimiza poros, controla el brillo y mejora la textura.',
  },
  {
    id: 'mascara-volumen', name: 'Máscara de Pestañas Volumen', cat: 'makeup', kind: 'Ojos · 10 ml',
    art: 'mascara', color: '#2e1a22', tint: '#ece3e8',
    desc: 'Volumen y curvatura sin grumos, resistente al agua.',
  },
  {
    id: 'gel-crema', name: 'Gel-Crema Oil Free', cat: 'skincare', kind: 'Hidratante · 50 ml',
    art: 'jar', color: '#d9ecf5', tint: '#e1eef3',
    desc: 'Hidrata sin brillo ni sensación grasa. Ideal para piel mixta.',
  },
  {
    id: 'bruma-vainilla', name: 'Bruma Corporal Vainilla', cat: 'fragrance', kind: 'Bruma · 120 ml',
    art: 'spray', color: '#f0d3b8', tint: '#f6e4d6',
    desc: 'Vainilla suave y cremosa para refrescarte en cualquier momento.',
  },
];

const routines = {
  seca: {
    label: 'Piel seca',
    tip: 'Prioriza la hidratación: limpia con suavidad, ilumina con vitamina C y sella con ácido hialurónico.',
    steps: [['Limpia', 'limpiador-gel'], ['Trata', 'serum-vitc'], ['Hidrata', 'crema-hialuronica']],
  },
  mixta: {
    label: 'Piel mixta',
    tip: 'Equilibra la zona T sin resecar las mejillas, y no olvides el protector solar cada mañana.',
    steps: [['Limpia', 'limpiador-gel'], ['Trata', 'serum-niacinamida'], ['Protege', 'protector-solar']],
  },
  grasa: {
    label: 'Piel grasa',
    tip: 'Controla el brillo con niacinamida y elige texturas en gel que hidratan sin pesar.',
    steps: [['Limpia', 'limpiador-gel'], ['Trata', 'serum-niacinamida'], ['Hidrata', 'gel-crema']],
  },
  sensible: {
    label: 'Piel sensible',
    tip: 'Menos es más: una limpieza delicada, hidratación calmante y protección diaria.',
    steps: [['Limpia', 'limpiador-gel'], ['Hidrata', 'crema-hialuronica'], ['Protege', 'protector-solar']],
  },
};

const productById = (id) => products.find((p) => p.id === id);

// ---------- Ilustraciones de producto (SVG) ----------
let gradientCount = 0;
const nextId = () => 'g' + ++gradientCount;

const FONT = 'Cormorant Garamond, Georgia, serif';
const GOLD = '<stop offset="0" stop-color="#ead6ab"/><stop offset=".5" stop-color="#c9a06a"/><stop offset="1" stop-color="#a47a45"/>';
const DARK = '#3a2430';

const defs = (id, c) => `
  <defs>
    <linearGradient id="${id}l" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="${lighten(c, 0.4)}"/>
      <stop offset=".45" stop-color="${c}"/>
      <stop offset="1" stop-color="${darken(c, 0.2)}"/>
    </linearGradient>
    <linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="0">${GOLD}</linearGradient>
    <radialGradient id="${id}r" cx=".38" cy=".32" r=".85">
      <stop offset="0" stop-color="${lighten(c, 0.3)}"/>
      <stop offset="1" stop-color="${darken(c, 0.12)}"/>
    </radialGradient>
  </defs>`;

const shadow = (rx, cy = 218) => `<ellipse cx="100" cy="${cy}" rx="${rx}" ry="7" fill="#2e1a22" opacity=".14"/>`;
const brand = (x, y, size = 13, fill = '#2e1a22') =>
  `<text x="${x}" y="${y}" text-anchor="middle" font-family="${FONT}" font-size="${size}" font-weight="700" fill="${fill}" letter-spacing="2.5">ALBA</text>`;

const arts = {
  dropper: (c, id) => `${defs(id, c)}${shadow(46)}
    <rect x="62" y="98" width="76" height="116" rx="18" fill="url(#${id}l)"/>
    <rect x="62" y="98" width="76" height="116" rx="18" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1.5"/>
    <rect x="70" y="110" width="7" height="90" rx="3.5" fill="#fff" opacity=".45"/>
    <rect x="84" y="82" width="32" height="20" rx="3" fill="url(#${id}g)"/>
    <rect x="88" y="32" width="24" height="56" rx="12" fill="${DARK}"/>
    <rect x="93" y="40" width="4" height="36" rx="2" fill="#fff" opacity=".2"/>
    <rect x="76" y="136" width="48" height="48" rx="4" fill="#fffdfb" opacity=".95"/>
    ${brand(100, 156)}
    <rect x="88" y="164" width="24" height="2" rx="1" fill="#c9a06a"/>
    <rect x="91" y="172" width="18" height="2" rx="1" fill="#2e1a22" opacity=".25"/>`,

  jar: (c, id) => `${defs(id, c)}${shadow(58)}
    <rect x="46" y="136" width="108" height="78" rx="17" fill="url(#${id}l)"/>
    <rect x="46" y="136" width="108" height="78" rx="17" fill="none" stroke="#2e1a22" stroke-opacity=".07"/>
    <rect x="42" y="98" width="116" height="44" rx="11" fill="url(#${id}g)"/>
    <rect x="42" y="98" width="116" height="10" rx="5" fill="#fff" opacity=".35"/>
    <rect x="57" y="150" width="8" height="54" rx="4" fill="#fff" opacity=".55"/>
    ${brand(104, 178, 15)}
    <rect x="88" y="188" width="32" height="2" rx="1" fill="#c9a06a"/>`,

  tube: (c, id) => `${defs(id, c)}${shadow(40)}
    <rect x="74" y="192" width="52" height="24" rx="5" fill="${DARK}"/>
    <rect x="74" y="192" width="52" height="5" rx="2" fill="#fff" opacity=".14"/>
    <path d="M62 72 H138 L128 195 H72 Z" fill="url(#${id}l)"/>
    <rect x="60" y="54" width="80" height="20" rx="3" fill="${darken(c, 0.14)}"/>
    <path d="M66 60 H134 M66 65 H134 M66 70 H134" stroke="#000" stroke-opacity=".1" stroke-width="1.2"/>
    <path d="M75 82 L71 186" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".42"/>
    ${brand(101, 124, 15, '#2e1a22')}
    <rect x="86" y="134" width="30" height="2" rx="1" fill="#2e1a22" opacity=".35"/>
    <rect x="90" y="142" width="22" height="2" rx="1" fill="#2e1a22" opacity=".2"/>`,

  lipstick: (c, id) => `${defs(id, c)}${shadow(34)}
    <path d="M80 136 V94 Q80 87 87 84 L116 67 Q122 64 122 71 V136 Z" fill="url(#${id}l)"/>
    <path d="M87 94 V130" stroke="#fff" stroke-opacity=".38" stroke-width="4" stroke-linecap="round"/>
    <rect x="76" y="132" width="48" height="26" rx="3" fill="${DARK}"/>
    <rect x="72" y="156" width="56" height="58" rx="6" fill="url(#${id}g)"/>
    <rect x="72" y="156" width="56" height="5" rx="2" fill="#fff" opacity=".35"/>
    <rect x="79" y="170" width="6" height="36" rx="3" fill="#fff" opacity=".38"/>
    ${brand(103, 190, 11, '#5b3e22')}`,

  compact: (c, id) => `${defs(id, c)}${shadow(66, 208)}
    <circle cx="100" cy="132" r="68" fill="url(#${id}g)"/>
    <circle cx="100" cy="132" r="56" fill="${DARK}"/>
    <circle cx="100" cy="132" r="50" fill="url(#${id}r)"/>
    <ellipse cx="80" cy="110" rx="20" ry="9" fill="#fff" opacity=".3" transform="rotate(-32 80 110)"/>
    <text x="100" y="140" text-anchor="middle" font-family="${FONT}" font-size="17" font-weight="700" fill="${darken(c, 0.22)}" opacity=".55" letter-spacing="3">ALBA</text>`,

  palette: (pans, id) => `
    <defs>
      <linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="0">${GOLD}</linearGradient>
      <linearGradient id="${id}m" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#fbf4f1"/><stop offset=".55" stop-color="#e4d7dc"/><stop offset="1" stop-color="#f6eef0"/>
      </linearGradient>
    </defs>
    ${shadow(76, 216)}
    <rect x="26" y="38" width="148" height="70" rx="12" fill="${DARK}"/>
    <rect x="34" y="46" width="132" height="54" rx="7" fill="url(#${id}m)"/>
    <path d="M46 98 L78 48 H92 L60 98 Z" fill="#fff" opacity=".5"/>
    <rect x="26" y="106" width="148" height="7" rx="3" fill="url(#${id}g)"/>
    <rect x="26" y="112" width="148" height="102" rx="12" fill="${DARK}"/>
    ${pans.map((p, i) => {
      const x = 38 + (i % 3) * 42;
      const y = 122 + Math.floor(i / 3) * 44;
      return `<rect x="${x}" y="${y}" width="38" height="38" rx="8" fill="${p}"/>
        <rect x="${x + 4}" y="${y + 4}" width="14" height="6" rx="3" fill="#fff" opacity=".28"/>`;
    }).join('')}`,

  mascara: (c, id) => `${defs(id, c)}${shadow(30)}
    <rect x="82" y="96" width="36" height="118" rx="9" fill="url(#${id}l)"/>
    <rect x="82" y="96" width="36" height="12" fill="url(#${id}g)"/>
    <rect x="88" y="34" width="24" height="68" rx="9" fill="url(#${id}g)"/>
    <rect x="93" y="42" width="4" height="44" rx="2" fill="#fff" opacity=".4"/>
    <rect x="89" y="112" width="4" height="92" rx="2" fill="#fff" opacity=".22"/>
    <text transform="rotate(-90 100 158)" x="100" y="162" text-anchor="middle" font-family="${FONT}" font-size="12" font-weight="700" fill="#e9d3a8" letter-spacing="3">VOLUMEN</text>`,

  perfume: (c, id) => `${defs(id, c)}${shadow(52)}
    <rect x="54" y="104" width="92" height="110" rx="16" fill="url(#${id}l)"/>
    <rect x="54" y="104" width="92" height="110" rx="16" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="2"/>
    <rect x="63" y="114" width="8" height="90" rx="4" fill="#fff" opacity=".5"/>
    <rect x="90" y="90" width="20" height="18" fill="url(#${id}g)"/>
    <rect x="80" y="44" width="40" height="50" rx="8" fill="url(#${id}g)"/>
    <rect x="80" y="44" width="40" height="8" rx="4" fill="#fff" opacity=".35"/>
    <rect x="72" y="140" width="56" height="52" rx="3" fill="#fffdfb" opacity=".95"/>
    <text x="100" y="160" text-anchor="middle" font-family="${FONT}" font-size="11" font-weight="700" fill="#2e1a22" letter-spacing="1.5">JAZMÍN</text>
    <rect x="88" y="167" width="24" height="1.5" fill="#c9a06a"/>
    <text x="100" y="178" text-anchor="middle" font-family="${FONT}" font-size="6" font-weight="600" fill="#7a6269" letter-spacing="1.6">EAU DE PARFUM</text>`,

  spray: (c, id) => `${defs(id, c)}${shadow(38)}
    <rect x="70" y="96" width="60" height="118" rx="14" fill="url(#${id}l)"/>
    <rect x="70" y="96" width="60" height="118" rx="14" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="1.5"/>
    <rect x="77" y="106" width="6" height="96" rx="3" fill="#fff" opacity=".5"/>
    <rect x="90" y="82" width="20" height="18" fill="url(#${id}g)"/>
    <rect x="94" y="54" width="12" height="32" rx="3" fill="${DARK}"/>
    <rect x="82" y="44" width="34" height="14" rx="5" fill="${DARK}"/>
    <rect x="76" y="48" width="9" height="5" rx="2" fill="${DARK}"/>
    <rect x="77" y="134" width="46" height="50" rx="3" fill="#fffdfb" opacity=".95"/>
    <text x="100" y="156" text-anchor="middle" font-family="${FONT}" font-size="9.5" font-weight="700" fill="#2e1a22" letter-spacing="1">VAINILLA</text>
    <rect x="90" y="163" width="20" height="1.5" fill="#c9a06a"/>
    <text x="100" y="174" text-anchor="middle" font-family="${FONT}" font-size="6" font-weight="600" fill="#7a6269" letter-spacing="1.6">BRUMA</text>`,
};

function artSVG(type, arg) {
  return `<svg viewBox="0 0 200 240" aria-hidden="true" focusable="false">${arts[type](arg, nextId())}</svg>`;
}

function productArt(p, shade = 0) {
  if (p.art === 'palette') return artSVG('palette', p.pans);
  const color = p.shades ? p.shades[shade].color : p.color;
  return artSVG(p.art, color);
}

// ---------- Enlaces de WhatsApp ----------
const WA_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="#i-wa"/></svg>';

function productMessage(p, shade = null) {
  const tone = p.shades && shade !== null ? ` en tono ${p.shades[shade].name}` : '';
  return `Hola, me interesa *${p.name}*${tone}. ¿Me pueden dar más información?`;
}

// Botones fijos (cabecera, hero, contacto, footer, flotante)
$$('[data-wa]').forEach((a) => {
  a.href = waLink(a.dataset.msg || 'Hola, quiero información sobre sus productos.');
});

// ---------- Productos ----------
const view = { cat: 'all', q: '' };
const shadeSel = {};
const grid = $('#productGrid');

function swatchesFor(p) {
  if (!p.shades) return '';
  const sel = shadeSel[p.id] ?? 0;
  return `<div class="swatches" role="group" aria-label="Tono">
    ${p.shades.map((s, i) => `<button type="button" class="swatch" style="--c:${s.color}" data-shade="${i}" aria-label="${s.name}" aria-pressed="${i === sel}"></button>`).join('')}
    <span class="shade-name">${p.shades[sel].name}</span>
  </div>`;
}

function cardHTML(p, i) {
  const sel = shadeSel[p.id] ?? 0;
  return `<article class="product-card" data-id="${p.id}" style="animation-delay:${Math.min(i, 8) * 40}ms">
    <div class="product-visual" style="--tint:${p.tint}">
      ${p.badge ? `<span class="badge">${p.badge}</span>` : ''}
      <div class="product-art">${productArt(p, sel)}</div>
    </div>
    <div class="product-info">
      <p class="product-kind">${p.kind}</p>
      <h3 class="product-name">${p.name}</h3>
      <p class="product-desc">${p.desc}</p>
      ${swatchesFor(p)}
      <a class="btn-wa" href="${waLink(productMessage(p, p.shades ? sel : null))}" target="_blank" rel="noopener" aria-label="Consultar ${p.name} por WhatsApp">
        ${WA_ICON}<span>Consultar por WhatsApp</span>
      </a>
    </div>
  </article>`;
}

function renderProducts() {
  const q = norm(view.q.trim());
  const list = products.filter((p) =>
    (view.cat === 'all' || p.cat === view.cat) &&
    (!q || norm(`${p.name} ${p.kind} ${categories[p.cat]} ${p.desc}`).includes(q)));

  grid.innerHTML = list.map(cardHTML).join('');
  $('#shopEmpty').hidden = list.length > 0;
  $('#resultCount').textContent = `${list.length} producto${list.length === 1 ? '' : 's'}`;
}

function setCategory(cat) {
  view.cat = cat;
  $$('#filterChips .chip').forEach((chip) => {
    const on = chip.dataset.cat === cat;
    chip.classList.toggle('active', on);
    chip.setAttribute('aria-pressed', on);
  });
  renderProducts();
}

$('#filterChips').addEventListener('click', (e) => {
  const chip = e.target.closest('.chip');
  if (chip) setCategory(chip.dataset.cat);
});

$('#searchInput').addEventListener('input', (e) => {
  view.q = e.target.value;
  renderProducts();
});

$('#clearFilters').addEventListener('click', () => {
  view.q = '';
  $('#searchInput').value = '';
  setCategory('all');
});

// Elegir un tono cambia el color del producto y el mensaje de WhatsApp
grid.addEventListener('click', (e) => {
  const swatch = e.target.closest('.swatch');
  if (!swatch) return;
  const card = swatch.closest('.product-card');
  const p = productById(card.dataset.id);
  const idx = Number(swatch.dataset.shade);

  shadeSel[p.id] = idx;
  $('.product-art', card).innerHTML = productArt(p, idx);
  $$('.swatch', card).forEach((s, i) => s.setAttribute('aria-pressed', i === idx));
  $('.shade-name', card).textContent = p.shades[idx].name;
  $('.btn-wa', card).href = waLink(productMessage(p, idx));
});

// ---------- Categorías ----------
$$('.cat-card').forEach((card) => {
  const n = products.filter((p) => p.cat === card.dataset.cat).length;
  $('.cat-count', card).textContent = `${n} productos`;
  card.addEventListener('click', () => {
    setCategory(card.dataset.cat);
    $('#productos').scrollIntoView({ behavior: 'smooth' });
  });
});

// ---------- Rutina ----------
const routineTabs = $('#routineTabs');
const routinePanel = $('#routinePanel');
let skin = 'mixta';

routineTabs.innerHTML = Object.entries(routines)
  .map(([key, r]) => `<button type="button" class="chip" data-skin="${key}" aria-pressed="false">${r.label}</button>`)
  .join('');

function routineMessage(r) {
  const lista = r.steps.map(([, id], i) => `${i + 1}. ${productById(id).name}`).join('\n');
  return `Hola, quiero la rutina para ${r.label.toLowerCase()}:\n${lista}\n¿Me pueden asesorar?`;
}

function renderRoutine() {
  const r = routines[skin];

  $$('.chip', routineTabs).forEach((c) => {
    const on = c.dataset.skin === skin;
    c.classList.toggle('active', on);
    c.setAttribute('aria-pressed', on);
  });

  routinePanel.innerHTML = `
    <p class="routine-tip">${r.tip}</p>
    <ol class="routine-steps">
      ${r.steps.map(([step, id], i) => {
        const p = productById(id);
        return `<li class="routine-step" style="--tint:${p.tint}">
          <div class="routine-art">${productArt(p)}</div>
          <div>
            <span class="routine-n">Paso ${i + 1} · ${step}</span>
            <h3>${p.name}</h3>
            <span class="routine-kind">${p.kind}</span>
          </div>
        </li>`;
      }).join('')}
    </ol>
    <div class="routine-cta">
      <p>¿Te gusta esta rutina? Pídela completa por WhatsApp.</p>
      <a class="btn btn-primary" href="${waLink(routineMessage(r))}" target="_blank" rel="noopener">
        ${WA_ICON}Pedir esta rutina
      </a>
    </div>`;
}

routineTabs.addEventListener('click', (e) => {
  const chip = e.target.closest('.chip');
  if (!chip) return;
  skin = chip.dataset.skin;
  renderRoutine();
});

// ---------- Navegación ----------
const navToggle = $('#navToggle');
const navLinks = $('#navLinks');

function setNav(open) {
  navLinks.classList.toggle('open', open);
  navToggle.setAttribute('aria-expanded', open);
  navToggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
}

navToggle.addEventListener('click', () => setNav(!navLinks.classList.contains('open')));
navLinks.addEventListener('click', (e) => {
  if (e.target.closest('a')) setNav(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') setNav(false);
});

// ---------- Ilustraciones decorativas (hero y categorías) ----------
$$('[data-art]').forEach((el) => {
  el.innerHTML = artSVG(el.dataset.art, el.dataset.color);
});

// ---------- Animación al hacer scroll ----------
const revealEls = $$('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('in');
      io.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  revealEls.forEach((el, i) => {
    el.style.transitionDelay = (i % 3) * 90 + 'ms';
    io.observe(el);
  });
} else {
  revealEls.forEach((el) => el.classList.add('in'));
}

// ---------- Inicio ----------
$('#year').textContent = new Date().getFullYear();
renderProducts();
renderRoutine();
