
document.addEventListener('DOMContentLoaded', () => {
    
    // HELPER: Safe Selection (Prevents Crashes)
   
    const $ = (id) => document.getElementById(id);

    // 1. PARTICLES (Only runs if element exists)
   
    function initParticles() {
        const particlesContainer = $('particles');
        if (!particlesContainer) return;

        for (let i = 0; i < 50; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 10 + 's';
            particle.style.animationDuration = (10 + Math.random() * 10) + 's';
            particlesContainer.appendChild(particle);
        }
    }
    initParticles();

    // 2. PRELOADER (Only runs if element exists)
    
    const preloader = $('preloader');
    if (preloader) {
        window.addEventListener('load', function() {
            setTimeout(() => {
                preloader.style.opacity = '0';
                setTimeout(() => {
                    preloader.style.display = 'none';
                }, 500);
            }, 1000);
        });
    }

    // 3. MOBILE MENU
    
    // Handle both potential ID names to be safe
    const mobileMenuBtn = $('mobile-menu-btn') || $('mobileMenuBtn');
    const mobileMenu = $('mobile-menu') || $('mobileMenu');
    const closeMobileMenu = $('closeMobileMenu'); // If using a specific close button

    if (mobileMenuBtn && mobileMenu) {
        const icon = mobileMenuBtn.querySelector('i'); // Try to find icon for toggling

        mobileMenuBtn.addEventListener('click', () => {
            const isHidden = mobileMenu.classList.contains('hidden');
            
            // Toggle Tailwind 'hidden' class OR 'active' class
            if (isHidden) {
                mobileMenu.classList.remove('hidden');
                mobileMenu.classList.add('active'); // For CSS specific active states
                if(icon) {
                    icon.classList.remove('fa-bars');
                    icon.classList.add('fa-times');
                }
            } else {
                mobileMenu.classList.add('hidden');
                mobileMenu.classList.remove('active');
                if(icon) {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
        });

        // Close menu when clicking a link
        const menuLinks = mobileMenu.querySelectorAll('a');
        menuLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
                mobileMenu.classList.remove('active');
                if(icon) {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            });
        });
    }

    
    // 4. SCROLL ANIMATIONS (Intersection Observer)
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                entry.target.classList.add('visible'); // Fallback class
                observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.scroll-animate');
    animatedElements.forEach(el => observer.observe(el));

    
    // 5. HERO CAROUSEL (If exists)
    
    const heroCarousel = $('heroCarousel');
    if (heroCarousel) {
        let currentSlide = 0;
        const heroSlides = heroCarousel.children.length;
        const heroIndicators = document.querySelectorAll('.carousel-indicator');

        function showHeroSlide(index) {
            currentSlide = index;
            heroCarousel.style.transform = `translateX(-${index * 100}%)`;
            
            heroIndicators.forEach((indicator, i) => {
                if (i === index) {
                    indicator.classList.remove('bg-opacity-50');
                } else {
                    indicator.classList.add('bg-opacity-50');
                }
            });
        }

        const prevBtn = $('prevSlide');
        const nextBtn = $('nextSlide');

        if (prevBtn) prevBtn.addEventListener('click', () => showHeroSlide((currentSlide - 1 + heroSlides) % heroSlides));
        if (nextBtn) nextBtn.addEventListener('click', () => showHeroSlide((currentSlide + 1) % heroSlides));

        heroIndicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => showHeroSlide(index));
        });

        setInterval(() => {
            showHeroSlide((currentSlide + 1) % heroSlides);
        }, 5000);
    }

    // 6. SPIDER WEB / ALTERNATIVE CAROUSEL (If exists)
    
    const track = $('carouselTrack');
    if (track) {
        let currentSlide = 0;
        const slides = document.querySelectorAll('.carousel-slide');
        const indicators = document.querySelectorAll('.indicator');
        const totalSlides = slides.length;
        
        function updateCarousel() {
            track.style.transform = `translateX(-${currentSlide * 100}%)`;
            
            indicators.forEach((indicator, index) => {
                if (index === currentSlide) {
                    indicator.classList.add('active');
                    indicator.style.opacity = '1';
                } else {
                    indicator.classList.remove('active');
                    indicator.style.opacity = '0.5';
                }
            });
        }
        
        function nextSlide() {
            currentSlide = (currentSlide + 1) % totalSlides;
            updateCarousel();
        }
        
        function prevSlide() {
            currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
            updateCarousel();
        }
        
        const nxtBtn = $('nextBtn');
        const prvBtn = $('prevBtn');

        if (nxtBtn) nxtBtn.addEventListener('click', nextSlide);
        if (prvBtn) prvBtn.addEventListener('click', prevSlide);
        
        indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => {
                currentSlide = index;
                updateCarousel();
            });
        });
        
        setInterval(nextSlide, 5000);
    }

    // 7. NAVBAR SCROLL EFFECTS
    
    const navbar = $('navbar');
    const backToTop = $('backToTop');

    window.addEventListener('scroll', () => {
        // Sticky Header
        if (navbar) {
            if (window.scrollY > 50) {
                navbar.classList.add('shadow-md', 'shadow-lg');
                navbar.classList.replace('bg-white/90', 'bg-white/95');
            } else {
                navbar.classList.remove('shadow-md', 'shadow-lg');
                navbar.classList.replace('bg-white/95', 'bg-white/90');
            }
        }

        // Back to Top Button
        if (backToTop) {
            if (window.scrollY > 300) {
                backToTop.classList.remove('opacity-0', 'pointer-events-none');
                backToTop.classList.add('opacity-100');
            } else {
                backToTop.classList.add('opacity-0', 'pointer-events-none');
                backToTop.classList.remove('opacity-100');
            }
        }
    });

    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    
    // 8. COUNTER ANIMATION (If stats section exists)
  
    const statsSection = document.querySelector('.bg-gradient-to-br');
    if (statsSection) {
        const counters = document.querySelectorAll('.counter');
        if (counters.length > 0) {
            const speed = 200;
            let counterAnimated = false;

            const animateCounters = () => {
                counters.forEach(counter => {
                    const target = +counter.getAttribute('data-target');
                    const count = +counter.innerText;
                    const increment = target / speed;

                    if (count < target) {
                        counter.innerText = Math.ceil(count + increment);
                        setTimeout(() => animateCounters(), 10);
                    } else {
                        counter.innerText = target;
                    }
                });
            };

            const triggerCounterAnimation = () => {
                const rect = statsSection.getBoundingClientRect();
                const isInView = rect.top <= (window.innerHeight || document.documentElement.clientHeight) / 1.25;
                
                if (isInView && !counterAnimated) {
                    animateCounters();
                    counterAnimated = true;
                }
            };

            window.addEventListener('scroll', triggerCounterAnimation);
        }
    }

    // 9. FORM SUBMISSION
   
    const contactForm = document.querySelector('form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for your message! We will get back to you soon.');
            this.reset();
        });
    }

    
    // 10. TOAST NOTIFICATIONS (Unified)
   
    // Generic Toast Function
    window.displayToast = function(title, message, colorClass = 'border-sky-500') {
        const container = $('toast-container');
        // Create container if it doesn't exist
        if (!container) {
            const newContainer = document.createElement('div');
            newContainer.id = 'toast-container';
            newContainer.style.position = 'fixed';
            newContainer.style.bottom = '20px';
            newContainer.style.right = '20px';
            newContainer.style.zIndex = '50';
            document.body.appendChild(newContainer);
        }

        const finalContainer = $('toast-container') || container;
        
        const toast = document.createElement('div');
        toast.className = `toast flex items-center bg-white border-l-4 ${colorClass} shadow-xl rounded-r-lg p-4 mb-3 min-w-[300px]`;
        toast.style.transform = 'translateX(120%)';
        toast.style.transition = 'transform 0.4s cubic-bezier(0.68, -0.55, 0.27, 1.55)';
        
        toast.innerHTML = `
            <div class="text-sky-500 text-xl mr-3"><i class="fas fa-info-circle"></i></div>
            <div>
                <h5 class="font-bold text-gray-800 text-sm">${title}</h5>
                <p class="text-gray-600 text-xs">${message}</p>
            </div>
        `;

        finalContainer.appendChild(toast);
        requestAnimationFrame(() => toast.style.transform = 'translateX(0)');
        
        setTimeout(() => {
            toast.style.transform = 'translateX(120%)';
            setTimeout(() => toast.remove(), 400);
        }, 3000);
    };

    // Specific wrappers for previous buttons (if used in HTML)
    window.showContactToast = (name) => {
        displayToast('Contact Request', `Opening contact for ${name}...`);
    };

    window.showToast = (programName) => {
        displayToast('Application Initiated', `Redirecting to application form for ${programName}...`);
    };
    
    // Attach listener for 'Join' buttons specifically (if they exist)
    document.querySelectorAll('button').forEach(btn => {
        if(btn.innerText.includes('Join')) {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const card = e.target.closest('.club-card');
                const title = card ? card.querySelector('h3').innerText : 'Club';
                displayToast('Request Sent', `Request to join ${title} sent!`, 'border-purple-500');
            });
        }
    });

   
    // 11. SMOOTH SCROLLING
   
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

});
