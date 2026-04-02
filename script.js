// Wait for DOM content to finish loading
document.addEventListener("DOMContentLoaded", () => {
    
    // --- Mobile Menu Toggle ---
    const hamburger = document.querySelector(".hamburger");
    const navLinks = document.querySelector(".nav-links");

    if (hamburger) {
        hamburger.addEventListener("click", () => {
            navLinks.classList.toggle("active");
            // Toggle hamburger icon between bars and times (close)
            const icon = hamburger.querySelector("i");
            if (icon.classList.contains("fa-bars")) {
                icon.classList.remove("fa-bars");
                icon.classList.add("fa-xmark");
            } else {
                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");
            }
        });
    }

    // Close mobile menu on click link
    document.querySelectorAll(".nav-links li a").forEach(link => {
        link.addEventListener("click", () => {
            if (navLinks.classList.contains("active")) {
                navLinks.classList.remove("active");
                const icon = hamburger.querySelector("i");
                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");
            }
        });
    });

    // --- Smooth Scrolling ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);

            if (targetElement) {
                // Account for fixed navbar
                const navHeight = document.querySelector('nav').offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - navHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- Intersection Observer for Scroll Animations ---
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const targetObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            // Once the element intersects, we add the visible class to fade it in
            if (entry.isIntersecting) {
                entry.target.classList.add("section-visible");
                // Optional: stop observing once it has faded in
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const hiddenSections = document.querySelectorAll(".section-hidden");
    hiddenSections.forEach(section => {
        targetObserver.observe(section);
    });

    // --- Dynamic Navbar Background ---
    const navbar = document.querySelector("nav");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.style.background = "rgba(5, 5, 5, 0.9)";
            navbar.style.boxShadow = "0 4px 30px rgba(0,0,0,0.5)";
        } else {
            navbar.style.background = "rgba(5, 5, 5, 0.7)";
            navbar.style.boxShadow = "none";
        }
    });

});
