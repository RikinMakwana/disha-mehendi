// --- Settings ---
const WHATSAPP_NUMBER = "8320627296";

// --- Form Submissions ---

// Service Booking Form
const serviceForm = document.getElementById('serviceForm');
if (serviceForm) {
    serviceForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('sName')?.value || "";
        const phone = document.getElementById('sPhone')?.value || "";
        const type = document.getElementById('sType')?.value || "";
        const date = document.getElementById('sDate')?.value || "";
        const message = document.getElementById('sMessage')?.value || "";
        
        if (!name || !type) {
            alert("Please fill in the required fields (Name and Service Type).");
            return;
        }

        const text = `Hello, my name is ${name}. I want to book ${type} for ${date}. Contact: ${phone}. Message: ${message}`;
        const encodedText = encodeURIComponent(text);
        
        alert("Redirecting to WhatsApp...");
        window.open(`https://wa.me/91${WHATSAPP_NUMBER}?text=${encodedText}`, '_blank');
    });
}

// Student Enquiry Form
const studentForm = document.getElementById('studentForm');
if (studentForm) {
    studentForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('eName')?.value.trim() || "";
        const mode = document.getElementById('eMode')?.value || "";
        const level = document.getElementById('eLevel')?.value || "";
        const message = document.getElementById('eMessage')?.value.trim() || "";
        
        // Validate required fields (Name, Level, Mode)
        if (!name || !level || !mode) {
            alert("Please fill in the required fields (Name, Mode and Course Level).");
            return;
        }

        // Show alert as requested
        alert("Redirecting to WhatsApp...");

        // Message format: "Hello, I am [Name]. I want to join mehendi classes. Mode: [Mode]. Level: [Level]. Message: [Message]"
        const text = `Hello, I am ${name}. I want to join mehendi classes. Mode: ${mode}. Level: ${level}. Message: ${message}`;
        const encodedText = encodeURIComponent(text);
        
        // Open WhatsApp in a new tab
        window.open(`https://wa.me/91${WHATSAPP_NUMBER}?text=${encodedText}`, '_blank');
    });
}

// --- Lightbox Functionality ---

function openLightbox(element) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const imgSrc = element.querySelector('img').src;
    
    lightboxImg.src = imgSrc;
    lightbox.style.display = 'flex';
    setTimeout(() => {
        lightbox.classList.add('active');
    }, 10);
    document.body.style.overflow = 'hidden'; // Prevent scroll
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('active');
    setTimeout(() => {
        lightbox.style.display = 'none';
    }, 400);
    document.body.style.overflow = ''; // Restore scroll
}

// Global scope if needed for inline onclick
window.openLightbox = openLightbox;
window.closeLightbox = closeLightbox;

// --- Navbar Effects ---

window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// --- Mobile Menu ---

const mobileBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');

if (mobileBtn && navLinks) {
    mobileBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = mobileBtn.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.setAttribute('data-lucide', 'x');
        } else {
            icon.setAttribute('data-lucide', 'menu');
        }
        lucide.createIcons();
    });

    // Close menu on link click
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            mobileBtn.querySelector('i').setAttribute('data-lucide', 'menu');
            lucide.createIcons();
        });
    });
}

// --- Scroll Reveal Animations ---

const observerOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
};

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            revealObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

// Add animation classes and observe
document.querySelectorAll('section, .trust-item, .service-card, .gallery-item, .testimonial-card').forEach(el => {
    el.classList.add('reveal-on-scroll');
    revealObserver.observe(el);
});

// CSS for reveal added here dynamically or in style.css
const style = document.createElement('style');
style.textContent = `
    .reveal-on-scroll {
        opacity: 0;
        transform: translateY(40px);
        transition: all 0.8s cubic-bezier(0.165, 0.84, 0.44, 1);
    }
    .revealed {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;
document.head.appendChild(style);

