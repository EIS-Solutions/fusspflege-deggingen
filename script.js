document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Mobile Menü Logik ---
    const menuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');

    if (menuButton && mobileMenu) {
        menuButton.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
            const iconPath = menuButton.querySelector('path');
            if (mobileMenu.classList.contains('hidden')) {
                iconPath.setAttribute('d', 'M4 6h16M4 12h16m-7 6h7');
            } else {
                iconPath.setAttribute('d', 'M6 18L18 6M6 6l12 12');
            }
        });

        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
                menuButton.querySelector('path').setAttribute('d', 'M4 6h16M4 12h16m-7 6h7');
            });
        });
    }

    // --- 2. Kontaktformular Logik ---
    const contactForm = document.querySelector('.contact-form');
    const formMessage = document.getElementById('form-message');

    if (contactForm && formMessage) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault(); 
            const formData = new FormData(contactForm);
            const submitBtn = contactForm.querySelector('.form-submit-btn');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Wird gesendet...';
            submitBtn.disabled = true;
            formMessage.classList.add('hidden');

            try {
                // Sendet die Daten an send.php
                const response = await fetch('send.php', {
                    method: 'POST',
                    body: formData,
                });

                const result = await response.json(); 
                formMessage.classList.remove('hidden', 'success', 'error');

                if (result.success) {
                    formMessage.classList.add('success');
                    formMessage.textContent = 'Vielen Dank! Ihre Nachricht wurde erfolgreich gesendet.';
                    contactForm.reset(); 
                } else {
                    formMessage.classList.add('error');
                    formMessage.textContent = result.message || 'Es ist ein Fehler beim Senden aufgetreten. Bitte versuchen Sie es später erneut oder rufen Sie an.';
                }
            } catch (error) {
                formMessage.classList.remove('hidden', 'success');
                formMessage.classList.add('error');
                formMessage.textContent = 'Verbindungsfehler: Das Formular konnte nicht erreicht werden. Bitte rufen Sie direkt an.';
            } finally {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }
        });
    }


    // --- 3. Slideshow Logik (Automatischer Wechsel) ---
    let slideIndex = 1;
    let slideshowTimeout;

    // Hauptfunktion zum Anzeigen eines bestimmten Slides
    function showSlides(n) {
        let i;
        let slides = document.getElementsByClassName("mySlides");
        let dots = document.getElementsByClassName("dot");

        if (slides.length === 0) return; 

        // Index-Anpassung (von Ende zu Anfang, von Anfang zu Ende)
        if (n > slides.length) { slideIndex = 1 }
        if (n < 1) { slideIndex = slides.length }

        // Versteckt alle Slides und entfernt die 'active' Klasse von allen Dots
        for (i = 0; i < slides.length; i++) {
            slides[i].style.display = "none";  
        }
        for (i = 0; i < dots.length; i++) {
            dots[i].className = dots[i].className.replace(" active-dot", "");
        }

        // Zeigt den aktuellen Slide an und markiert den zugehörigen Dot
        slides[slideIndex-1].style.display = "block";  
        dots[slideIndex-1].className += " active-dot";

        // Setzt den automatischen Timer für den nächsten Slide (Timeout neu starten)
        clearTimeout(slideshowTimeout);
        slideshowTimeout = setTimeout(plusSlides, 5000, 1); // Wechselt alle 5 Sekunden (5000ms)
    }

    // Funktion zum Wechseln zum nächsten Slide (wird vom Timeout aufgerufen)
    function plusSlides(n) {
        showSlides(slideIndex += n);
    }

    // Funktion zum manuellen Wechseln über die Dots (wird im HTML aufgerufen)
    // Muss an window gehängt werden, damit es global erreichbar ist.
    window.currentSlide = function(n) {
        showSlides(slideIndex = n);
    }

    // Startet die Slideshow beim Laden der Seite
    if (document.getElementsByClassName("mySlides").length > 0) {
        showSlides(slideIndex);
    }
});
