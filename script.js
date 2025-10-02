document.addEventListener('DOMContentLoaded', () => {
  // Toggle menú en mobile
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.querySelector('.nav-menu');
  toggle.addEventListener('click', () => {
    menu.classList.toggle('active');
  });
  // Cierra menú al hacer click en link
  document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => menu.classList.remove('active'));
  });

  // Modal
  const modal = document.getElementById('modal');
  const closeBtn = document.querySelector('.modal-close');
  const razaEl = document.getElementById('modalRaza');
  const edadEl = document.getElementById('modalEdad');
  const vacunasEl = document.getElementById('modalVacunas');
  const precioEl = document.getElementById('modalPrecio');
  const cuidadosEl = document.getElementById('modalCuidados');
  const imgEl = document.getElementById('modalImg');

  let imgIndex = 0;
  let imgArray = [];

  document.querySelectorAll('.btn-ver-detalles').forEach(btn => {
    btn.addEventListener('click', () => {
      razaEl.textContent = btn.dataset.raza;
      edadEl.textContent = btn.dataset.edad;
      vacunasEl.textContent = btn.dataset.vacunas;
      precioEl.textContent = btn.dataset.precio;
      cuidadosEl.textContent = btn.dataset.cuidados;
      imgArray = btn.dataset.imgs.split(',');
      imgIndex = 0;
      imgEl.src = imgArray[imgIndex];
      modal.classList.add('active');
    });
  });

  // Cierra modal
  closeBtn.addEventListener('click', () => modal.classList.remove('active'));
  window.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('active'); });
  window.addEventListener('keydown', (e) => { if (e.key === "Escape") modal.classList.remove('active'); });

  // Slider simple con teclas
  window.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('active')) return;
    if (e.key === "ArrowRight") {
      imgIndex = (imgIndex + 1) % imgArray.length;
      imgEl.src = imgArray[imgIndex];
    }
    if (e.key === "ArrowLeft") {
      imgIndex = (imgIndex - 1 + imgArray.length) % imgArray.length;
      imgEl.src = imgArray[imgIndex];
    }
  });
  // Botones slider
const prevBtn = document.querySelector('.slider-btn.prev');
const nextBtn = document.querySelector('.slider-btn.next');

if (prevBtn && nextBtn) {
  prevBtn.addEventListener('click', () => {
    imgIndex = (imgIndex - 1 + imgArray.length) % imgArray.length;
    imgEl.src = imgArray[imgIndex];
  });
  nextBtn.addEventListener('click', () => {
    imgIndex = (imgIndex + 1) % imgArray.length;
    imgEl.src = imgArray[imgIndex];
  });
}

  // Inicia AOS
  AOS.init({ duration: 1000, once: true });
});
