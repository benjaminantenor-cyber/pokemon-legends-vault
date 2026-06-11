/* ═══════════════════════════════════════════════
   POKÉMON LEGENDS VAULT — interactions & data
   ═══════════════════════════════════════════════ */
"use strict";

const API = "https://pokeapi.co/api/v2";
const MAX_DEX = 898; // gen 1–8 national dex with reliable official artwork
const ART = (id) =>
  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;

/* ── type colors (neon palette) ── */
const TYPE_COLORS = {
  normal: "#a8a877", fire: "#ff6b35", water: "#3aa0ff",
  grass: "#3ddc84", electric: "#ffd23f", ice: "#7fd6e8", fighting: "#e84545",
  poison: "#b465e0", ground: "#d8a35a", flying: "#8fa8ee", psychic: "#ff5fa2",
  bug: "#9ccc3d", rock: "#c9b356", ghost: "#7a62c9", dragon: "#6f5bf5",
  dark: "#6b6b8d", steel: "#9aa8c2", fairy: "#ff9ad5",
};

/* ═══════════════ DATA ═══════════════ */

const REGIONS = [
  { name: "Kanto", gen: "Generation I", grad: "linear-gradient(135deg,#1d2b53,#0e1a38)", glow: "rgba(244,63,94,0.45)",
    desc: "Where it all began. Rolling routes, ancient caves, and the original 151.",
    starters: ["Bulbasaur", "Charmander", "Squirtle"], legends: ["Mewtwo", "Articuno", "Zapdos", "Moltres"] },
  { name: "Johto", gen: "Generation II", grad: "linear-gradient(135deg,#2b1d4f,#101031)", glow: "rgba(242,193,78,0.45)",
    desc: "A land of tradition and temples, where legends guard burned towers.",
    starters: ["Chikorita", "Cyndaquil", "Totodile"], legends: ["Lugia", "Ho-Oh", "Suicune"] },
  { name: "Hoenn", gen: "Generation III", grad: "linear-gradient(135deg,#0e3a3a,#0a1a2e)", glow: "rgba(56,189,248,0.5)",
    desc: "Tropical seas and volcanic peaks, torn between land and ocean titans.",
    starters: ["Treecko", "Torchic", "Mudkip"], legends: ["Rayquaza", "Kyogre", "Groudon"] },
  { name: "Sinnoh", gen: "Generation IV", grad: "linear-gradient(135deg,#2a2147,#0d1230)", glow: "rgba(139,92,246,0.55)",
    desc: "Snow-crowned mountains hiding the architects of time and space.",
    starters: ["Turtwig", "Chimchar", "Piplup"], legends: ["Arceus", "Dialga", "Palkia", "Giratina"] },
  { name: "Unova", gen: "Generation V", grad: "linear-gradient(135deg,#1a1a2e,#0c0c1c)", glow: "rgba(255,255,255,0.35)",
    desc: "A modern metropolis region where ideals and truth wage eternal war.",
    starters: ["Snivy", "Tepig", "Oshawott"], legends: ["Reshiram", "Zekrom", "Kyurem"] },
  { name: "Kalos", gen: "Generation VI", grad: "linear-gradient(135deg,#33203f,#121026)", glow: "rgba(255,154,213,0.45)",
    desc: "Elegant boulevards and the radiant secret of Mega Evolution.",
    starters: ["Chespin", "Fennekin", "Froakie"], legends: ["Xerneas", "Yveltal", "Zygarde"] },
  { name: "Alola", gen: "Generation VII", grad: "linear-gradient(135deg,#0f3a4a,#0b1c33)", glow: "rgba(255,210,63,0.45)",
    desc: "Sun-drenched islands watched over by guardian deities and Ultra Beasts.",
    starters: ["Rowlet", "Litten", "Popplio"], legends: ["Solgaleo", "Lunala", "Necrozma"] },
  { name: "Galar", gen: "Generation VIII", grad: "linear-gradient(135deg,#3a1f2e,#15101f)", glow: "rgba(244,63,94,0.5)",
    desc: "Industrial heartlands where battles become stadium-shaking Dynamax spectacles.",
    starters: ["Grookey", "Scorbunny", "Sobble"], legends: ["Zacian", "Zamazenta", "Eternatus"] },
  { name: "Hisui", gen: "Legends: Arceus", grad: "linear-gradient(135deg,#27343a,#0e151f)", glow: "rgba(127,214,232,0.4)",
    desc: "Ancient Sinnoh — a frontier age when humans and Pokémon first made peace.",
    starters: ["Rowlet", "Cyndaquil", "Oshawott"], legends: ["Arceus", "Enamorus", "Origin Dialga & Palkia"] },
  { name: "Paldea", gen: "Generation IX", grad: "linear-gradient(135deg,#3a2b14,#171008)", glow: "rgba(242,193,78,0.5)",
    desc: "An open frontier of treasure hunts and the crystalline Terastal phenomenon.",
    starters: ["Sprigatito", "Fuecoco", "Quaxly"], legends: ["Koraidon", "Miraidon", "Terapagos"] },
];

