/**
 * ページ描画・言語切り替え・ダークモード・クリップボードコピー処理
 */
const BADGE_CLASSES = {
  amber: "bg-amber-50 dark:bg-amber-900/40 text-amber-600 dark:text-amber-400 border-amber-200/60 dark:border-amber-800",
  kosen: "bg-kosen-50 dark:bg-kosen-900/50 text-kosen-600 dark:text-sky-400 border-kosen-100 dark:border-kosen-900",
  emerald: "bg-emerald-50 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 border-emerald-200/60 dark:border-emerald-800",
  sky: "bg-sky-50 dark:bg-sky-900/40 text-sky-600 dark:text-sky-400 border-sky-200/60 dark:border-sky-800",
  indigo: "bg-indigo-50 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 border-indigo-200/60 dark:border-indigo-800",
  rose: "bg-rose-50 dark:bg-rose-900/40 text-rose-600 dark:text-rose-400 border-rose-200/60 dark:border-rose-800",
  orange: "bg-orange-50 dark:bg-orange-900/40 text-orange-600 dark:text-orange-400 border-orange-200/60 dark:border-orange-800",
  teal: "bg-teal-50 dark:bg-teal-900/40 text-teal-600 dark:text-teal-400 border-teal-200/60 dark:border-teal-800",
  purple: "bg-purple-50 dark:bg-purple-900/40 text-purple-600 dark:text-purple-400 border-purple-200/60 dark:border-purple-800"
};

const LINK_THEME = {
  kosen: {
    border: "hover:border-kosen-600 dark:hover:border-sky-400",
    top: "text-kosen-600 dark:text-sky-400",
    titleHover: "group-hover:text-kosen-600 dark:group-hover:text-sky-400",
    arrowHover: "group-hover:bg-kosen-600"
  },
  purple: {
    border: "hover:border-purple-500 dark:hover:border-purple-400",
    top: "text-purple-600 dark:text-purple-400",
    titleHover: "group-hover:text-purple-600 dark:group-hover:text-purple-400",
    arrowHover: "group-hover:bg-purple-600"
  },
  pink: {
    border: "hover:border-pink-400 dark:hover:border-pink-500",
    top: "text-pink-600 dark:text-pink-400",
    titleHover: "group-hover:text-pink-600 dark:group-hover:text-pink-400",
    arrowHover: "group-hover:bg-pink-500"
  },
  slate: {
    border: "hover:border-slate-500 dark:hover:border-slate-400",
    top: "text-slate-600 dark:text-slate-300",
    titleHover: "group-hover:text-slate-900 dark:group-hover:text-white",
    arrowHover: "group-hover:bg-slate-800 dark:group-hover:bg-slate-200 dark:group-hover:text-slate-900"
  }
};

const HOVER_THEME = {
  pink: {
    cardBorder: "hover:border-pink-400 dark:hover:border-pink-500",
    badgeText: "text-pink-600 dark:text-pink-400",
    titleHover: "group-hover:text-pink-600 dark:group-hover:text-pink-400"
  },
  purple: {
    cardBorder: "hover:border-purple-400 dark:hover:border-purple-500",
    badgeText: "text-purple-600 dark:text-purple-400",
    titleHover: "group-hover:text-purple-600 dark:group-hover:text-purple-400"
  },
  rose: {
    cardBorder: "hover:border-rose-400 dark:hover:border-rose-500",
    badgeText: "text-rose-600 dark:text-rose-400",
    titleHover: "group-hover:text-rose-600 dark:group-hover:text-rose-400"
  },
  teal: {
    cardBorder: "hover:border-teal-400 dark:hover:border-teal-500",
    badgeText: "text-teal-600 dark:text-teal-400",
    titleHover: "group-hover:text-teal-600 dark:group-hover:text-teal-400"
  }
};

const GITHUB_SVG = `
  <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
  </svg>
`;

const LINKEDIN_SVG = `
  <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
  </svg>
`;

const LINE_SVG = `
  <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63h2.386c.346 0 .627.285.627.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63.346 0 .628.285.628.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.282.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314"/>
  </svg>
`;

const EXTERNAL_ICON_SVG = `
  <svg class="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-all shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path>
  </svg>
`;

const COPY_ICON_SVG = `
  <svg class="w-4 h-4 text-slate-400 group-hover:text-kosen-600 dark:group-hover:text-sky-400 shrink-0 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"></path>
  </svg>
`;

const INSTAGRAM_SM_SVG = `
  <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
  </svg>
`;

const INSTAGRAM_SVG = `
  <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
  </svg>
`;

let currentLang = "ja";
let toastTimer;

