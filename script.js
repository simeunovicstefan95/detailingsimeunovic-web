// Godina u footeru
document.getElementById('year').textContent = new Date().getFullYear();

// Promena pozadine navigacije pri skrolovanju
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobilni meni
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Automatsko biranje paketa klikom na dugme u cenovniku
document.querySelectorAll('.select-pkg').forEach(btn => {
    btn.addEventListener('click', function() {
        const pkgName = this.getAttribute('data-pkg');
        const select = document.getElementById('service');
        select.value = pkgName;
    });
});

// Slanje upita direktno na tvoj WhatsApp (064 025 1176)
document.getElementById('bookingForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const phoneNumber = "381640251176";

    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const car = document.getElementById('car').value;
    const service = document.getElementById('service').value;
    const message = document.getElementById('message').value;

    const text = `Pozdrav Simeunović Detailing! Želim da zakažem termin:%0A%0A` +
                 `*Ime:* ${name}%0A` +
                 `*Telefon:* ${phone}%0A` +
                 `*Vozilo:* ${car}%0A` +
                 `*Usluga:* ${service}%0A` +
                 `*Napomena:* ${message || 'Nema'}`;

    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${text}`;
    window.open(whatsappUrl, '_blank');
});