const GODS = [
  { id: 493, name: "Arceus", title: "The Original One", cls: "Divine Class", power: 100,
    lore: "Said to have shaped the universe with its thousand arms before time itself drew breath.",
    aura: "rgba(242,193,78,0.5)", border: "rgba(242,193,78,0.5)", text: "#ffdf8e", barA: "#c98a2c", barB: "#ffdf8e" },
  { id: 483, name: "Dialga", title: "Ruler of Time", cls: "Cosmic Class", power: 96,
    lore: "Time flows only because Dialga wills it. Its roar can warp eras.",
    aura: "rgba(56,189,248,0.5)", border: "rgba(56,189,248,0.45)", text: "#9bdcff", barA: "#1d6fa8", barB: "#7fd6ff" },
  { id: 484, name: "Palkia", title: "Sovereign of Space", cls: "Cosmic Class", power: 96,
    lore: "Space bends and parallel worlds shudder wherever Palkia treads.",
    aura: "rgba(255,154,213,0.45)", border: "rgba(255,154,213,0.4)", text: "#ffc2e3", barA: "#a8447f", barB: "#ff9ad5" },
  { id: 487, name: "Giratina", title: "Lord of Antimatter", cls: "Ancient Class", power: 95,
    lore: "Banished to the Distortion World, it watches our reality from the other side of mirrors.",
    aura: "rgba(139,92,246,0.5)", border: "rgba(139,92,246,0.45)", text: "#c9b0ff", barA: "#4c2a8f", barB: "#a784ff" },
  { id: 384, name: "Rayquaza", title: "Sky High Serpent", cls: "Ancient Class", power: 94,
    lore: "It has lived in the ozone for millions of years, descending only to silence warring titans.",
    aura: "rgba(61,220,132,0.45)", border: "rgba(61,220,132,0.4)", text: "#9af0c2", barA: "#1e7a4c", barB: "#3ddc84" },
  { id: 150, name: "Mewtwo", title: "The Genetic Apex", cls: "Divine Class", power: 93,
    lore: "Born of science and fury — the most savage heart ever engineered.",
    aura: "rgba(139,92,246,0.5)", border: "rgba(170,140,255,0.45)", text: "#d4c2ff", barA: "#5d3fae", barB: "#b89cff" },
  { id: 382, name: "Kyogre", title: "Sea Basin Titan", cls: "Ancient Class", power: 92,
    lore: "Its awakening swells the oceans and drowns continents beneath endless rain.",
    aura: "rgba(58,160,255,0.5)", border: "rgba(58,160,255,0.45)", text: "#a8d4ff", barA: "#155a9e", barB: "#5cb4ff" },
  { id: 383, name: "Groudon", title: "Continent Maker", cls: "Ancient Class", power: 92,
    lore: "Magma incarnate. Where Groudon walks, new land rises from boiling seas.",
    aura: "rgba(244,63,94,0.5)", border: "rgba(244,63,94,0.45)", text: "#ffb0bd", barA: "#8f1f33", barB: "#ff7287" },
  { id: 890, name: "Eternatus", title: "The Darkest Day", cls: "Cosmic Class", power: 95,
    lore: "An alien colossus whose core devours energy enough to blanket Galar in storms.",
    aura: "rgba(180,101,224,0.5)", border: "rgba(180,101,224,0.45)", text: "#e3b8ff", barA: "#5e2a8a", barB: "#c87bff" },
  { id: 800, name: "Necrozma", title: "The Blinding One", cls: "Cosmic Class", power: 93,
    lore: "A prism of stolen light. When whole, its radiance can scorch the sky white.",
    aura: "rgba(255,210,63,0.45)", border: "rgba(154,168,194,0.45)", text: "#e8ecff", barA: "#6f6520", barB: "#ffd23f" },
  { id: 718, name: "Zygarde", title: "Order's Sentinel", cls: "Ancient Class", power: 91,
    lore: "Cells scattered across the world assemble when the ecosystem itself cries out.",
    aura: "rgba(61,220,132,0.45)", border: "rgba(120,200,80,0.4)", text: "#c2f0a0", barA: "#3a6e1f", barB: "#8fe060" },
  { id: 800, name: "Ultra Necrozma", title: "Light That Burns the Sky", cls: "Divine Class", power: 99,
    lore: "Necrozma's true form — a dragon of pure luminescence hotter than the heart of a star.",
    img: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10157.png",
    aura: "rgba(255,223,142,0.55)", border: "rgba(255,223,142,0.55)", text: "#fff3cf", barA: "#b8862c", barB: "#fff3cf" },
];

