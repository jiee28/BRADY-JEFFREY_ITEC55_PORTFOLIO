const pages = [...document.querySelectorAll('.page')];
const links = [...document.querySelectorAll('.navbar a')];
const navbar = document.querySelector('.navbar');
const navPill = navbar ? navbar.querySelector('.nav-pill') : null;
const prevButton = document.getElementById('prev-page');
const nextButton = document.getElementById('next-page');

let current = 0; // page endex

function syncNavPill(animateStretch = true) {
    if (!navbar || !navPill) return;

    const activeLink = links[current] || navbar.querySelector('a.active');
    if (!activeLink) return;

    const targetLeft = activeLink.offsetLeft;
    const targetWidth = activeLink.offsetWidth;
    const targetTop = activeLink.offsetTop + (activeLink.offsetHeight - navPill.offsetHeight) / 2;

    const prevLeft = parseFloat(navPill.dataset.x ?? targetLeft);
    const distance = Math.abs(targetLeft - prevLeft);
    const stretch = animateStretch ? Math.min(1.35, 1 + distance / 380) : 1;

    navPill.style.transition = 'none';
    navPill.style.width = `${targetWidth}px`;
    navPill.style.transform = `translate3d(${prevLeft}px, ${targetTop}px, 0) scaleX(${stretch.toFixed(3)})`;
    navPill.getBoundingClientRect();
    navPill.style.transition = '';
    navPill.style.transform = `translate3d(${targetLeft}px, ${targetTop}px, 0) scaleX(1)`;
    navPill.dataset.x = String(targetLeft);
}

function showPage(index) {
    current = index;

    // Show only the chosen page
    pages.forEach((page, i) => page.classList.toggle('active', i === index));
    links.forEach((link, i) => link.classList.toggle('active', i === index));

    // taga disable ng arrows
    prevButton.disabled = index === 0;
    nextButton.disabled = index === pages.length - 1;

    window.scrollTo(0, 0);
    syncNavPill(true);
}

function showPageFromHash() {
    const index = pages.findIndex(page => page.id === location.hash.slice(1));
    showPage(index === -1 ? 0 : index); // unknown hash -> home
}

window.addEventListener('hashchange', showPageFromHash);
window.addEventListener('resize', () => {
    requestAnimationFrame(() => syncNavPill(false));
});

// Arrow button
prevButton.addEventListener('click', () => { location.hash = pages[current - 1].id; });
nextButton.addEventListener('click', () => { location.hash = pages[current + 1].id; });
document.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' && current > 0) prevButton.click();
    if (event.key === 'ArrowRight' && current < pages.length - 1) nextButton.click();
});

showPageFromHash(); // run once when the site opens

const ICON_URL = 'https://unpkg.com/pixelarticons@2.4.2/svg/';

// Backup icon
const backupIcons = {
    html: '<path d="M4 3h16l-1.5 16L12 21l-6.5-2L4 3zm4 4 .5 4h7l-.3 2H9l.3 2 2.7.8 2.7-.8.2-1.5h2l-.5 3-4.4 1.4L7.6 17 7 12h8.3l.2-2H6.8l-.5-3H8z"/>',
    css: '<path d="M12 2 3 6v6c0 5 3.8 8.5 9 10 5.2-1.5 9-5 9-10V6l-9-4zm0 3 6 2.7V12c0 3.5-2.4 6.2-6 7.5-3.6-1.3-6-4-6-7.5V7.7L12 5zM8 9h8v2H8zm1 4h6v2H9z"/>',
    facebook: '<path d="M13 21v-8h3l.5-3H13V8c0-.9.3-1.5 1.6-1.5h2V3.8c-.4-.1-1.5-.2-2.8-.2-2.8 0-4.7 1.7-4.7 4.8V10H6v3h3v8h4z"/>',
    github: '<path d="M12 2a10 10 0 0 0-3.2 19.5v-2.1c-2.6.6-3.2-1.1-3.2-1.1-.4-1-1-1.3-1-1.3-.8-.5.1-.5.1-.5.9.1 1.4.9 1.4.9.8 1.4 2.1 1 2.7.8.1-.6.3-1 .6-1.2-2.1-.2-4.3-1-4.3-4.7 0-1 .4-1.9 1-2.5-.1-.3-.4-1.2.1-2.5 0 0 .8-.3 2.6 1a9 9 0 0 1 4.7 0c1.8-1.3 2.6-1 2.6-1 .5 1.3.2 2.2.1 2.5.7.6 1 1.5 1 2.5 0 3.7-2.2 4.5-4.3 4.7.3.3.6.8.6 1.6v2.9A10 10 0 0 0 12 2z"/>',
    'external-link': '<path d="M14 3h7v7h-2V6.4l-8.3 8.3-1.4-1.4L17.6 5H14V3zM5 5h6v2H5v12h12v-6h2v8H3V5h2z"/>'
};

function makeBackupImage(name) {
    const shape = backupIcons[name] || '<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"/>';
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">${shape}</svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

function showIcon(icon, image) {
    icon.style.setProperty('--pixel-icon', image);
    icon.classList.add('icon-ready'); 
}

document.querySelectorAll('[data-icon]').forEach(icon => {
    const name = icon.dataset.icon;
    const url = ICON_URL + name + '.svg';
    const test = new Image();
    test.onload = () => showIcon(icon, `url("${url}")`);
    test.onerror = () => showIcon(icon, makeBackupImage(name));
    test.src = url;
});