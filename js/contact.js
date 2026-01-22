// Contact Form
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value;

        // Simple validation
        if (!name || !email || !subject || !message) {
            alert('Veuillez remplir tous les champs obligatoires');
            return;
        }

        // Here you would normally send the form data to a server
        alert(`Merci ${name}! Votre message a été envoyé avec succès.`);
        contactForm.reset();
    });
}