const TYPES_SHOWCASE = [
  { name: "Fire", icon: "🔥", c: "#ff6b35", desc: "Raw heat and unstoppable momentum." },
  { name: "Water", icon: "🌊", c: "#3aa0ff", desc: "Fluid power that wears down any wall." },
  { name: "Grass", icon: "🌿", c: "#3ddc84", desc: "Patient growth, sudden overwhelming bloom." },
  { name: "Electric", icon: "⚡", c: "#ffd23f", desc: "Speed and voltage in a single strike." },
  { name: "Psychic", icon: "🔮", c: "#ff5fa2", desc: "Minds sharp enough to bend matter." },
  { name: "Dragon", icon: "🐉", c: "#6f5bf5", desc: "Ancient majesty, near-mythic strength." },
  { name: "Dark", icon: "🌑", c: "#6b6b8d", desc: "Cunning that strikes from the shadows." },
  { name: "Fairy", icon: "✨", c: "#ff9ad5", desc: "Otherworldly charm that fells dragons." },
  { name: "Ghost", icon: "👁", c: "#7a62c9", desc: "Whispers from beyond the veil." },
  { name: "Steel", icon: "⚙", c: "#9aa8c2", desc: "Unbreakable resolve, forged armor." },
];

const SPOTLIGHT_POOL = [
  { id: 6, region: "Kanto", lore: "Its inner flame burns hotter the more battles it survives. Skies remember its wings." },
  { id: 149, region: "Kanto", lore: "Despite its bulk, it circles the globe in sixteen hours, guiding lost ships home." },
  { id: 248, region: "Johto", lore: "A walking cataclysm — mountains are leveled to make way for its games." },
  { id: 282, region: "Hoenn", lore: "It pours its psychic power into protecting those it loves, even at the cost of its own life." },
  { id: 445, region: "Sinnoh", lore: "Sensitive to sound vibrations, it hunts in dust storms it stirs itself." },
  { id: 448, region: "Sinnoh", lore: "It reads auras like open books — no thought stays hidden from Lucario." },
  { id: 609, region: "Unova", lore: "Its purple flame burns the spirit, not the body — souls fuel its lantern light." },
  { id: 658, region: "Kalos", lore: "It moves with the stillness of water and strikes with the certainty of a blade." },
  { id: 778, region: "Alola", lore: "Beneath the patchwork disguise lies something that simply wants a friend." },
  { id: 887, region: "Galar", lore: "It feeds on the dreams of the sleeping; nightmares are its favorite vintage." },
];

