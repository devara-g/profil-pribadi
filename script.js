document.addEventListener('DOMContentLoaded', function() {
    // === Hamburger Menu Toggle ===
    const hamburger = document.getElementById('hamburger-menu');
    const navLinks = document.getElementById('nav-links');

    // Toggle menu saat hamburger diklik
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            hamburger.classList.toggle('active'); // Toggle class for hamburger icon animation if any
        });

        // Menutup menu saat link diklik (untuk mobile)
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                hamburger.classList.remove('active'); // Remove class for hamburger icon animation
            });
        });

        // Menutup menu saat mengklik di luar menu (opsional)
        document.addEventListener('click', (e) => {
            if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
                navLinks.classList.remove('active');
                hamburger.classList.remove('active'); // Remove class for hamburger icon animation
            }
        });
    }

    // === Smooth Scrolling for Anchor Links ===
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

    // === Active Navigation Link on Scroll ===
    const sections = document.querySelectorAll('section');
    const navLinksList = document.querySelectorAll('.nav-links a');

    const activateNavLink = () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - sectionHeight / 3) { // Adjust offset as needed
                current = section.getAttribute('id');
            }
        });

        navLinksList.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', activateNavLink);
    activateNavLink(); // Call on load to set initial active link

    // === Hero Section Load Animation ===
    const hero = document.querySelector('.hero');
    if (hero) {
        window.addEventListener('load', () => {
            hero.classList.add('fade-in'); // Assuming fade-in class handles the animation
        });
    }

    // === Fade-in Animation on Scroll for .section elements ===
    const sectionObserverOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const sectionObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, sectionObserverOptions);

    sections.forEach(section => {
        sectionObserver.observe(section);
    });

    // === Skills Carousel Looping ===
    const skillsCarousel = document.querySelector('.skills-carousel');

    if (skillsCarousel) {
        // Duplikasi konten skill untuk membuat efek looping tanpa putus
        const initialSkillsContent = skillsCarousel.innerHTML;
        skillsCarousel.innerHTML = initialSkillsContent + initialSkillsContent;

        let scrollAmount = 0;
        const scrollSpeed = 3; // Mengatur kecepatan scroll (lebih lambat untuk smooth)
        let animationId;

        function animateCarousel() {
            // Ambil lebar total dari konten asli (setengah dari lebar total setelah duplikasi)
            const contentWidth = skillsCarousel.scrollWidth / 2;

            scrollAmount += scrollSpeed;
            if (scrollAmount >= contentWidth) {
                scrollAmount = 0; // Reset ke awal setelah satu siklus penuh
            }
            skillsCarousel.style.transform = `translateX(-${scrollAmount}px)`;
            animationId = requestAnimationFrame(animateCarousel);
        }

        // Mulai animasi
        animateCarousel();

        // Stop animasi on hover
        skillsCarousel.addEventListener('mouseenter', () => {
            cancelAnimationFrame(animationId);
        });

        skillsCarousel.addEventListener('mouseleave', () => {
            animateCarousel();
        });
    }

    // === Contact Form Handler ===
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            // Simple validation
            if (!name || !email || !message) {
                alert('Please fill in all fields!');
                return;
            }
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Please enter a valid email address!');
                return;
            }
            
            
            let params = {
                name: name,
                email: email,
                message: message,
            };
            emailjs.send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", params)
                .then(function(response) {
                    alert('Thank you for your message! I will get back to you soon.');
                    contactForm.reset();
                }, function(error) {
                    alert('Failed to send message. Please try again later.');
                    console.error('EmailJS Error:', error);
                });
            

            // For now, just show an alert and reset the form
            alert('Terima kasih! Pesan Anda telah dikirim.');
            this.reset();
        });
    }
});