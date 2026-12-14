const navLinks = document.querySelectorAll(".navbar a[href^='#']");
const pages = Array.from(document.querySelectorAll(".page"));
const prevBtn = document.getElementById("prev-page");
const nextBtn = document.getElementById("next-page");
const order = Array.from(navLinks).map((a) => a.getAttribute("href").slice(1));

const DEFAULT_PAGE = "home";
let currentPage = null;
let timer = null;

function updateUI(id) {
    navLinks.forEach((a) => {
        const match = a.getAttribute("href") === `#${id}`;
        a.classList.toggle("active", match);
        match ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current");
    });
    const i = order.indexOf(id);
    if (prevBtn) prevBtn.disabled = i <= 0;
    if (nextBtn) nextBtn.disabled = i < 0 || i >= order.length - 1;
}

function go(step) {
    const curId = currentPage ? currentPage.id : DEFAULT_PAGE;
    const nextId = order[order.indexOf(curId) + step];
    if (nextId) location.hash = nextId;
}

if (prevBtn) prevBtn.onclick = () => go(-1);
if (nextBtn) nextBtn.onclick = () => go(1);

function showPage(id) {
    const next = pages.find((p) => p.id === id) || document.getElementById(DEFAULT_PAGE);
    if (!next || next === currentPage) return;

    clearTimeout(timer);
    updateUI(next.id);

    const swap = () => {
        pages.forEach((p) => p.classList.remove("active", "leaving"));
        next.classList.add("active");
        currentPage = next;
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    };

    if (currentPage) {
        currentPage.classList.add("leaving");
        timer = setTimeout(swap, 200);
    } else {
        swap();
    }
}

window.onhashchange = () => showPage(location.hash.slice(1));

currentPage = pages.find((p) => p.classList.contains("active")) || null;
const startId = location.hash.slice(1);
if (startId && document.getElementById(startId) && startId !== (currentPage && currentPage.id)) {
    showPage(startId);
} else {
    updateUI(currentPage ? currentPage.id : DEFAULT_PAGE);
}