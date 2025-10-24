// ===================================
// NAVIGATION
// ===================================

const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

// Toggle menu mobile
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Fermer le menu au clic sur un lien
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Navbar au scroll
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    // Fond transparent en haut de page
    if (currentScroll <= 100) {
        navbar.classList.add('transparent');
    } else {
        navbar.classList.remove('transparent');
    }

    lastScroll = currentScroll;
});

// ===================================
// SMOOTH SCROLL
// ===================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===================================
// ANIMATIONS AU SCROLL (AOS)
// ===================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('aos-animate');
        }
    });
}, observerOptions);

// Observer tous les éléments avec data-aos
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('[data-aos]');
    animatedElements.forEach(el => observer.observe(el));
});

// ===================================
// FORMULAIRE DE CONTACT
// ===================================

const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Récupération des données
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);

        // Simulation d'envoi (à remplacer par un vrai backend)
        console.log('Données du formulaire:', data);

        // Animation de succès
        showNotification('Votre demande a été envoyée avec succès ! Nous vous répondrons dans les 24h.', 'success');

        // Reset du formulaire
        contactForm.reset();
    });
}

// ===================================
// VALIDATION DATES
// ===================================

const checkinInput = document.getElementById('checkin');
const checkoutInput = document.getElementById('checkout');

if (checkinInput && checkoutInput) {
    // Date minimale = aujourd'hui
    const today = new Date().toISOString().split('T')[0];
    checkinInput.setAttribute('min', today);
    checkoutInput.setAttribute('min', today);

    // Le checkout doit être après le checkin
    checkinInput.addEventListener('change', () => {
        const checkinDate = new Date(checkinInput.value);
        const minCheckout = new Date(checkinDate);
        minCheckout.setDate(minCheckout.getDate() + 1);
        checkoutInput.setAttribute('min', minCheckout.toISOString().split('T')[0]);

        // Si checkout est avant checkin, le réinitialiser
        if (checkoutInput.value && new Date(checkoutInput.value) <= checkinDate) {
            checkoutInput.value = '';
        }
    });
}

// ===================================
// SYSTÈME DE NOTIFICATIONS
// ===================================

function showNotification(message, type = 'info') {
    // Créer l'élément notification
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-icon">${type === 'success' ? '✓' : 'ℹ'}</span>
            <p>${message}</p>
        </div>
    `;

    // Ajouter les styles inline
    Object.assign(notification.style, {
        position: 'fixed',
        top: '100px',
        right: '20px',
        padding: '1rem 1.5rem',
        backgroundColor: type === 'success' ? '#8B9556' : '#D4A574',
        color: 'white',
        borderRadius: '10px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
        zIndex: '10000',
        animation: 'slideInRight 0.5s ease',
        maxWidth: '400px'
    });

    document.body.appendChild(notification);

    // Retirer après 5 secondes
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.5s ease';
        setTimeout(() => {
            notification.remove();
        }, 500);
    }, 5000);
}

// Ajouter les animations pour les notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }

    .notification-content {
        display: flex;
        align-items: center;
        gap: 1rem;
    }

    .notification-icon {
        font-size: 1.5rem;
        font-weight: bold;
    }

    .notification-content p {
        margin: 0;
        font-size: 0.95rem;
        line-height: 1.5;
    }
`;
document.head.appendChild(style);

// ===================================
// NEWSLETTER FORM
// ===================================

const newsletterForm = document.querySelector('.newsletter-form');

if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = e.target.querySelector('input[type="email"]').value;

        console.log('Inscription newsletter:', email);
        showNotification('Merci pour votre inscription ! Vous recevrez nos actualités prochainement.', 'success');

        e.target.reset();
    });
}

// ===================================
// CALCUL AUTOMATIQUE DU PRIX
// ===================================

function calculateStayPrice() {
    const checkin = checkinInput?.value;
    const checkout = checkoutInput?.value;
    const accommodation = document.getElementById('accommodation')?.value;

    if (!checkin || !checkout || !accommodation) return;

    const checkinDate = new Date(checkin);
    const checkoutDate = new Date(checkout);
    const nights = Math.ceil((checkoutDate - checkinDate) / (1000 * 60 * 60 * 24));

    if (nights <= 0) return;

    // Prix par nuit selon le type
    const prices = {
        'suite': 180,
        'bungalow': 150,
        'villa': 450
    };

    const pricePerNight = prices[accommodation] || 0;
    const totalPrice = nights * pricePerNight;

    // Afficher le prix estimé
    let priceDisplay = document.getElementById('priceDisplay');
    if (!priceDisplay) {
        priceDisplay = document.createElement('div');
        priceDisplay.id = 'priceDisplay';
        priceDisplay.style.cssText = `
            margin-top: 1rem;
            padding: 1rem;
            background-color: #E8DCC4;
            border-radius: 8px;
            text-align: center;
            font-weight: 600;
        `;
        contactForm.insertBefore(priceDisplay, contactForm.querySelector('button'));
    }

    priceDisplay.innerHTML = `
        <span style="font-size: 0.9rem; color: #8A8375;">Prix estimé pour ${nights} nuit${nights > 1 ? 's' : ''}</span><br>
        <span style="font-size: 1.8rem; color: #D4A574; font-family: 'Cormorant Garamond', serif;">${totalPrice}€</span>
    `;
}

// Écouter les changements pour calculer le prix
if (checkinInput && checkoutInput) {
    checkinInput.addEventListener('change', calculateStayPrice);
    checkoutInput.addEventListener('change', calculateStayPrice);
    document.getElementById('accommodation')?.addEventListener('change', calculateStayPrice);
}

// ===================================
// LAZY LOADING POUR LES IMAGES
// ===================================

if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ===================================
// EASTER EGG - CLIC SUR LE LOGO
// ===================================

let logoClickCount = 0;
const logo = document.querySelector('.logo');

if (logo) {
    logo.addEventListener('click', () => {
        logoClickCount++;

        if (logoClickCount === 5) {
            showNotification('Le soleil se lève toujours sur la vallée de l\'Ourika ! 🌄', 'success');
            logoClickCount = 0;

            // Animation spéciale
            logo.style.animation = 'spin 1s ease';
            setTimeout(() => {
                logo.style.animation = '';
            }, 1000);
        }
    });
}

// Animation spin pour l'easter egg
const spinStyle = document.createElement('style');
spinStyle.textContent = `
    @keyframes spin {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
    }
`;
document.head.appendChild(spinStyle);

// ===================================
// STATS COUNTER ANIMATION
// ===================================

function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// Observer les stats pour les animer au scroll
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
            entry.target.classList.add('animated');
            const statNumber = entry.target.querySelector('.stat-number');
            const targetText = statNumber.textContent;

            // Extraire le nombre si c'est un nombre
            if (!isNaN(targetText)) {
                animateCounter(statNumber, parseInt(targetText));
            }
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat').forEach(stat => {
    statsObserver.observe(stat);
});

// ===================================
// PARALLAX EFFECT SUR LE HERO
// ===================================

const hero = document.querySelector('.hero');
if (hero) {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxSpeed = 0.5;
        hero.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
    });
}

// ===================================
// INITIALISATION
// ===================================

console.log('%c🌅 Sun Rise - Vallée de l\'Ourika', 'font-size: 20px; color: #D4A574; font-weight: bold;');
console.log('%cBienvenue sur notre site ! Pour toute question, contactez-nous.', 'color: #8B9556;');

// Message de bienvenue après le chargement
window.addEventListener('load', () => {
    console.log('✓ Site chargé avec succès');

    // Petit délai avant d'afficher les animations
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 100);
});
