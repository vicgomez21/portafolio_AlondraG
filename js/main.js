// Navegación móvil, animación de entrada y galería de detalles.
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#main-nav');
toggle?.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') !== 'true';
  toggle.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
  toggle.querySelector('.sr-only').textContent = open ? 'Cerrar menú' : 'Abrir menú';
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle?.setAttribute('aria-expanded', 'false');
  if (toggle) toggle.querySelector('.sr-only').textContent = 'Abrir menú';
}));

const projectDetails = {
  rorros: { category: 'Rediseño · Identidad de marca', title: 'Café Rorro’s', description: 'Renovar la imagen de Café Rorro’s conservando la trayectoria y esencia de una marca con historia desde 1991. La propuesta combina un logotipo versátil, tonalidades azules y un sistema gráfico aplicado en tazas y calcomanías.' },
  arena: { category: 'Diseño publicitario', title: 'Arena Coliseo', description: 'Piezas publicitarias para promover los eventos de una empresa guatemalteca de lucha libre. La gráfica toma referencias de las máscaras, utiliza contrastes intensos e incorpora códigos QR que conectan el material impreso con sus canales digitales.' },
  waka: { category: 'Branding e identidad visual', title: 'Reserva Natural Wak’a', description: 'Identidad visual para una reserva dedicada a conservar especies silvestres en peligro de extinción en Guatemala. El lenguaje visual conecta naturaleza y comunidad mediante formas orgánicas, color vibrante e ilustraciones inspiradas en la fauna local.' },
  bershka: { category: 'Rebranding · Urban & Clean', title: 'Bershka', description: 'Propuesta universitaria de rebranding que explora una comunicación juvenil y urbana con un imagotipo geométrico, una paleta monocromática y aplicaciones minimalistas para stickers y publicaciones de Instagram.' },
  encuentro: { category: 'Identidad visual', title: 'VI Encuentro Académico', description: 'Sistema visual para el evento de la Facultad de Arquitectura y Diseño de la Universidad Da Vinci de Guatemala. Bajo el concepto «Contar desde la forma» y el tagline «Todo comienza con una forma», combina geometría, formas orgánicas, degradados y tipografía.' }
};
const dialog = document.querySelector('.project-dialog');
document.querySelectorAll('[data-project]').forEach(button => button.addEventListener('click', () => {
  const project = projectDetails[button.dataset.project];
  if (!project || !dialog) return;
  document.querySelector('#dialog-category').textContent = project.category;
  document.querySelector('#dialog-title').textContent = project.title;
  document.querySelector('#dialog-description').textContent = project.description;
  document.querySelector('.dialog-gallery').innerHTML = '<div>Espacio para imagen 01<br><small>Agregar pieza gráfica</small></div><div>Espacio para imagen 02<br><small>Agregar aplicación o mockup</small></div><div>Espacio para imagen 03<br><small>Agregar detalle del proyecto</small></div>';
  dialog.showModal();
}));
document.querySelector('.dialog-close')?.addEventListener('click', () => dialog.close());
dialog?.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
dialog?.addEventListener('keydown', event => { if (event.key === 'Escape') dialog.close(); });

// Los bloques aparecen suavemente al entrar en pantalla; el contenido sigue disponible sin JS.
const revealItems = document.querySelectorAll('.about-grid, .journey-card, .skills-row, .project-layout, .contact-content');
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
  }), { threshold: 0.12 });
  revealItems.forEach(item => { item.classList.add('reveal'); observer.observe(item); });
}

document.querySelector('#year').textContent = new Date().getFullYear();
