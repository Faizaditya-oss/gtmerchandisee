// Ambil elemen hamburger button dan mobile menu
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

// Toggle menu saat hamburger button diklik
hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

// Tutup menu saat salah satu link diklik
const mobileLinks = mobileMenu.querySelectorAll('a');
mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
    });
});