function renderHero(lang) {
  const h = PROFILE_DATA.hero[lang];
  document.getElementById("hero-portrait").src = PROFILE_DATA.portrait;
  document.getElementById("hero-kosen-logo").src = PROFILE_DATA.kosenLogo;
  document.getElementById("hero-dept").textContent = h.dept;
  document.getElementById("hero-name").textContent = h.name;
  document.getElementById("hero-name-sub").textContent = h.nameSub;
  document.getElementById("hero-org-top").textContent = h.orgTop;
  document.getElementById("hero-org-main").textContent = h.orgMain;
  document.getElementById("hero-bio").textContent = h.bio;
}

function renderContacts(lang) {
  const c = PROFILE_DATA.contacts;
  const grid = document.getElementById("contacts-grid");
  const cards = [];

  if (c.instagram && c.instagram.url) {
    cards.push(`
      <a href="${c.instagram.url}" target="_blank" rel="noopener noreferrer" class="flex items-center justify-between p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-pink-400 dark:hover:border-pink-500 transition-all shadow-sm group">
        <div class="flex items-center gap-3 min-w-0">
          <div class="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 via-pink-500 to-purple-600 flex items-center justify-center text-white shrink-0 shadow-sm">${INSTAGRAM_SM_SVG}</div>
          <div class="min-w-0">
            <p class="text-[11px] font-medium text-slate-400 dark:text-slate-500">Instagram</p>
            <p class="text-sm font-semibold text-slate-800 dark:text-slate-100 truncate">${c.instagram.handle}</p>
          </div>
        </div>
        ${EXTERNAL_ICON_SVG.replace("text-slate-400", "text-slate-400 group-hover:text-pink-500")}
      </a>
    `);
  }

  if (c.github && c.github.url) {
    cards.push(`
      <a href="${c.github.url}" target="_blank" rel="noopener noreferrer" class="flex items-center justify-between p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-slate-500 dark:hover:border-slate-400 transition-all shadow-sm group">
        <div class="flex items-center gap-3 min-w-0">
          <div class="w-10 h-10 rounded-xl bg-slate-900 dark:bg-slate-800 border border-slate-700 flex items-center justify-center text-white shrink-0 shadow-sm">${GITHUB_SVG}</div>
          <div class="min-w-0">
            <p class="text-[11px] font-medium text-slate-400 dark:text-slate-500">GitHub</p>
            <p class="text-sm font-semibold text-slate-800 dark:text-slate-100 truncate">${c.github.handle}</p>
          </div>
        </div>
        ${EXTERNAL_ICON_SVG.replace("text-slate-400", "text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white")}
      </a>
    `);
  }

  if (c.linkedin && c.linkedin.url) {
    const liHandle = typeof c.linkedin.handle === "object" ? c.linkedin.handle[lang] : c.linkedin.handle;
    cards.push(`
      <a href="${c.linkedin.url}" target="_blank" rel="noopener noreferrer" class="flex items-center justify-between p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-[#0A66C2] dark:hover:border-sky-400 transition-all shadow-sm group">
        <div class="flex items-center gap-3 min-w-0">
          <div class="w-10 h-10 rounded-xl bg-[#0A66C2] flex items-center justify-center text-white shrink-0 shadow-sm">${LINKEDIN_SVG}</div>
          <div class="min-w-0">
            <p class="text-[11px] font-medium text-slate-400 dark:text-slate-500">LinkedIn</p>
            <p class="text-sm font-semibold text-slate-800 dark:text-slate-100 truncate">${liHandle || "LinkedIn"}</p>
          </div>
        </div>
        ${EXTERNAL_ICON_SVG.replace("text-slate-400", "text-slate-400 group-hover:text-[#0A66C2] dark:group-hover:text-sky-400")}
      </a>
    `);
  }

  if (c.line && c.line.url) {
    const lineHandle = typeof c.line.handle === "object" ? c.line.handle[lang] : c.line.handle;
    cards.push(`
      <a href="${c.line.url}" target="_blank" rel="noopener noreferrer" class="flex items-center justify-between p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-[#06C755] transition-all shadow-sm group">
        <div class="flex items-center gap-3 min-w-0">
          <div class="w-10 h-10 rounded-xl bg-[#06C755] flex items-center justify-center text-white shrink-0 shadow-sm">${LINE_SVG}</div>
          <div class="min-w-0">
            <p class="text-[11px] font-medium text-slate-400 dark:text-slate-500">LINE</p>
            <p class="text-sm font-semibold text-slate-800 dark:text-slate-100 truncate">${lineHandle || "LINE"}</p>
          </div>
        </div>
        ${EXTERNAL_ICON_SVG.replace("text-slate-400", "text-slate-400 group-hover:text-[#06C755]")}
      </a>
    `);
  }

  if (c.schoolEmail && c.schoolEmail.address) {
    cards.push(`
      <button type="button" onclick="copyEmail('school')" class="flex items-center justify-between p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-kosen-600 dark:hover:border-sky-400 transition-all shadow-sm group text-left">
        <div class="flex items-center gap-3 min-w-0">
          <div class="w-10 h-10 rounded-xl bg-kosen-50 dark:bg-kosen-900/50 text-kosen-600 dark:text-sky-400 flex items-center justify-center shrink-0 border border-kosen-100 dark:border-kosen-900">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
            </svg>
          </div>
          <div class="min-w-0">
            <p class="text-[11px] font-medium text-slate-400 dark:text-slate-500">${c.schoolEmail.label[lang]}</p>
            <p class="text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-100 truncate">${c.schoolEmail.address}</p>
          </div>
        </div>
        ${COPY_ICON_SVG}
      </button>
    `);
  }

  if (c.personalEmail && c.personalEmail.address) {
    cards.push(`
      <button type="button" onclick="copyEmail('personal')" class="flex items-center justify-between p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-kosen-600 dark:hover:border-sky-400 transition-all shadow-sm group text-left">
        <div class="flex items-center gap-3 min-w-0">
          <div class="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 flex items-center justify-center shrink-0">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207"></path>
            </svg>
          </div>
          <div class="min-w-0">
            <p class="text-[11px] font-medium text-slate-400 dark:text-slate-500">${c.personalEmail.label[lang]}</p>
            <p class="text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-100 truncate">${c.personalEmail.address}</p>
          </div>
        </div>
        ${COPY_ICON_SVG}
      </button>
    `);
  }

  grid.className = cards.length === 4
    ? "grid grid-cols-1 sm:grid-cols-2 gap-3"
    : "grid grid-cols-1 sm:grid-cols-3 gap-3";
  grid.innerHTML = cards.join("");
}

