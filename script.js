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

// Project accordion
document.querySelectorAll('.project-head').forEach(head => {
  head.addEventListener('click', () => {
    const project = head.closest('.project');
    const isOpen = project.classList.contains('is-open');

    document.querySelectorAll('.project').forEach(p => {
      p.classList.remove('is-open');
      p.querySelector('.project-head').setAttribute('aria-expanded', 'false');
    });

    if (!isOpen) {
      project.classList.add('is-open');
      head.setAttribute('aria-expanded', 'true');
    }
  });
});

function openProject(id) {
  document.querySelectorAll('.project').forEach(p => {
    p.classList.remove('is-open');
    p.querySelector('.project-head').setAttribute('aria-expanded', 'false');
  });
  const project = document.getElementById(id);
  if (project) {
    project.classList.add('is-open');
    project.querySelector('.project-head').setAttribute('aria-expanded', 'true');
    project.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}

// Leaflet map
const map = L.map('heroMap', {
  scrollWheelZoom: false,
  zoomControl: true,
  attributionControl: true
}).setView([34.52, -119.95], 9);

L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_matter/{z}/{x}/{y}{r}.png', {
  attribution: '&copy; OpenStreetMap contributors &copy; CARTO',
  maxZoom: 19
}).addTo(map);

const pinIcon = L.divIcon({
  className: 'gis-pin',
  iconSize: [16, 16],
  iconAnchor: [8, 16]
});

const sites = [
  { id: 'project-transit', name: 'Transit stop ridership & land use', lat: 34.4358, lng: -119.8276 },
  { id: 'project-crime', name: 'Crime & safety infrastructure mapping', lat: 34.4133, lng: -119.8610 },
  { id: 'project-graffiti', name: 'Graffiti, zoning & land use analysis', lat: 34.4145, lng: -119.8570 },
  { id: 'project-losalamos', name: 'Transit expansion planning proposal', lat: 34.7458, lng: -120.2793 }
];

sites.forEach(site => {
  const marker = L.marker([site.lat, site.lng], { icon: pinIcon }).addTo(map);
  marker.bindPopup(`<strong>${site.name}</strong><br><a href="#" data-target="${site.id}">View project &rarr;</a>`);
  marker.on('popupopen', () => {
    const link = document.querySelector(`.leaflet-popup-content a[data-target="${site.id}"]`);
    if (link) {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        openProject(site.id);
      });
    }
  });
});

// Scroll reveal
const revealTargets = document.querySelectorAll('.project, .legend-grid, .about-block, .storymap-frame');
revealTargets.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

revealTargets.forEach(el => observer.observe(el));

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();
