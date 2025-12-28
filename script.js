

        // Initialize
        document.addEventListener('DOMContentLoaded', function() {

            // Loading screen
            setTimeout(() => {
                document.querySelector('.loading').classList.add('hidden');
            }, 1000);

            // Navbar scroll effect
            window.addEventListener('scroll', function() {
                const navbar = document.querySelector('.navbar');
                if (window.scrollY > 50) {
                    navbar.classList.add('scrolled');
                } else {
                    navbar.classList.remove('scrolled');
                }
            });

            // Back to top button
            const backToTopBtn = document.getElementById('backToTop');
            window.addEventListener('scroll', function() {
                if (window.scrollY > 300) {
                    backToTopBtn.classList.add('visible');
                } else {
                    backToTopBtn.classList.remove('visible');
                }
            });

            backToTopBtn.addEventListener('click', function(e) {
                e.preventDefault();
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            });

            // Smooth scrolling for navigation links
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function(e) {
                    e.preventDefault();
                    
                    const targetId = this.getAttribute('href');
                    if (targetId === '#') return;
                    
                    const targetElement = document.querySelector(targetId);
                    if (targetElement) {
                        targetElement.scrollIntoView({
                            behavior: 'smooth'
                        });
                        
                        // Close mobile menu if open
                        const navbarCollapse = document.querySelector('.navbar-collapse');
                        if (navbarCollapse.classList.contains('show')) {
                            navbarCollapse.classList.remove('show');
                        }
                    }
                });
            });

            // Fade-in animation on scroll
            const fadeElements = document.querySelectorAll('.fade-in');
            
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        observer.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.1
            });
            
            fadeElements.forEach(el => {
                observer.observe(el);
            });

            // Counter animation for stats
            const counterElements = document.querySelectorAll('.stat-number');
            
            const counterObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const target = parseInt(entry.target.getAttribute('data-target'));
                        let count = 0;
                        const increment = target / 50;
                        const timer = setInterval(() => {
                            count += increment;
                            if (count >= target) {
                                entry.target.textContent = target.toLocaleString();
                                clearInterval(timer);
                            } else {
                                entry.target.textContent = Math.floor(count).toLocaleString();
                            }
                        }, 30);
                        counterObserver.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.5
            });
            
            counterElements.forEach(el => {
                counterObserver.observe(el);
            });

            // Appointment form submission
            const appointmentForm = document.getElementById('appointmentForm');
            if (appointmentForm) {
                appointmentForm.addEventListener('submit', function(e) {
                    e.preventDefault();
                    
                    // Show success message
                    const formData = new FormData(this);
                    const formValues = {};
                    formData.forEach((value, key) => {
                        formValues[key] = value;
                    });
                    
                    console.log('Appointment submitted:', formValues);
                    
                    // Reset form
                    this.reset();
                    
                    // Show success alert
                    const alert = document.createElement('div');
                    alert.className = 'alert alert-success mt-4';
                    alert.innerHTML = 'Appointment submitted successfully! We will contact you soon.';
                    
                    this.appendChild(alert);
                    
                    // Remove alert after 5 seconds
                    setTimeout(() => {
                        alert.remove();
                    }, 5000);
                });
            }
        });