script.js
// DOM references
const gallery = document.getElementById('gallery');
const imgs = Array.from(gallery.querySelectorAll('img'));
const filters = document.querySelectorAll('.filters button');

const lightbox = document.getElementById('lightbox');
const lbImage = document.getElementById('lbImage');
const lbCaption = document.getElementById('lbCaption');
const lbClose = document.getElementById('lbClose');
const lbPrev = document.getElementById('lbPrev');
const lbNext = document.getElementById('lbNext');
const imageEffect = document.getElementById('imageEffect');
const lbFilterDefault = document.getElementById('lbFilterDefault');

let currentIndex = 0;
let visibleImages = imgs.slice(); // images currently visible after filtering

// Helper to open lightbox for index in visibleImages
function openLightboxByVisibleIndex(vIndex){
currentIndex = vIndex;
const el = visibleImages[currentIndex];
lbImage.src = el.src;
lbImage.alt = el.alt;
lbCaption.textContent = el.alt;
lbImage.style.filter = imageEffect.value;
lightbox.setAttribute('aria-hidden', 'false');
document.body.style.overflow = 'hidden';
// focus for accessibility
lbClose.focus();
}

// Map click on thumbnail to index in visibleImages
gallery.addEventListener('click', (e) => {
if(e.target && e.target.tagName === 'IMG'){
const clicked = e.target;
const vIndex = visibleImages.indexOf(clicked);
if(vIndex !== -1) openLightboxByVisibleIndex(vIndex);
} });

// Close lightbox
lbClose.addEventListener('click', () => {
lightbox.setAttribute('aria-hidden','true');
document.body.style.overflow = '';
});

// Close on ESC and keyboard navigation
document.addEventListener('keydown', (e) => {
if(lightbox.getAttribute('aria-hidden') === 'false'){
if(e.key === 'Escape') { lbClose.click(); }
if(e.key === 'ArrowLeft') { prevImage(); }
if(e.key === 'ArrowRight') { nextImage(); }
} });

// Prev / Next logic
function prevImage(){
if(visibleImages.length === 0) return;
currentIndex = (currentIndex - 1 + visibleImages.length) % visibleImages.length;
updateLightboxImage();
}
function nextImage(){
if(visibleImages.length === 0) return;
currentIndex = (currentIndex + 1) % visibleImages.length;
updateLightboxImage();
}
function updateLightboxImage(){
const el = visibleImages[currentIndex];
lbImage.src = el.src;
lbImage.alt = el.alt;
lbCaption.textContent = el.alt;
lbImage.style.filter = imageEffect.value;
}
lbPrev.addEventListener('click', prevImage);
lbNext.addEventListener('click', nextImage);

// Click outside image to close
lightbox.addEventListener('click', (e) => {
if(e.target === lightbox) lbClose.click();
});

// Filter buttons (category filtering)
filters.forEach(btn=>{
btn.addEventListener('click', () => {
filters.forEach(b=>b.classList.remove('active'));
btn.classList.add('active');
const cat = btn.dataset.filter;
applyFilter(cat);
});
});

function applyFilter(category){
if(category === 'all'){
imgs.forEach(i => i.classList.remove('hidden'));
} else {
imgs.forEach(i => {
const c = i.dataset.category || '';
if(c === category) i.classList.remove('hidden');
else i.classList.add('hidden');
});
} // rebuild visibleImages
visibleImages = imgs.filter(i => !i.classList.contains('hidden'));
// re-index data-index optionally (not required)
visibleImages.forEach((el, idx) => el.dataset.index = idx);
}

// Image effect select inside lightbox
imageEffect.addEventListener('change', () => {
lbImage.style.filter = imageEffect.value;
});
// A small toggle/reset for filter (examples)
lbFilterDefault.addEventListener('click', () => {
imageEffect.value = 'none';
lbImage.style.filter = 'none';
});

// Touch swipe support for mobile (basic)
let startX = 0;
lbImage.addEventListener('touchstart', (e)=> startX = e.touches.clientX);
lbImage.addEventListener('touchend', (e)=>{
const dx = (e.changedTouches.clientX - startX);
if(Math.abs(dx) > 40){
if(dx < 0) nextImage(); else prevImage();
} });

// Initialize visible images
applyFilter('all');