function renderOfficialLinks(lang) {
  const container = document.getElementById("official-links-list");
  container.innerHTML = PROFILE_DATA.officialLinks.map(item => {
    const t = LINK_THEME[item.theme] || LINK_THEME.kosen;
    const iconHtml = item.iconType === "instagram"
      ? `<div class="w-12 h-12 rounded-xl bg-gradient-to-tr from-amber-500 via-pink-500 to-purple-600 flex items-center justify-center text-white shrink-0 shadow-sm">${INSTAGRAM_SVG}</div>`
      : item.iconType === "github"
        ? `<div class="w-12 h-12 rounded-xl bg-slate-900 dark:bg-slate-800 border border-slate-700 flex items-center justify-center text-white shrink-0 shadow-sm">${GITHUB_SVG}</div>`
        : `<div class="w-12 h-12 rounded-xl bg-white p-1 flex items-center justify-center border border-slate-200 dark:border-slate-700 shrink-0 overflow-hidden"><img src="${item.image}" alt="${item.imageAlt}" class="w-full h-full object-contain"></div>`;

    return `
      <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="flex items-center justify-between p-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 ${t.border} transition-all shadow-sm group">
        <div class="flex items-center gap-4 min-w-0">
          ${iconHtml}
          <div class="min-w-0">
            <p class="text-xs font-semibold ${t.top} mb-0.5">${item.top[lang]}</p>
            <h3 class="text-base font-bold text-slate-900 dark:text-white ${t.titleHover} transition-colors truncate">${item.title[lang]}</h3>
            <p class="text-xs text-slate-500 dark:text-slate-400 mt-0.5 truncate">${item.url}</p>
          </div>
        </div>
        <div class="w-9 h-9 rounded-full bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-400 ${t.arrowHover} group-hover:text-white transition-colors shrink-0 ml-3">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
          </svg>
        </div>
      </a>
    `;
  }).join("");
}

