/* 
   ASMS Landing Page Interactions
*/

document.addEventListener('DOMContentLoaded', () => {

    // 1. Navigation Scroll Effect
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 2. Mobile Menu Toggle (Basic)
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    menuToggle?.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        // Simple toggle for mobile - CSS for .active would be needed for a full menu
    });

    // 3. Scroll Animations (Intersection Observer)
    const observerOptions = {
        threshold: 0.1
    };

    const animateOnScroll = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                animateOnScroll.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Apply to elements with animate-up class
    document.querySelectorAll('.animate-up, .feature-card, .gallery-item').forEach(el => {
        animateOnScroll.observe(el);
    });

    // 4. Demo Form Handling
    const demoForm = document.getElementById('demoForm');
    const demoSuccess = document.getElementById('demoSuccess');
    const userEmailInput = document.getElementById('demo-email');

    demoForm?.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const email = userEmailInput.value;
        if (!email) return;

        // Show loading state on button
        const btn = demoForm.querySelector('button');
        const originalText = btn.textContent;
        btn.disabled = true;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending Details...';

        // --- EMAILJS CONFIGURATION ---
        // Replace these with your actual IDs from EmailJS Dashboard
        const SERVICE_ID = "service_c5nhg6w";
        const TEMPLATE_ID = "template_s0nx3jb";
        const PUBLIC_KEY = "Eb7iO5h0jHAmQcrl9";

        try {
            // Initialize EmailJS - Correct format for v4
            emailjs.init({
                publicKey: PUBLIC_KEY,
            });

            // Send parameters to the template
            const templateParams = {
                user_email: email,
                reply_to: 'codextrafreelancer@gmail.com'
            };

            const response = await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams);

            if (response.status === 200) {
                // Hide form, show success
                demoForm.classList.add('hidden');
                demoSuccess.classList.remove('hidden');
            } else {
                throw new Error(response.text || 'Failed to send email');
            }
        } catch (error) {
            console.error('EmailJS Error:', error);
            // Provide a more detailed error message to help the user debug
            const errorMsg = error?.text || error?.message || 'Unknown error';
            alert(`EmailJS Error: ${errorMsg}\n\nCommon fixes:\n1. Ensure Public Key, Service ID, and Template ID are 100% correct.\n2. Ensure your Email Service is "Active" in EmailJS Dashboard.\n3. Check if you reached your daily free limit (200 emails).`);
            
            btn.disabled = false;
            btn.textContent = originalText;
        }
    });

    // 5. Smooth Scroll for all anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80, // Account for fixed header
                    behavior: 'smooth'
                });
            }
        });
    });
});
