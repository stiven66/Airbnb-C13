// const viewport = document.querySelector('.carousel-viewport');
// const track = document.querySelector('.carousel-track');
// const slides = document.querySelectorAll('.atraccion-slide');
// const prevBtn = document.querySelector('.prev-btn');
// const nextBtn = document.querySelector('.next-btn');

// let currentIndex = 0;

// function updateTransform() {
//   const width = viewport.clientWidth; // ancho visible real
//   track.style.transform = `translateX(-${currentIndex * width}px)`;
// }

// function showSlide(index) {
//   if (index < 0) index = slides.length - 1;
//   if (index >= slides.length) index = 0;
//   currentIndex = index;
//   updateTransform();
// }

// prevBtn.addEventListener('click', () => showSlide(currentIndex - 1));
// nextBtn.addEventListener('click', () => showSlide(currentIndex + 1));

// // Autoplay
// const interval = setInterval(() => showSlide(currentIndex + 1), 5000);

// // Recalcular al redimensionar
// window.addEventListener('resize', updateTransform);

// // Inicializar
// updateTransform();


function initCarousel(viewportSelector, prevSelector, nextSelector, intervalTime = 5000) {
  const viewport = document.querySelector(viewportSelector);
  const track = viewport.querySelector('.carousel-track');
  const slides = track.querySelectorAll(':scope > *');
  const prevBtn = document.querySelector(prevSelector);
  const nextBtn = document.querySelector(nextSelector);

  let currentIndex = 0;

  function updateTransform() {
    const width = viewport.clientWidth;
    track.style.transform = `translateX(-${currentIndex * width}px)`;
  }

  function showSlide(index) {
    if (index < 0) index = slides.length - 1;
    if (index >= slides.length) index = 0;
    currentIndex = index;
    updateTransform();
  }

  prevBtn.addEventListener('click', () => showSlide(currentIndex - 1));
  nextBtn.addEventListener('click', () => showSlide(currentIndex + 1));

  setInterval(() => showSlide(currentIndex + 1), intervalTime);
  window.addEventListener('resize', updateTransform);

  updateTransform();
}

// Inicializa ambos carruseles
initCarousel('.atracciones .carousel-viewport', '.atracciones .prev-btn', '.atracciones .next-btn');
initCarousel('#inicio .carousel-viewport', '#inicio .prev-btn', '#inicio .next-btn');
