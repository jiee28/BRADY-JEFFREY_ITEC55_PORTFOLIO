const navLinks = document.querySelectorAll(".navbar a[href^='#']");
const pages = Array.from(document.querySelectorAll(".page"));
const DEFAULT_PAGE = "home";
const FADE_OUT_MS = 200;

const prevBtn = document.getElementById("prev-page");
const nextBtn = document.getElementById("next-page");
const order = Array.from(navLinks).map((l) => l.getAttribute("href").slice(1));

let currentPage = null;
let switchTimer = null;

function setActiveLink(id) {
    navLinks.forEach((link) => {
        const isMatch = link.getAttribute("href") === `#${id}`;
        link.classList.toggle("active", isMatch);
        if (isMatch) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }
    });
}

function updateArrows(id) {
    const i = order.indexOf(id);
    if (prevBtn) prevBtn.disabled = i <= 0;
    if (nextBtn) nextBtn.disabled = i === -1 || i >= order.length - 1;
}

function goRelative(step) {
    const i = order.indexOf(currentPage ? currentPage.id : DEFAULT_PAGE);
    const target = order[i + step];
    if (target) location.hash = target;
}

prevBtn?.addEventListener("click", () => goRelative(-1));
nextBtn?.addEventListener("click", () => goRelative(1));

function showPage(id) {
    const next = pages.find((p) => p.id === id) || document.getElementById(DEFAULT_PAGE);
    if (!next || next === currentPage) return;

    clearTimeout(switchTimer);
    setActiveLink(next.id);
    updateArrows(next.id);

    const reveal = () => {
        pages.forEach((p) => p.classList.remove("active", "leaving"));
        next.classList.add("active");
        currentPage = next;
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    };

    if (currentPage) {
        currentPage.classList.add("leaving");
        switchTimer = setTimeout(reveal, FADE_OUT_MS);
    } else {
        reveal();
    }
}

window.addEventListener("hashchange", () => showPage(location.hash.slice(1)));

//START PAGE
currentPage = pages.find((p) => p.classList.contains("active")) || null;
const startId = location.hash.slice(1);
if (startId && document.getElementById(startId) && startId !== (currentPage && currentPage.id)) {
    showPage(startId);
} else {
    setActiveLink(currentPage ? currentPage.id : DEFAULT_PAGE);
    updateArrows(currentPage ? currentPage.id : DEFAULT_PAGE);
}

//YEAR FOOTER
const yearEl = document.getElementById("year");
if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
}

