// JavaScript Document

/*

TemplateMo 600 Prism Flux

https://templatemo.com/tm-600-prism-flux

*/


// Portfolio data for carousel

const portfolioData = [
    { id: 1, location: 'Malacca' },
    { id: 2, location: 'Kuala Lumpur' },
    { id: 3, location: 'Singapore' }
];

const skillsData = [
    { name: 'Soto lamongan', icon: 'images/bahan foto/1.png', level: 85, category: 'main', description: 'Soto ayam khas Lamongan dengan kuah kuning kaya rempah yang gurih, disajikan lengkap dengan taburan koya renyah yang khas.' },
    { name: 'Nasi Goreng Komplit', icon: 'images/bahan foto/2.png', level: 95, category: 'main', description: 'Nasi goreng legendaris dengan bumbu rempah pilihan khas Nusantara, dilengkapi dengan telur, suwiran ayam, bakso, dan kerupuk renyah.' },
    { name: 'Mie Nyemek Asli Jawir', icon: 'images/bahan foto/3.png', level: 95, category: 'main', description: 'Mie kuning gurih yang dimasak dengan kuah kental berbumbu medok, sayuran segar, telur, dan taburan bawang goreng asli.' },
    { name: 'Grill Chicken steak', icon: 'images/bahan foto/4.png', level: 95, category: 'main', description: 'Daging ayam pilihan yang dipanggang sempurna hingga juicy, disajikan bersama sayuran, kentang, dan siraman saus barbekyu yang lezat.' },
    { name: 'Tahu Nagih', icon: 'images/bahan foto/1.1.png', level: 90, category: 'snack', description: 'Tahu goreng krispi yang dibumbui dengan racikan cabai garam pedas gurih rahasia, dijamin bikin ketagihan di setiap gigitan.' },
    { name: 'Tahu Kemul', icon: 'images/bahan foto/2.1.png', level: 90, category: 'snack', description: 'Tahu putih lembut yang dibalut adonan tepung berbumbu ketumbar dan daun kucai tebal, digoreng garing hangat-hangat.' },
    { name: 'Tahu walik', icon: 'images/bahan foto/3.1.png', level: 90, category: 'snack', description: 'Tahu goreng khas yang dibalik luar-dalam, diisi dengan adonan bakso ayam gurih nan kenyal, lalu digoreng hingga super renyah.' },
    { name: 'Cheese Roll', icon: 'images/bahan foto/4.1.png', level: 90, category: 'snack', description: 'Snack manis-gurih berupa keju premium yang dibalut kulit lumpia tipis, digoreng kering dan diberi siraman susu kental manis.' },
    { name: 'Es Jeruk', icon: 'images/bahan foto/drink/1.png', level: 92, category: 'drink', description: 'Minuman klasik penyegar dahaga yang dibuat murni dari perasan jeruk lokal segar pilihan dan sirup gula asli.' },
    { name: 'Pink lava', icon: 'images/bahan foto/drink/2.png', level: 92, category: 'drink', description: 'Minuman manis nan lembut dengan perpaduan estetik dari sirup cocopandan khas, susu segar, dan krimer yang super creamy.' },
    { name: 'Chocolate Milk ', icon: 'images/bahan foto/drink/3.png', level: 92, category: 'drink', description: 'Susu sapi segar bertekstur tebal yang dipadukan dengan cokelat premium melimpah, menyajikan rasa manis legit yang pas di tenggorokan.' },
    { name: 'Strawberry tea', icon: 'images/bahan foto/drink/4.png', level: 92, category: 'drink', description: 'Kombinasi seduhan teh hitam berkualitas dengan kesegaran ekstrak buah stroberi alami yang memberikan sensasi manis asam menyegarkan.' },
    { name: 'Klepon asli ngawi', icon: 'images/bahan foto/dessert/Klepon_trad.png', level: 78, category: 'dessert', description: 'Kue tradisional berbentuk bulat kenyal dari tepung ketan pandan, berisi gula merah cair asli yang akan meletus gurih saat digigit.' },
    { name: 'Choco Tiramizu', icon: 'images/bahan foto/dessert/choco_tiramizu.png', level: 78, category: 'dessert', description: 'Dessert modern berlapis dengan krim keju lembut, biskuit yang direndam kopi beraroma elegan, dan taburan bubuk cokelat pekat.' },
    { name: 'Ice Cream Bowl', icon: 'images/bahan foto/Brownie.png', level: 78, category: 'dessert', description: 'Kombinasi es krim lembut berbagai varian rasa dalam satu mangkuk penuh, lengkap dengan siraman saus manis dan aneka topping seru.' },
    { name: 'Brownie Sundae', icon: 'images/bahan foto/dessert/choco.png', level: 78, category: 'dessert', description: 'Potongan kue brownies cokelat panggang padat (fudge) yang disajikan hangat bersama satu skop es krim vanilla lembut di atasnya.' }
];

