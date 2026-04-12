  // Generate particles
        function createParticles() {
            const particlesContainer = document.getElementById('particles');
            for (let i = 0; i < 50; i++) {
                const particle = document.createElement('div');
                particle.className = 'particle';
                particle.style.left = Math.random() * 100 + '%';
                particle.style.animationDelay = Math.random() * 10 + 's';
                particle.style.animationDuration = (10 + Math.random() * 10) + 's';
                particlesContainer.appendChild(particle);
            }
        }
        createParticles();

        // Preloader
        window.addEventListener('load', function() {
            setTimeout(() => {
                document.getElementById('preloader').style.opacity = '0';
                setTimeout(() => {
                    document.getElementById('preloader').style.display = 'none';
                }, 500);
            }, 1000);
        });

        // Mobile Menu
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        const mobileMenu = document.getElementById('mobileMenu');
        const closeMobileMenu = document.getElementById('closeMobileMenu');

        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.add('active');
        });

        closeMobileMenu.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
        });

        // Close mobile menu when clicking links
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
            });
        });

        // Hero Carousel
        let currentSlide = 0;
        const heroCarousel = document.getElementById('heroCarousel');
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

        document.getElementById('prevSlide').addEventListener('click', () => {
            showHeroSlide((currentSlide - 1 + heroSlides) % heroSlides);
        });

        document.getElementById('nextSlide').addEventListener('click', () => {
            showHeroSlide((currentSlide + 1) % heroSlides);
        });

        heroIndicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => {
                showHeroSlide(index);
            });
        });

        // Auto-rotate hero carousel
        setInterval(() => {
            showHeroSlide((currentSlide + 1) % heroSlides);
        }, 5000);

        // Projects Carousel
        let currentProject = 0;
        const projectsCarousel = document.getElementById('projectsCarousel');
        const projectSlides = projectsCarousel.children.length;

        function showProjectSlide(index) {
            currentProject = index;
            const offset = window.innerWidth >= 768 ? index * 33.333 : index * 100;
            projectsCarousel.style.transform = `translateX(-${offset}%)`;
        }

        document.getElementById('prevProject').addEventListener('click', () => {
            showProjectSlide((currentProject - 1 + projectSlides) % projectSlides);
        });

        document.getElementById('nextProject').addEventListener('click', () => {
            showProjectSlide((currentProject + 1) % projectSlides);
        });

        // Smooth Scrolling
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

        // Scroll Animations
        const scrollElements = document.querySelectorAll('.scroll-animate');

        const elementInView = (el, dividend = 1) => {
            const elementTop = el.getBoundingClientRect().top;
            return (
                elementTop <=
                (window.innerHeight || document.documentElement.clientHeight) / dividend
            );
        };

        const displayScrollElement = (element) => {
            element.classList.add('visible');
        };

        const handleScrollAnimation = () => {
            scrollElements.forEach((el) => {
                if (elementInView(el, 1.25)) {
                    displayScrollElement(el);
                }
            });
        };

        window.addEventListener('scroll', () => {
            handleScrollAnimation();
        });

        // Counter Animation
        const counters = document.querySelectorAll('.counter');
        const speed = 200;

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

        // Trigger counter animation when in view
        const statsSection = document.querySelector('.bg-gradient-to-br');
        let counterAnimated = false;

        const triggerCounterAnimation = () => {
            if (elementInView(statsSection) && !counterAnimated) {
                animateCounters();
                counterAnimated = true;
            }
        };

        window.addEventListener('scroll', triggerCounterAnimation);

        // Back to Top Button
        const backToTop = document.getElementById('backToTop');

        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                backToTop.classList.remove('opacity-0', 'pointer-events-none');
                backToTop.classList.add('opacity-100');
            } else {
                backToTop.classList.add('opacity-0', 'pointer-events-none');
                backToTop.classList.remove('opacity-100');
            }
        });

        backToTop.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });

        // Sticky Header
        window.addEventListener('scroll', () => {
            const navbar = document.getElementById('navbar');
            if (window.scrollY > 50) {
                navbar.classList.add('shadow-lg');
            } else {
                navbar.classList.remove('shadow-lg');
            }
        });

        // Form Submission
        document.querySelector('form').addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for your message! We will get back to you soon.');
            this.reset();
        });

        // Initialize animations on page load
        handleScrollAnimation();

          // Carousel functionality
        currentSlide = 0;
        const track = document.getElementById('carouselTrack');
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
        
        // Event listeners
        document.getElementById('nextBtn').addEventListener('click', nextSlide);
        document.getElementById('prevBtn').addEventListener('click', prevSlide);
        
        indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => {
                currentSlide = index;
                updateCarousel();
            });
        });
        
        // Auto-play carousel
        setInterval(nextSlide, 5000);
        
        // Interactive spider web effect on carousel change
        const spiderWeb = document.querySelector('.spider-web');
        const spider = document.querySelector('.spider');
        
        function animateWebTransition() {
            spiderWeb.style.animation = 'none';
            spider.style.animation = 'none';
            
            setTimeout(() => {
                spiderWeb.style.animation = 'webPulse 8s ease-in-out infinite';
                spider.style.animation = 'rotate 30s linear infinite';
            }, 100);
        }
        
        // Trigger web animation on slide change
        const originalNextSlide = nextSlide;
        const originalPrevSlide = prevSlide;
        
        nextSlide = function() {
            originalNextSlide();
            animateWebTransition();
        };
        
        prevSlide = function() {
            originalPrevSlide();
            animateWebTransition();
        };
        
        // Add interactive web particles on mouse move
        document.addEventListener('mousemove', (e) => {
            if (e.target.closest('#carousel')) {
                const particles = document.querySelectorAll('.web-particle');
                particles.forEach(particle => {
                    const rect = particle.getBoundingClientRect();
                    const distance = Math.sqrt(
                        Math.pow(e.clientX - rect.left, 2) + 
                        Math.pow(e.clientY - rect.top, 2)
                    );
                    
                    if (distance < 100) {
                        particle.style.transform = `scale(${1.5 - distance/100})`;
                        particle.style.opacity = `${0.8 - distance/200}`;
                    }
                });
            }
        });
        document.addEventListener('DOMContentLoaded', () => {
            
            // Intersection Observer for Scroll Animations
            const observerOptions = {
                root: null,
                rootMargin: '0px',
                threshold: 0.1
            };

            const observer = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        observer.unobserve(entry.target); 
                    }
                });
            }, observerOptions);

            const animatedElements = document.querySelectorAll('.scroll-animate');
            animatedElements.forEach(el => observer.observe(el));

            // Mobile Menu Toggle
            const btn = document.getElementById('mobile-menu-btn');
            const menu = document.getElementById('mobile-menu');
            const icon = btn.querySelector('i');

            btn.addEventListener('click', () => {
                menu.classList.toggle('hidden');
                if(menu.classList.contains('hidden')){
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                } else {
                    icon.classList.remove('fa-bars');
                    icon.classList.add('fa-times');
                }
            });

            // Navbar Glass Effect on Scroll
            const navbar = document.getElementById('navbar');
            window.addEventListener('scroll', () => {
                if (window.scrollY > 50) {
                    navbar.classList.add('shadow-md');
                    navbar.classList.replace('bg-white/90', 'bg-white/95');
                } else {
                    navbar.classList.remove('shadow-md');
                    navbar.classList.replace('bg-white/95', 'bg-white/90');
                }
            });
        });

        // Toast Notification Logic
        function showToast(programName) {
            const container = document.getElementById('toast-container');
            const toast = document.createElement('div');
            toast.className = 'toast flex items-center bg-white border-l-4 border-sky-500 shadow-xl rounded-r-lg p-4 mb-3 min-w-[300px]';
            toast.innerHTML = `
                <div class="text-sky-500 text-xl mr-3"><i class="fas fa-clipboard-check"></i></div>
                <div>
                    <h5 class="font-bold text-gray-800 text-sm">Application Initiated</h5>
                    <p class="text-gray-600 text-xs">Redirecting to application form for <span class="font-semibold">${programName}</span>...</p>
                </div>
            `;
            container.appendChild(toast);
            requestAnimationFrame(() => toast.classList.add('show'));
            setTimeout(() => {
                toast.classList.remove('show');
                setTimeout(() => toast.remove(), 400);
            }, 3000);
        }

           document.addEventListener('DOMContentLoaded', () => {
            
            // Intersection Observer for Scroll Animations
            const observerOptions = {
                root: null,
                rootMargin: '0px',
                threshold: 0.1
            };

            const observer = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        observer.unobserve(entry.target); 
                    }
                });
            }, observerOptions);

            const animatedElements = document.querySelectorAll('.scroll-animate');
            animatedElements.forEach(el => observer.observe(el));

            // Mobile Menu Toggle
            const btn = document.getElementById('mobile-menu-btn');
            const menu = document.getElementById('mobile-menu');
            const icon = btn.querySelector('i');

            btn.addEventListener('click', () => {
                menu.classList.toggle('hidden');
                if(menu.classList.contains('hidden')){
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                } else {
                    icon.classList.remove('fa-bars');
                    icon.classList.add('fa-times');
                }
            });

            // Navbar Glass Effect on Scroll
            const navbar = document.getElementById('navbar');
            window.addEventListener('scroll', () => {
                if (window.scrollY > 50) {
                    navbar.classList.add('shadow-md');
                    navbar.classList.replace('bg-white/90', 'bg-white/95');
                } else {
                    navbar.classList.remove('shadow-md');
                    navbar.classList.replace('bg-white/95', 'bg-white/90');
                }
            });
        });

        // Simple Toast for Join Buttons
        function showToast(clubName) {
            const container = document.getElementById('toast-container');
            const toast = document.createElement('div');
            toast.className = 'toast flex items-center bg-white border-l-4 border-purple-500 shadow-xl rounded-r-lg p-4 mb-3 min-w-[300px]';
            toast.innerHTML = `
                <div class="text-purple-500 text-xl mr-3"><i class="fas fa-check-circle"></i></div>
                <div>
                    <h5 class="font-bold text-gray-800 text-sm">Request Sent</h5>
                    <p class="text-gray-600 text-xs">Request to join <span class="font-semibold">${clubName}</span> sent!</p>
                </div>
            `;
            container.appendChild(toast);
            requestAnimationFrame(() => toast.classList.add('show'));
            setTimeout(() => {
                toast.classList.remove('show');
                setTimeout(() => toast.remove(), 400);
            }, 3000);
        }

        // Attach listeners to buttons
        document.querySelectorAll('button').forEach(btn => {
            if(btn.innerText.includes('Join')) {
                btn.addEventListener('click', (e) => {
                    e.preventDefault();
                    const card = e.target.closest('.club-card');
                    const title = card ? card.querySelector('h3').innerText : 'Club';
                    showToast(title);
                });
            }
        });

         document.addEventListener('DOMContentLoaded', () => {
            
            // Intersection Observer for Scroll Animations
            const observerOptions = {
                root: null,
                rootMargin: '0px',
                threshold: 0.1
            };

            const observer = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        observer.unobserve(entry.target); 
                    }
                });
            }, observerOptions);

            const animatedElements = document.querySelectorAll('.scroll-animate');
            animatedElements.forEach(el => observer.observe(el));

            // Mobile Menu Toggle
            const btn = document.getElementById('mobile-menu-btn');
            const menu = document.getElementById('mobile-menu');
            const icon = btn.querySelector('i');

            btn.addEventListener('click', () => {
                menu.classList.toggle('hidden');
                if(menu.classList.contains('hidden')){
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                } else {
                    icon.classList.remove('fa-bars');
                    icon.classList.add('fa-times');
                }
            });

            // Navbar Glass Effect on Scroll
            const navbar = document.getElementById('navbar');
            window.addEventListener('scroll', () => {
                if (window.scrollY > 50) {
                    navbar.classList.add('shadow-md');
                    navbar.classList.replace('bg-white/90', 'bg-white/95');
                } else {
                    navbar.classList.remove('shadow-md');
                    navbar.classList.replace('bg-white/95', 'bg-white/90');
                }
            });
        });

        // Custom Toast Notification Logic
        function showContactToast(name) {
            const container = document.getElementById('toast-container');
            
            const toast = document.createElement('div');
            toast.className = 'toast flex items-center bg-white border-l-4 border-sky-500 shadow-xl rounded-r-lg p-4 mb-3 min-w-[300px]';
            toast.innerHTML = `
                <div class="text-sky-500 text-xl mr-3"><i class="fas fa-envelope-open-text"></i></div>
                <div>
                    <h5 class="font-bold text-gray-800 text-sm">Contact Request</h5>
                    <p class="text-gray-600 text-xs">Opening contact for <span class="font-semibold">${name}</span>...</p>
                </div>
            `;

            container.appendChild(toast);

            requestAnimationFrame(() => {
                toast.classList.add('show');
            });

            setTimeout(() => {
                toast.classList.remove('show');
                toast.addEventListener('transitionend', () => {
                    toast.remove();
                });
            }, 3000);
        }