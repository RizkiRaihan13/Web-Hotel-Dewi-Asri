// DOM Elements
const navbar = document.querySelector('.navbar');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Sticky Navbar Effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile Menu Toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close Mobile Menu when Link Clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth Scroll for Anchor Links (polishing standard behavior)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 70, // Offset for sticky header
                behavior: 'smooth'
            });
        }
    });
});

// Booking Form Handling
const bookingForm = document.querySelector('.booking-form');
if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const whatsapp = document.getElementById('whatsapp').value;
        const checkin = document.getElementById('checkin').value;
        const checkout = document.getElementById('checkout').value;
        const guests = document.getElementById('guests').value;
        const roomType = document.getElementById('room-type').value;
        const notes = document.getElementById('notes').value;

        // Format Message for WhatsApp
        const message = `Halo Hotel Dewi Asri, saya ingin reservasi kamar:
        
Nama: ${name}
Email: ${email}
WhatsApp: ${whatsapp}
Check-In: ${checkin}
Check-Out: ${checkout}
Jumlah Tamu: ${guests} Orang
Tipe Kamar: ${roomType}
Catatan: ${notes}

Mohon konfirmasi ketersediaannya. Terima kasih.`;

        // Encode message for URL
        const encodedMessage = encodeURIComponent(message);

        // Hotel's WhatsApp Number (Replace with actual number)
        const phoneNumber = '6281234567890';

        // Open WhatsApp
        window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');

        // Optional: Reset form
        bookingForm.reset();
    });
}

// Reveal Animations on Scroll
const revealElements = document.querySelectorAll('.feature-card, .room-card, .facility-item, .gallery-item');

const revealOnScroll = () => {
    const windowHeight = window.innerHeight;
    const elementVisible = 150;

    revealElements.forEach((el) => {
        const elementTop = el.getBoundingClientRect().top;

        if (elementTop < windowHeight - elementVisible) {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }
    });
};

// Initial Style for Reveal Elements
revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease-out';
});

window.addEventListener('scroll', revealOnScroll);
// Trigger once on load
revealOnScroll();

// Scroll Spy: Active Link Switching
const sections = document.querySelectorAll('section, footer');

window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        // -100 offset to trigger slightly before the section hits top
        if (pageYOffset >= (sectionTop - 100)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(li => {
        li.classList.remove('active');
        if (li.getAttribute('href').includes(current)) {
            li.classList.add('active');
        }
    });
});

// Room Slider Logic
document.querySelectorAll('.room-slider').forEach(slider => {
    const wrapper = slider.querySelector('.slider-wrapper');
    const prevBtn = slider.querySelector('.prev');
    const nextBtn = slider.querySelector('.next');

    // We scroll by the width of the slider
    nextBtn.addEventListener('click', () => {
        wrapper.scrollLeft += wrapper.clientWidth;
    });

    prevBtn.addEventListener('click', () => {
        wrapper.scrollLeft -= wrapper.clientWidth;
    });
});