function renderActivities(lang) {
  const container = document.getElementById("activities-list");
  container.innerHTML = ACTIVITIES_DATA.map(act => {
    const badgeClass = BADGE_CLASSES[act.theme] || BADGE_CLASSES.kosen;
    const hover = HOVER_THEME[act.hoverTheme] || HOVER_THEME.purple;
    const imgBg = act.imageBg || "bg-slate-100 dark:bg-slate-800";
    const imgWrapClass = act.imageFit === "contain"
      ? `md:col-span-5 ${imgBg} flex items-center justify-center p-6`
      : `md:col-span-5 ${imgBg}`;
    const imgClass = act.imageFit === "contain"
      ? "max-h-40 w-auto object-contain"
      : "w-full h-56 md:h-full object-cover";

    const badgeRight = act.linkUrl && act.linkBadge
      ? `<span class="inline-flex items-center gap-1 text-xs font-semibold ${hover.badgeText} group-hover:underline">${act.linkBadge[lang]}</span>`
      : "";

    const titleClass = act.linkUrl
      ? `text-base sm:text-lg font-bold text-slate-900 dark:text-white ${hover.titleHover} transition-colors mb-2`
      : "text-base sm:text-lg font-bold text-slate-900 dark:text-white mb-2";

    const innerGrid = `
      <div class="grid grid-cols-1 md:grid-cols-12">
        <div class="${imgWrapClass}">
          <img src="${act.image}" alt="${act.imageAlt[lang]}" loading="lazy" class="${imgClass}">
        </div>
        <div class="md:col-span-7 p-6 flex flex-col justify-center">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div class="flex flex-wrap items-center gap-2">
              <span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${badgeClass}">${act.date[lang]}</span>
              <span class="text-xs font-medium text-slate-500 dark:text-slate-400">${act.category[lang]}</span>
            </div>
            ${badgeRight}
          </div>
          <h3 class="${titleClass}">${act.title[lang]}</h3>
          <p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">${act.description[lang]}</p>
        </div>
      </div>
    `;

    if (act.linkUrl) {
      return `
        <a href="${act.linkUrl}" target="_blank" rel="noopener noreferrer" class="block bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 ${hover.cardBorder} overflow-hidden shadow-sm transition-all group">
          <article>${innerGrid}</article>
        </a>
      `;
    }
    return `
      <article class="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 overflow-hidden shadow-sm">
        ${innerGrid}
      </article>
    `;
  }).join("");
}

function setLang(lang, persist = true) {
  currentLang = lang === "en" ? "en" : "ja";
  if (persist) {
    try { localStorage.setItem("lang", currentLang); } catch (e) {}
  }
  document.documentElement.lang = currentLang;
  const ui = PROFILE_DATA.ui[currentLang];
  document.title = ui.pageTitle;
  document.getElementById("sec-contact-label").textContent = ui.secContactLabel;
  document.getElementById("sec-contact-sub").textContent = ui.secContactSub;
  document.getElementById("sec-links-label").textContent = ui.secLinksLabel;
  document.getElementById("sec-links-sub").textContent = ui.secLinksSub;
  document.getElementById("sec-act-label").textContent = ui.secActLabel;
  document.getElementById("sec-act-sub").textContent = ui.secActSub;
  const year = Math.max(2026, new Date().getFullYear());
  document.getElementById("footer-text").textContent = ui.footer.replace("2026", String(year));

  renderHero(currentLang);
  renderContacts(currentLang);
  renderOfficialLinks(currentLang);
  renderActivities(currentLang);

  const btnJa = document.getElementById("btn-ja");
  const btnEn = document.getElementById("btn-en");
  if (currentLang === "ja") {
    btnJa.className = "px-3 py-1 rounded-full text-xs font-semibold transition-colors bg-kosen-600 text-white";
    btnEn.className = "px-3 py-1 rounded-full text-xs font-semibold transition-colors text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white";
    btnJa.setAttribute("aria-pressed", "true");
    btnEn.setAttribute("aria-pressed", "false");
  } else {
    btnEn.className = "px-3 py-1 rounded-full text-xs font-semibold transition-colors bg-kosen-600 text-white";
    btnJa.className = "px-3 py-1 rounded-full text-xs font-semibold transition-colors text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white";
    btnEn.setAttribute("aria-pressed", "true");
    btnJa.setAttribute("aria-pressed", "false");
  }
}

function toggleTheme() {
  const isDark = document.documentElement.classList.toggle("dark");
  try { localStorage.setItem("theme", isDark ? "dark" : "light"); } catch (e) {}
}

function copyEmail(type) {
  const c = PROFILE_DATA.contacts;
  const ui = PROFILE_DATA.ui[currentLang];
  const text = type === "school" ? c.schoolEmail.address : c.personalEmail.address;
  const msg = type === "school" ? ui.toastSchool : ui.toastPersonal;

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => showToast(msg));
  } else {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
    showToast(msg);
  }
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  const toastMsg = document.getElementById("toast-msg");
  toastMsg.textContent = msg;
  toast.classList.remove("hidden");
  toast.classList.add("flex");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.add("hidden");
    toast.classList.remove("flex");
  }, 2500);
}

// 初期描画（保存された言語設定があれば復元）
document.addEventListener("DOMContentLoaded", () => {
  let initialLang = "ja";
  try {
    const saved = localStorage.getItem("lang");
    if (saved === "ja" || saved === "en") initialLang = saved;
  } catch (e) {}
  setLang(initialLang, false);
});