// Scroll to section function
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    const header = document.getElementById('header');
    if (section && header) {
        const headerHeight = header.offsetHeight;
        const targetPosition = section.offsetTop - headerHeight;
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
}

// Initialize particles for philosophy section
function initParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;
    const particleCount = 15;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 20 + 's';
        particle.style.animationDuration = (18 + Math.random() * 8) + 's';
        particlesContainer.appendChild(particle);
    }
}

// Initialize carousel
const carouselItems = document.querySelectorAll('.carousel-item');
let currentIndex = 0;
const indicatorsContainer = document.getElementById('indicators');

function initCarousel() {
    if (!indicatorsContainer || carouselItems.length === 0) return;
    
    indicatorsContainer.innerHTML = ''; 
    carouselItems.forEach((item, index) => {
        const indicator = document.createElement('div');
        indicator.className = 'indicator';
        if (index === 0) indicator.classList.add('active');
        indicator.dataset.index = index;
        indicator.addEventListener('click', () => goToSlide(index));
        indicatorsContainer.appendChild(indicator);
    });

    updateCarousel();
}

// Update carousel items view
function updateCarousel() {
    if (carouselItems.length === 0) return;

    carouselItems.forEach((item, index) => {
        item.classList.remove('active', 'prev', 'next', 'hidden-left', 'hidden-right');

        if (index === currentIndex) {
            item.classList.add('active');
        } else if (index < currentIndex) {
            item.classList.add('hidden-left');
        } else {
            item.classList.add('hidden-right');
        }
    });

    const indicators = document.querySelectorAll('.indicator');
    indicators.forEach((indicator, index) => {
        indicator.classList.toggle('active', index === currentIndex);
    });
}

function nextSlide() {
    if (carouselItems.length === 0) return;
    currentIndex = (currentIndex + 1) % carouselItems.length;
    updateCarousel();
}

function prevSlide() {
    if (carouselItems.length === 0) return;
    currentIndex = (currentIndex - 1 + carouselItems.length) % carouselItems.length;
    updateCarousel();
}

function goToSlide(index) {
    currentIndex = index;
    updateCarousel();
}

// Initialize hexagonal skills grid
function initSkillsGrid() {
    const skillsGrid = document.getElementById('skillsGrid');
    const categoryTabs = document.querySelectorAll('.category-tab');

    if (!skillsGrid) return;

    const skillPopup = document.getElementById('skillPopup');
    const closePopupBtn = document.getElementById('closeSkillPopup');
    const popupIcon = document.getElementById('popupIcon');
    const popupTitle = document.getElementById('popupTitle');
    const popupDescription = document.getElementById('popupDescription');

    if (skillPopup && closePopupBtn) {
        function closePopup() {
            skillPopup.classList.remove('active');
        }
        closePopupBtn.addEventListener('click', closePopup);
        skillPopup.addEventListener('click', (e) => {
            if (e.target === skillPopup) closePopup();
        });
    }

    function displaySkills(category = 'all') {
        skillsGrid.innerHTML = '';

        const filteredSkills = category === 'all'
            ? skillsData
            : skillsData.filter(skill => skill.category === category);

        filteredSkills.forEach((skill, index) => {
            const hexagon = document.createElement('div');
            hexagon.className = 'skill-hexagon';
            hexagon.style.animationDelay = `${index * 0.1}s`;

            hexagon.innerHTML = `
                <div class="hexagon-inner">
                    <div class="hexagon-content">
                        <div class="skill-icon-hex">
                            <img src="${skill.icon}" alt="${skill.name}" class="skill-img-hex">
                        </div>
                        <div class="skill-name-hex">${skill.name}</div>
                        <div class="skill-level">
                            <div class="skill-level-fill" style="width: ${skill.level}%"></div>
                        </div>
                        <div class="skill-percentage-hex">${skill.level}%</div>
                    </div>
                </div>
            `;

            hexagon.addEventListener('click', () => {
                if (skillPopup) {
                    popupIcon.innerHTML = `<img src="${skill.icon}" alt="${skill.name}" class="popup-img">`;
                    popupTitle.textContent = skill.name;
                    popupDescription.textContent = skill.description || 'Deskripsi belum tersedia.';
                    skillPopup.classList.add('active');
                } else {
                    console.warn("Popup HTML tidak ditemukan, tidak bisa memunculkan deskripsi.");
                }
            });

            skillsGrid.appendChild(hexagon);
        });
    }

    categoryTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            categoryTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            displaySkills(tab.dataset.category);
        });
    });

    displaySkills();
}

