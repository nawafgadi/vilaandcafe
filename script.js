document.addEventListener('DOMContentLoaded', () => {

    // 1. Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    
    if(navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // 2. Mobile Navigation Toggle
    const burger = document.querySelector('.burger');
    const navLinksContainer = document.querySelector('.nav-links');
    
    if(burger) {
        burger.addEventListener('click', () => {
            navLinksContainer.classList.toggle('nav-active');
            burger.classList.toggle('toggle');
            
            if (navLinksContainer.classList.contains('nav-active')) {
                navbar.style.color = '#1C1C1C';
            } else if (window.scrollY <= 50 && !navbar.classList.contains('dark-nav')) {
                navbar.style.color = '#fff';
            }
        });
    }

    // 3. Scroll Reveal Animations (Intersection Observer)
    const fadeElements = document.querySelectorAll('.fade-up');
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    fadeElements.forEach(el => {
        observer.observe(el);
    });

    // 4. Smooth Scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            if(navLinksContainer && navLinksContainer.classList.contains('nav-active')) {
                navLinksContainer.classList.remove('nav-active');
                burger.classList.remove('toggle');
            }
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 5. Booking Form Submit Logic
    const bookingForm = document.getElementById('bookingForm');
    const successModal = document.getElementById('successModal');
    
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Mencegah reload halaman
            
            // Tampilkan Modal Notifikasi
            successModal.classList.add('active');
            
            // Redirect ke halaman pembayaran setelah 3 detik
            setTimeout(() => {
                window.location.href = "payment.html";
            }, 3000);
        });
    }

    // 6. Payment Form Submit Logic
    const paymentForm = document.getElementById('paymentForm');
    const paymentModal = document.getElementById('paymentModal');
    
    if (paymentForm) {
        paymentForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Tampilkan Modal Sukses
            paymentModal.classList.add('active');
        });
    }

});