/* ═══════════════ HELPERS ═══════════════ */

const $ = (s, ctx = document) => ctx.querySelector(s);
const rand = (n) => Math.floor(Math.random() * n);
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

function uniqueRandomIds(count, max = MAX_DEX) {
  const ids = new Set();
  while (ids.size < count) ids.add(1 + rand(max));
  return [...ids];
}

async function fetchPokemon(id) {
  const res = await fetch(`${API}/pokemon/${id}`);
  if (!res.ok) throw new Error(`PokéAPI ${res.status}`);
  const p = await res.json();
  return {
    id: p.id,
    name: p.name.replace(/-/g, " "),
    img: p.sprites.other["official-artwork"].front_default || ART(p.id),
    types: p.types.map((t) => t.type.name),
    height: p.height / 10,
    weight: p.weight / 10,
    baseExp: p.base_experience,
    stats: p.stats.map((s) => ({ name: s.stat.name, value: s.base_stat })),
  };
}

/* ═══════════════ 3D TILT ═══════════════ */

function attachTilt(card, maxDeg = 10) {
  let raf = null;
  card.addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch") return;
    const r = card.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    card.style.setProperty("--mx", `${px * 100}%`);
    card.style.setProperty("--my", `${py * 100}%`);
    if (raf) return;
    raf = requestAnimationFrame(() => {
      card.style.transform =
        `rotateY(${(px - 0.5) * 2 * maxDeg}deg) rotateX(${(0.5 - py) * 2 * maxDeg}deg) translateZ(12px)`;
      raf = null;
    });
  });
  card.addEventListener("pointerleave", () => {
    if (raf) { cancelAnimationFrame(raf); raf = null; }
    card.style.transform = "";
  });
}

/* ═══════════════ RENDERERS ═══════════════ */

