// Mobile navigation, scroll effects, and booking form handling.
const mobileToggle = document.getElementById('mobile-toggle');
const siteNav = document.getElementById('site-nav');
const navLinks = document.querySelectorAll('.nav-link');
const backToTop = document.getElementById('back-to-top');
const revealElements = document.querySelectorAll('.reveal');
const bookingForm = document.getElementById('booking-form');
const formMessage = document.getElementById('form-message');

// Toggle mobile navigation menu.
mobileToggle.addEventListener('click', () => {
  siteNav.classList.toggle('open');
  mobileToggle.classList.toggle('open');
});

// Close mobile menu when a link is clicked.
navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    siteNav.classList.remove('open');
    mobileToggle.classList.remove('open');
  });
});

// Smooth scrolling to sections and active link highlight.
const sectionIds = ['home', 'about', 'services', 'plans', 'trainers', 'gallery', 'contact'];
const sections = sectionIds.map((id) => document.getElementById(id));

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY + window.innerHeight * 0.35;

  // Toggle back-to-top button visibility.
  if (window.scrollY > 500) {
    backToTop.classList.add('show');
  } else {
    backToTop.classList.remove('show');
  }

  // Highlight the active section link.
  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const link = document.querySelector(`.nav-link[href='#${section.id}']`);

    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      navLinks.forEach((item) => item.classList.remove('active'));
      link?.classList.add('active');
    }
  });

  // Reveal elements when they enter the viewport.
  revealElements.forEach((element) => {
    const elementTop = element.getBoundingClientRect().top;
    if (elementTop < window.innerHeight - 100) {
      element.classList.add('visible');
    }
  });
});

// Scroll to top button behavior.
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Form validation and localStorage booking storage.
bookingForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const duration = document.getElementById('duration').value;
  const startDate = document.getElementById('startDate').value;

  if (!name || !email || !phone || !duration || !startDate) {
    formMessage.textContent = 'Please complete every field to submit your request.';
    formMessage.style.color = '#ff6b6b';
    return;
  }

  const booking = {
    name,
    email,
    phone,
    duration,
    startDate,
    submittedAt: new Date().toISOString(),
  };

  // Save booking data temporarily in localStorage.
  const existingBookings = JSON.parse(localStorage.getItem('gymBookings') || '[]');
  existingBookings.push(booking);
  localStorage.setItem('gymBookings', JSON.stringify(existingBookings));

  formMessage.textContent = 'Thank you! Your membership request has been received. We will contact you shortly.';
  formMessage.style.color = '#8dffa4';
  bookingForm.reset();
});

// Initialize reveal animations on first load.
window.addEventListener('load', () => {
  revealElements.forEach((element) => {
    const elementTop = element.getBoundingClientRect().top;
    if (elementTop < window.innerHeight - 100) {
      element.classList.add('visible');
    }
  });
});

// If the user returns, log the stored booking count for demonstration.
const existingBookings = JSON.parse(localStorage.getItem('gymBookings') || '[]');
if (existingBookings.length > 0) {
  console.info(`2MoreHNFC: ${existingBookings.length} membership requests stored locally.`);
}
