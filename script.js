// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('is-open');
  navToggle.setAttribute('aria-expanded', isOpen);
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

function scrollToProject(id) {
  const project = document.getElementById(id);
  if (project) {
    project.scrollIntoView({ behavior: 'smooth', block: 'center' });
    project.style.transition = 'background-color 0.3s ease';
    project.style.backgroundColor = '#FDF6E3';
    setTimeout(() => { project.style.backgroundColor = ''; }, 1600);
  }
}

// Lightbox
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.getElementById('lightboxClose');

function openLightbox(src, alt, caption) {
  lightboxImg.src = src;
  lightboxImg.alt = alt;
  lightboxCaption.textContent = caption || '';
  lightbox.classList.add('is-open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('is-open');
  lightboxImg.src = '';
  document.body.style.overflow = '';
}

document.querySelectorAll('.zoomable').forEach(btn => {
  btn.addEventListener('click', () => {
    const img = btn.querySelector('img');
    openLightbox(img.src, img.alt, btn.dataset.caption);
  });
});

lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && lightbox.classList.contains('is-open')) closeLightbox();
});

// Leaflet map — light basemap to match the formal theme
const map = L.map('heroMap', {
  scrollWheelZoom: false,
  zoomControl: true,
  attributionControl: true
}).setView([34.52, -119.95], 9);

L.tileLayer('https://tiles.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
  attribution: '&copy; OpenStreetMap contributors &copy; CARTO',
  maxZoom: 19
}).addTo(map);

const pinIcon = L.divIcon({
  className: 'gis-pin',
  iconSize: [14, 14],
  iconAnchor: [7, 14]
});

const sites = [
  { id: 'project-transit', name: 'Transit stop ridership & land use', lat: 34.4358, lng: -119.8276 },
  { id: 'project-crime', name: 'Crime & safety infrastructure mapping', lat: 34.4133, lng: -119.8610 },
  { id: 'project-graffiti', name: 'Graffiti, zoning & land use analysis', lat: 34.4145, lng: -119.8570 },
  { id: 'project-losalamos', name: 'Transit expansion planning proposal', lat: 34.7458, lng: -120.2793 }
];

sites.forEach(site => {
  const marker = L.marker([site.lat, site.lng], { icon: pinIcon }).addTo(map);
  marker.bindPopup(`<strong>${site.name}</strong><br><a href="#" data-target="${site.id}">View case study &rarr;</a>`);
  marker.on('popupopen', () => {
    const link = document.querySelector(`.leaflet-popup-content a[data-target="${site.id}"]`);
    if (link) {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        scrollToProject(site.id);
      });
    }
  });
});

// Scroll reveal
const revealTargets = document.querySelectorAll('.project, .qual-grid, .about-block, .storymap-frame');
revealTargets.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });

revealTargets.forEach(el => observer.observe(el));

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();