function typeBadges(types) {
  return `<div class="poke-types">${types
    .map((t) => `<span class="type-badge" style="--type-c:${TYPE_COLORS[t] || "#777"}">${t}</span>`)
    .join("")}</div>`;
}

function pokeCardHTML(p, delay = 0) {
  const accent = TYPE_COLORS[p.types[0]] || "#8b5cf6";
  return `
  <article class="poke-card" style="--accent:${accent};animation-delay:${delay}ms">
    <span class="poke-id">#${String(p.id).padStart(3, "0")}</span>
    <div class="poke-img-wrap"><img src="${p.img}" alt="${p.name}" loading="lazy" /></div>
    <h3 class="poke-name">${p.name}</h3>
    ${typeBadges(p.types)}
    <div class="poke-stats">
      <div class="poke-stat"><b>${p.height} m</b><span>Height</span></div>
      <div class="poke-stat"><b>${p.weight} kg</b><span>Weight</span></div>
      <div class="poke-stat"><b>${p.baseExp ?? "—"}</b><span>Base XP</span></div>
    </div>
  </article>`;
}

function showSkeletons(grid, n) {
  grid.innerHTML = Array.from({ length: n }, () => `<div class="skeleton"></div>`).join("");
}

async function renderRandomGrid(grid, count, errorPanel) {
  if (errorPanel) errorPanel.hidden = true;
  showSkeletons(grid, count);
  try {
    const mons = await Promise.all(uniqueRandomIds(count).map(fetchPokemon));
    grid.innerHTML = mons.map((p, i) => pokeCardHTML(p, i * 70)).join("");
    grid.querySelectorAll(".poke-card").forEach((c) => attachTilt(c));
  } catch (err) {
    console.error(err);
    grid.innerHTML = "";
    if (errorPanel) errorPanel.hidden = false;
  }
}

/* ── regions ── */
function renderRegions() {
  $("#region-grid").innerHTML = REGIONS.map(
    (r, i) => `
    <article class="region-card reveal" style="--region-grad:${r.grad};--region-glow:${r.glow};transition-delay:${(i % 3) * 90}ms">
      <span class="region-gen">${r.gen}</span>
      <h3>${r.name}</h3>
      <p class="desc">${r.desc}</p>
      <div class="region-meta">
        <div class="region-row">
          <span class="label">Starter Pokémon</span>
          <div class="chip-row">${r.starters.map((s) => `<span class="chip">${s}</span>`).join("")}</div>
        </div>
        <div class="region-row">
          <span class="label">Legendary Icons</span>
          <div class="chip-row">${r.legends.map((l) => `<span class="chip gold">${l}</span>`).join("")}</div>
        </div>
      </div>
    </article>`
  ).join("");
  document.querySelectorAll(".region-card").forEach((c) => attachTilt(c, 7));
}

/* ── gods ── */
function renderGods() {
  $("#god-grid").innerHTML = GODS.map(
    (g, i) => `
    <article class="god-card reveal"
      style="--god-aura:${g.aura};--god-border:${g.border};--god-text:${g.text};--god-bar-a:${g.barA};--god-bar-b:${g.barB};transition-delay:${(i % 3) * 90}ms">
      <span class="god-class">${g.cls}</span>
      <div class="god-img"><img src="${g.img || ART(g.id)}" alt="${g.name}" loading="lazy"
        onerror="this.onerror=null;this.src='${ART(g.id)}'" /></div>
      <h3>${g.name}</h3>
      <p class="god-title">${g.title}</p>
      <p class="god-lore">${g.lore}</p>
      <div class="god-power">
        <div class="label"><span>Aura Level</span><b>${g.power}</b></div>
        <div class="power-track"><div class="power-fill" data-w="${g.power}%"></div></div>
      </div>
    </article>`
  ).join("");
  document.querySelectorAll(".god-card").forEach((c) => attachTilt(c, 8));
}

/* ── types ── */
function renderTypes() {
  $("#type-grid").innerHTML = TYPES_SHOWCASE.map(
    (t, i) => `
    <article class="type-card reveal" style="--type-c:${t.c};transition-delay:${(i % 5) * 70}ms">
      <div class="type-icon">${t.icon}</div>
      <h3>${t.name}</h3>
      <p>${t.desc}</p>
    </article>`
  ).join("");
}

/* ── spotlight ── */
let lastSpotlight = -1;
async function renderSpotlight() {
  const box = $("#spotlight");
  box.innerHTML = `<div class="spotlight-loading"><div class="loader"></div></div>`;
  let idx;
  do { idx = rand(SPOTLIGHT_POOL.length); } while (idx === lastSpotlight && SPOTLIGHT_POOL.length > 1);
  lastSpotlight = idx;
  const pick = SPOTLIGHT_POOL[idx];
  try {
    const p = await fetchPokemon(pick.id);
    const accent = TYPE_COLORS[p.types[0]] || "#8b5cf6";
    const statLabel = { hp: "HP", attack: "Attack", defense: "Defense", "special-attack": "Sp. Atk", "special-defense": "Sp. Def", speed: "Speed" };
    box.style.setProperty("--accent", accent);
    box.innerHTML = `
      <div class="spotlight-img"><img src="${p.img}" alt="${p.name}" /></div>
      <div class="spotlight-info">
        <span class="spotlight-region">${pick.region} Region</span>
        <h3>${p.name}</h3>
        ${typeBadges(p.types)}
        <p class="spotlight-lore">${pick.lore}</p>
        <div class="stat-bars">
          ${p.stats.map((s) => `
            <div class="stat-bar">
              <div class="label"><span>${statLabel[s.name] || s.name}</span><b>${s.value}</b></div>
              <div class="stat-track"><div class="stat-fill" data-w="${Math.min(100, (s.value / 160) * 100)}%"></div></div>
            </div>`).join("")}
        </div>
      </div>`;
    requestAnimationFrame(() =>
      box.querySelectorAll(".stat-fill").forEach((f) => (f.style.width = f.dataset.w))
    );
  } catch (err) {
    console.error(err);
    box.innerHTML = `<div class="error-panel" style="grid-column:1/-1"><p>⚠ Spotlight unavailable — couldn't reach the PokéAPI.</p></div>`;
  }
}