document.addEventListener('DOMContentLoaded', () => {
    initCarousel();
    initSkillsGrid();
    initParticles();

    const nextBtn = document.getElementById('nextBtn');
    const prevBtn = document.getElementById('prevBtn');
    if (nextBtn) nextBtn.addEventListener('click', nextSlide);
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);

    // Auto-rotate carousel
    setInterval(nextSlide, 5000);

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') prevSlide();
        if (e.key === 'ArrowRight') nextSlide();
    });

    // Mobile menu toggle
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });
    }

    // Header scroll effect
    const header = document.getElementById('header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }

    // Smooth scrolling and active navigation
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);

            if (targetSection) {
                const headerHeight = header ? header.offsetHeight : 0;
                const targetPosition = targetSection.offsetTop - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });

                if (navMenu && menuToggle) {
                    navMenu.classList.remove('active');
                    menuToggle.classList.remove('active');
                }
            }
        });
    });

    // Update active navigation on scroll
    function updateActiveNav() {
        const scrollPosition = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    const href = link.getAttribute('href').substring(1);
                    if (href === sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', updateActiveNav);

    // Animated counter for stats
    function animateCounter(element) {
        const target = parseInt(element.dataset.target);
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        const counter = setInterval(() => {
            current += step;
            if (current >= target) {
                element.textContent = target;
                clearInterval(counter);
            } else {
                element.textContent = Math.floor(current);
            }
        }, 16);
    }

    // Intersection Observer for stats animation
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statNumbers = entry.target.querySelectorAll('.stat-number');
                statNumbers.forEach(number => {
                    if (!number.classList.contains('animated')) {
                        number.classList.add('animated');
                        animateCounter(number);
                    }
                });
            }
        });
    }, observerOptions);

    const statsSection = document.querySelector('.stats-section');
    if (statsSection) {
        observer.observe(statsSection);
    }

    // Form submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData);
            alert(`Thank you ${data.name}! Your message has been transmitted successfully. We'll respond within 24 hours.`);
            contactForm.reset();
        });
    }
});

// Update carousel on window resize
let resizeTimeout;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        updateCarousel();
    }, 250);
});

// Loading screen closer
window.addEventListener('load', () => {
    setTimeout(() => {
        const loader = document.getElementById('loader');
        if (loader) loader.classList.add('hidden');
    }, 1500);
});

document.addEventListener('DOMContentLoaded', () => {
    initSkillsGrid();
});
document.addEventListener('DOMContentLoaded', () => {
    const dropdownBtn = document.getElementById('menuDropdownBtn');
    const dropdownMenu = document.getElementById('menuDropdownMenu');

    if (dropdownBtn && dropdownMenu) {
        dropdownBtn.addEventListener('click', (e) => {
            e.stopPropagation(); 
            dropdownMenu.classList.toggle('show'); 
        });

        document.addEventListener('click', (e) => {
            if (!dropdownBtn.contains(e.target) && !dropdownMenu.contains(e.target)) {
                dropdownMenu.classList.remove('show');
            }
        });
    }

    const subLinks = document.querySelectorAll('.sub-link');
    subLinks.forEach(link => {
        link.addEventListener('click', function() {
            const filterValue = this.getAttribute('data-filter');
            const targetTab = document.querySelector(`.category-tab[data-category="${filterValue}"]`);
            if (targetTab) {
                targetTab.click();
            }
            if (dropdownMenu) dropdownMenu.classList.remove('show');
        });
    });
});
// Add parallax effect to hero section
/*window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallax = document.querySelector('.hero');
    if (parallax) {
        parallax.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});*/