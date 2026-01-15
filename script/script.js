// Menu Mobile
const menuBtn = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');

menuBtn.addEventListener('click', () => {
    menuBtn.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Fecha menu ao clicar em link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        menuBtn.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// Configurações do Slider
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
let slideInterval; // Variável para armazenar o timer

// Função para iniciar ou reiniciar o temporizador
function startTimer() {
    // Limpa o timer atual se ele existir
    clearInterval(slideInterval);
    
    // Inicia um novo timer de 5 segundos
    slideInterval = setInterval(() => {
        changeSlide(1);
    }, 5000);
}

function changeSlide(n) {
    currentSlide = (currentSlide + n + slides.length) % slides.length;
    document.querySelector('.slides').style.transform = `translateX(${-currentSlide * 100}%)`;
    
    // IMPORTANTE: Reinicia o timer toda vez que o slide muda
    // Isso garante que o tempo conte do zero após o clique
    startTimer();
}

// Inicia o carrossel pela primeira vez
startTimer();