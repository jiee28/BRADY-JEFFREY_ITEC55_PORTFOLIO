const navLinks = document.querySelectorAll(".navbar a[href^='#']");
const sections = Array.from(navLinks)
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

let isManualScroll = false;
let manualScrollTimer = null;

function setActiveLink(id) {
    if (!id) return;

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

function updateActiveSectionFromScroll() {
    if (isManualScroll || !sections.length) return;

    const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
    if (nearBottom) {
        setActiveLink(sections[sections.length - 1].id);
        return;
    }

    const scrollMarker = window.scrollY + window.innerHeight * 0.28;
    let currentSection = sections[0];

    for (const section of sections) {
        if (section.offsetTop <= scrollMarker) {
            currentSection = section;
        }
    }

    setActiveLink(currentSection.id);
}

navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        const targetId = link.getAttribute("href").slice(1);
        setActiveLink(targetId);

        // Temporarily lock active state during smooth scroll so intermediate sections don't flicker
        isManualScroll = true;
        clearTimeout(manualScrollTimer);
        manualScrollTimer = setTimeout(() => {
            isManualScroll = false;
            updateActiveSectionFromScroll();
        }, 700);
    });
});

window.addEventListener("scroll", updateActiveSectionFromScroll, { passive: true });
window.addEventListener("resize", updateActiveSectionFromScroll, { passive: true });
window.addEventListener("hashchange", () => {
    const hashId = location.hash.slice(1);
    if (hashId) {
        setActiveLink(hashId);
    }
});

// Initialize on load (respects URL hash if present)
const initialHash = location.hash.slice(1);
if (initialHash && document.getElementById(initialHash)) {
    setActiveLink(initialHash);
} else {
    updateActiveSectionFromScroll();
}

// Keep footer year current
const yearEl = document.getElementById("year");
if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
}

// Copy contact details
document.getElementById("copy-email")?.addEventListener("click", async () => {
    await navigator.clipboard.writeText("jeffrey.brady@cvsu.edu.ph");
});

document.getElementById("copy-github")?.addEventListener("click", async () => {
    await navigator.clipboard.writeText("https://github.com/jiee28");
});