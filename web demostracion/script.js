/**
 * Script para navegación interactiva y efectos visuales
 */

// 1. Scroll suave para los enlaces del menú
document.querySelectorAll('.nav-links a, .btn-main').forEach(link => {
    link.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        
        if (targetId.startsWith('#')) {
            e.preventDefault();
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 70, // Espacio para el menú fijo
                    behavior: 'smooth'
                });
            }
        }
    });
});

// 2. Efecto de barra de navegación activa al hacer scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.padding = '10px 8%';
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
    } else {
        navbar.style.padding = '20px 8%';
        navbar.style.background = '#ffffff';
    }
});

console.log("Sistema de Información Nutricional v1.0 - Académico");