/* ═══════════════ SCROLL FX ═══════════════ */

function initReveals() {
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      // animate power bars when god cards come into view
      e.target.querySelectorAll(".power-fill").forEach((f) => (f.style.width = f.dataset.w));
      io.unobserve(e.target);
    }),
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
}

function initNavbar() {
  const nav = $("#navbar");
  const links = document.querySelectorAll(".nav-links a");
  const sections = [...document.querySelectorAll("section[id], header[id]")];

  const onScroll = () => {
    nav.classList.toggle("scrolled", window.scrollY > 40);
    // active link highlight
    const y = window.scrollY + window.innerHeight * 0.35;
    let current = sections[0];
    for (const s of sections) if (s.offsetTop <= y) current = s;
    links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${current.id}`));
    // parallax glows
    document.querySelectorAll(".section-glow").forEach((g) => {
      const r = g.parentElement.getBoundingClientRect();
      g.style.transform = `translateY(${r.top * 0.12}px)`;
    });
    // hero parallax
    const hero = $(".hero-content");
    if (hero && window.scrollY < window.innerHeight) {
      hero.style.transform = `translateY(${window.scrollY * 0.28}px)`;
      hero.style.opacity = 1 - (window.scrollY / window.innerHeight) * 1.1;
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // mobile menu
  const toggle = $("#nav-toggle");
  const menu = $("#nav-links");
  toggle.addEventListener("click", () => {
    toggle.classList.toggle("open");
    menu.classList.toggle("open");
  });
  links.forEach((a) => a.addEventListener("click", () => {
    toggle.classList.remove("open");
    menu.classList.remove("open");
  }));
}

/* ═══════════════ PARTICLES ═══════════════ */

function initParticles() {
  const canvas = $("#particles");
  const ctx = canvas.getContext("2d");
  const COLORS = ["139,92,246", "56,189,248", "242,193,78", "244,63,94"];
  let parts = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const n = Math.min(90, Math.floor((canvas.width * canvas.height) / 22000));
    parts = Array.from({ length: n }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: 0.6 + Math.random() * 1.8,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -0.08 - Math.random() * 0.3,
      c: COLORS[rand(COLORS.length)],
      a: 0.15 + Math.random() * 0.5,
      tw: Math.random() * Math.PI * 2,
    }));
  }
  resize();
  window.addEventListener("resize", resize);

  (function frame(t) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const p of parts) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.y < -10) { p.y = canvas.height + 10; p.x = Math.random() * canvas.width; }
      if (p.x < -10) p.x = canvas.width + 10;
      if (p.x > canvas.width + 10) p.x = -10;
      const alpha = p.a * (0.55 + 0.45 * Math.sin(t / 900 + p.tw));
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.c},${alpha})`;
      ctx.fill();
    }
    requestAnimationFrame(frame);
  })(0);
}

/* ═══════════════ BOOT ═══════════════ */

document.addEventListener("DOMContentLoaded", () => {
  renderRegions();
  renderGods();
  renderTypes();
  initReveals();
  initNavbar();
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) initParticles();

  const randomGrid = $("#random-grid");
  const errPanel = $("#random-error");
  const roll = () => renderRandomGrid(randomGrid, 12, errPanel);
  $("#btn-generate").addEventListener("click", roll);
  $("#btn-retry").addEventListener("click", roll);
  roll();

  renderSpotlight();
  $("#btn-spotlight").addEventListener("click", renderSpotlight);

  $("#btn-team").addEventListener("click", async (e) => {
    const btn = e.currentTarget;
    btn.disabled = true;
    const grid = $("#team-grid");
    await renderRandomGrid(grid, 6, null);
    btn.disabled = false;
    grid.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
});
