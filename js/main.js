/**
 * IBI Bethesda - Main JavaScript
 * Modern minimalist interactions
 */

(function() {
    'use strict';

    // ==========================================================================
    // DOM Elements
    // ==========================================================================
    const header = document.getElementById('header');
    const navToggle = document.querySelector('.nav__toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav__link:not(.nav__link--whatsapp)');
    const heroScroll = document.querySelector('.hero__scroll');

    // ==========================================================================
    // Mobile Navigation Toggle
    // ==========================================================================
    function initMobileNav() {
        if (!navToggle || !navMenu) return;

        navToggle.addEventListener('click', function() {
            const isExpanded = this.getAttribute('aria-expanded') === 'true';
            this.setAttribute('aria-expanded', !isExpanded);
            navMenu.classList.toggle('nav__menu--open');
            document.body.style.overflow = isExpanded ? '' : 'hidden';
        });

        // Close menu when clicking a link
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navToggle.setAttribute('aria-expanded', 'false');
                navMenu.classList.remove('nav__menu--open');
                document.body.style.overflow = '';
            });
        });

        // Close menu on escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && navMenu.classList.contains('nav__menu--open')) {
                navToggle.setAttribute('aria-expanded', 'false');
                navMenu.classList.remove('nav__menu--open');
                document.body.style.overflow = '';
                navToggle.focus();
            }
        });
    }

    // ==========================================================================
    // Header Scroll Effect
    // ==========================================================================
    function initHeaderScroll() {
        if (!header) return;

        let lastScrollY = window.scrollY;
        let ticking = false;

        function updateHeader() {
            const scrollY = window.scrollY;

            if (scrollY > 50) {
                header.classList.add('header--scrolled');
            } else {
                header.classList.remove('header--scrolled');
            }

            lastScrollY = scrollY;
            ticking = false;
        }

        function onScroll() {
            if (!ticking) {
                window.requestAnimationFrame(updateHeader);
                ticking = true;
            }
        }

        window.addEventListener('scroll', onScroll, { passive: true });
    }

    // ==========================================================================
    // Smooth Scroll for Anchor Links
    // ==========================================================================
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;

                const target = document.querySelector(targetId);
                if (target) {
                    e.preventDefault();
                    const headerHeight = header ? header.offsetHeight : 0;
                    const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });

                    // Update focus for accessibility
                    target.setAttribute('tabindex', '-1');
                    target.focus({ preventScroll: true });
                }
            });
        });
    }

    // ==========================================================================
    // Intersection Observer for Animations
    // ==========================================================================
    function initScrollAnimations() {
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReducedMotion) return;

        const animatedElements = document.querySelectorAll(
            '.section__title, .section__subtitle, .apresentacao__content, .apresentacao__image, ' +
            '.culto-card, .lideranca__card, .noticia-card'
        );

        const observerOptions = {
            root: null,
            rootMargin: '0px 0px -10% 0px',
            threshold: 0.1
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        animatedElements.forEach((el, index) => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
            observer.observe(el);
        });
    }

    // ==========================================================================
    // Hero Scroll Indicator Hide on Scroll
    // ==========================================================================
    function initHeroScrollHide() {
        if (!heroScroll) return;

        let ticking = false;

        function updateHeroScroll() {
            const scrollY = window.scrollY;
            const heroHeight = document.querySelector('.hero')?.offsetHeight || 0;

            if (scrollY > heroHeight * 0.3) {
                heroScroll.style.opacity = '0';
                heroScroll.style.pointerEvents = 'none';
            } else {
                heroScroll.style.opacity = '1';
                heroScroll.style.pointerEvents = 'auto';
            }

            ticking = false;
        }

        function onScroll() {
            if (!ticking) {
                window.requestAnimationFrame(updateHeroScroll);
                ticking = true;
            }
        }

        window.addEventListener('scroll', onScroll, { passive: true });
    }

    // ==========================================================================
    // Active Navigation Link on Scroll
    // ==========================================================================
    function initActiveNavOnScroll() {
        const sections = document.querySelectorAll('section[id]');
        const navLinksArray = Array.from(navLinks);

        if (sections.length === 0 || navLinksArray.length === 0) return;

        let ticking = false;

        function updateActiveLink() {
            const scrollY = window.scrollY + (header?.offsetHeight || 0) + 100;

            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;
                const sectionId = section.getAttribute('id');

                if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                    navLinksArray.forEach(link => {
                        link.classList.toggle('nav__link--active', link.getAttribute('href') === `#${sectionId}`);
                    });
                }
            });

            ticking = false;
        }

        function onScroll() {
            if (!ticking) {
                window.requestAnimationFrame(updateActiveLink);
                ticking = true;
            }
        }

        window.addEventListener('scroll', onScroll, { passive: true });
    }

    // ==========================================================================
    // Form Validation & Submission (for contact page)
    // ==========================================================================
    function initFormValidation() {
        const forms = document.querySelectorAll('form[data-validate]');

        forms.forEach(form => {
            const fields = form.querySelectorAll('[required]');
            const statusEl = form.querySelector('#form-status');

            fields.forEach(field => {
                field.addEventListener('blur', validateField);
                field.addEventListener('input', clearError);
            });

            form.addEventListener('submit', async function(e) {
                let isValid = true;

                fields.forEach(field => {
                    if (!validateField({ target: field })) {
                        isValid = false;
                    }
                });

                if (!isValid) {
                    e.preventDefault();
                    const firstError = form.querySelector('[aria-invalid="true"]');
                    if (firstError) firstError.focus();
                    return;
                }

                // If form has action attribute, let it submit normally (Formspree, etc.)
                // Otherwise handle with fetch
                if (!form.action || form.action.includes('formspree.io') || form.action.includes('formsubmit.co')) {
                    return; // Let browser handle it
                }

                e.preventDefault();
                await submitForm(form);
            });
        });

        function validateField(e) {
            const field = e.target;
            const value = field.value.trim();
            let isValid = true;
            let errorMessage = '';

            // Remove existing error
            clearError({ target: field });

            // Required check
            if (field.hasAttribute('required') && !value) {
                isValid = false;
                errorMessage = 'Este campo é obrigatório';
            }

            // Email validation
            if (field.type === 'email' && value) {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(value)) {
                    isValid = false;
                    errorMessage = 'Digite um e-mail válido';
                }
            }

            // Phone validation (Brazilian format)
            if (field.type === 'tel' && value) {
                const phoneRegex = /^\+?55\s?\d{2}\s?\d{4,5}-?\d{4}$/;
                if (!phoneRegex.test(value.replace(/\s/g, ''))) {
                    isValid = false;
                    errorMessage = 'Digite um telefone válido (ex: +55 64 99237-3307)';
                }
            }

            if (!isValid) {
                showError(field, errorMessage);
            }

            field.setAttribute('aria-invalid', !isValid);
            return isValid;
        }

        function showError(field, message) {
            const errorId = `${field.id}-error`;
            let errorEl = document.getElementById(errorId);

            if (!errorEl) {
                errorEl = document.createElement('span');
                errorEl.id = errorId;
                errorEl.className = 'form__error';
                errorEl.setAttribute('role', 'alert');
                errorEl.setAttribute('aria-live', 'polite');
                field.parentNode.appendChild(errorEl);
            }

            errorEl.textContent = message;
            field.setAttribute('aria-describedby', errorId);
        }

        function clearError(e) {
            const field = e.target;
            const errorId = `${field.id}-error`;
            const errorEl = document.getElementById(errorId);

            if (errorEl) {
                errorEl.remove();
            }

            field.removeAttribute('aria-describedby');
            field.setAttribute('aria-invalid', 'false');
        }

        async function submitForm(form) {
            const submitBtn = form.querySelector('button[type="submit"]');
            const statusEl = form.querySelector('#form-status');
            const formData = new FormData(form);

            // Disable submit button
            if (submitBtn) {
                submitBtn.disabled = true;
            }

            // Show loading state
            if (statusEl) {
                statusEl.textContent = 'Enviando...';
                statusEl.className = 'form__note';
            }

            try {
                const response = await fetch(form.action || window.location.href, {
                    method: 'POST',
                    body: formData,
                    headers: {
                        'Accept': 'application/json'
                    }
                });

                if (response.ok) {
                    if (statusEl) {
                        statusEl.textContent = 'Mensagem enviada com sucesso! Entraremos em contato em breve.';
                        statusEl.className = 'form__note success';
                    }
                    form.reset();
                } else {
                    throw new Error('Erro no envio');
                }
            } catch (error) {
                if (statusEl) {
                    statusEl.textContent = 'Erro ao enviar mensagem. Tente novamente ou entre em contato pelo WhatsApp.';
                    statusEl.className = 'form__note error';
                }
            } finally {
                if (submitBtn) {
                    submitBtn.disabled = false;
                }
            }
        }
    }

    // ==========================================================================
    // Testimonials Carousel (for testimonials page)
    // ==========================================================================
    function initTestimonialsCarousel() {
        const carousel = document.querySelector('.testemunhos__carousel');
        if (!carousel) return;

        const track = carousel.querySelector('.testemunhos__track');
        const slides = carousel.querySelectorAll('.testemunho-card');
        const prevBtn = carousel.querySelector('.testemunhos__btn--prev');
        const nextBtn = carousel.querySelector('.testemunhos__btn--next');
        const dotsContainer = carousel.querySelector('.testemunhos__dots');

        if (slides.length <= 1) return;

        let currentIndex = 0;
        const slideCount = slides.length;
        let autoplayInterval;

        // Create dots
        slides.forEach((_, index) => {
            const dot = document.createElement('button');
            dot.className = 'testemunhos__dot';
            dot.setAttribute('aria-label', `Ir para testemunho ${index + 1}`);
            dot.addEventListener('click', () => goToSlide(index));
            dotsContainer?.appendChild(dot);
        });

        const dots = dotsContainer?.querySelectorAll('.testemunhos__dot');

        function updateCarousel() {
            if (track) {
                track.style.transform = `translateX(-${currentIndex * 100}%)`;
            }

            dots?.forEach((dot, index) => {
                dot.classList.toggle('testemunhos__dot--active', index === currentIndex);
                dot.setAttribute('aria-current', index === currentIndex ? 'true' : 'false');
            });

            prevBtn?.setAttribute('aria-disabled', currentIndex === 0 ? 'true' : 'false');
            nextBtn?.setAttribute('aria-disabled', currentIndex === slideCount - 1 ? 'true' : 'false');
        }

        function goToSlide(index) {
            currentIndex = Math.max(0, Math.min(index, slideCount - 1));
            updateCarousel();
            resetAutoplay();
        }

        function nextSlide() {
            goToSlide((currentIndex + 1) % slideCount);
        }

        function prevSlide() {
            goToSlide((currentIndex - 1 + slideCount) % slideCount);
        }

        function startAutoplay() {
            autoplayInterval = setInterval(nextSlide, 5000);
        }

        function resetAutoplay() {
            clearInterval(autoplayInterval);
            startAutoplay();
        }

        // Event listeners
        nextBtn?.addEventListener('click', nextSlide);
        prevBtn?.addEventListener('click', prevSlide);

        // Pause on hover
        carousel.addEventListener('mouseenter', () => clearInterval(autoplayInterval));
        carousel.addEventListener('mouseleave', startAutoplay);

        // Keyboard navigation
        carousel.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') prevSlide();
            if (e.key === 'ArrowRight') nextSlide();
        });

        // Touch swipe support
        let touchStartX = 0;
        let touchEndX = 0;

        carousel.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        carousel.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        }, { passive: true });

        function handleSwipe() {
            const swipeThreshold = 50;
            const diff = touchStartX - touchEndX;

            if (Math.abs(diff) > swipeThreshold) {
                if (diff > 0) nextSlide();
                else prevSlide();
            }
        }

        // Initialize
        updateCarousel();
        startAutoplay();
    }

    // ==========================================================================
    // Counter Animation (for stats if any)
    // ==========================================================================
    function initCounterAnimation() {
        const counters = document.querySelectorAll('[data-count]');
        if (counters.length === 0) return;

        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counter = entry.target;
                    const target = parseInt(counter.getAttribute('data-count'), 10);
                    const duration = prefersReducedMotion ? 0 : 2000;
                    const step = target / (duration / 16);
                    let current = 0;

                    const updateCounter = () => {
                        current += step;
                        if (current < target) {
                            counter.textContent = Math.floor(current).toLocaleString('pt-BR');
                            requestAnimationFrame(updateCounter);
                        } else {
                            counter.textContent = target.toLocaleString('pt-BR');
                        }
                    };

                    if (!prefersReducedMotion) {
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = target.toLocaleString('pt-BR');
                    }

                    observer.unobserve(counter);
                }
            });
        }, { threshold: 0.5 });

        counters.forEach(counter => observer.observe(counter));
    }

    // ==========================================================================
    // Lazy Loading Images
    // ==========================================================================
    function initLazyLoading() {
        const images = document.querySelectorAll('img[data-src]');

        if ('loading' in HTMLImageElement.prototype) {
            // Native lazy loading supported
            images.forEach(img => {
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
            });
        } else {
            // Fallback with IntersectionObserver
            const imageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                        imageObserver.unobserve(img);
                    }
                });
            });

            images.forEach(img => imageObserver.observe(img));
        }
    }

    // ==========================================================================
    // Initialize All
    // ==========================================================================
    function init() {
        initMobileNav();
        initHeaderScroll();
        initSmoothScroll();
        initScrollAnimations();
        initHeroScrollHide();
        initActiveNavOnScroll();
        initFormValidation();
        initTestimonialsCarousel();
        initCounterAnimation();
        initLazyLoading();
    }

    // Run on DOM ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    // Expose for debugging
    window.IBIBethesda = {
        initMobileNav,
        initHeaderScroll,
        initSmoothScroll
    };

})();