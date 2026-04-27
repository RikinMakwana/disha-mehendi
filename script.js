// Form Submission Logic
const WHATSAPP_NUMBER = "8320627296";

// Service Booking Form
const serviceForm = document.getElementById('serviceForm');
if (serviceForm) {
    serviceForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('sName').value;
        const phone = document.getElementById('sPhone').value;
        const type = document.getElementById('sType').value;
        const date = document.getElementById('sDate').value;
        const message = document.getElementById('sMessage').value;
        
        const text = `Hello, my name is ${name}. I want ${type}. My event date is ${date}. Message: ${message}`;
        const encodedText = encodeURIComponent(text);
        
        window.open(`https://wa.me/91${WHATSAPP_NUMBER}?text=${encodedText}`, '_blank');
    });
}

// Student Enquiry Form
const studentForm = document.getElementById('studentForm');
if (studentForm) {
    studentForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('eName').value;
        const level = document.getElementById('eLevel').value;
        const message = document.getElementById('eMessage').value;
        
        const text = `Hello, I am ${name}. I want to join mehendi classes. Level: ${level}. Message: ${message}`;
        const encodedText = encodeURIComponent(text);
        
        window.open(`https://wa.me/91${WHATSAPP_NUMBER}?text=${encodedText}`, '_blank');
    });
}

// Navbar Scroll Effect
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Simple Mobile Menu Toggle
const mobileBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');

if (mobileBtn && navLinks) {
    mobileBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, observerOptions);

document.querySelectorAll('section > *').forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(20px)";
    el.style.transition = "all 0.6s ease-out";
    observer.observe(el);
});
