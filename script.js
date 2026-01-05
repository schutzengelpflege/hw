// Form validation and submission handling
document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('contactForm');
    const successMessage = document.getElementById('successMessage');

    // Form field references
    const nameInput = document.getElementById('name');
    const phoneInput = document.getElementById('phone');
    const emailInput = document.getElementById('email');
    const wohnortInput = document.getElementById('wohnort');
    const pflegegradSelect = document.getElementById('pflegegrad');

    // Error message references
    const nameError = document.getElementById('nameError');
    const phoneError = document.getElementById('phoneError');
    const emailError = document.getElementById('emailError');
    const wohnortError = document.getElementById('wohnortError');
    const pflegegradError = document.getElementById('pflegegradError');

    // Validation functions
    function validateName(name) {
        return name.trim().length >= 2;
    }

    function validatePhone(phone) {
        // Remove spaces and special characters for validation
        const cleanPhone = phone.replace(/[\s\-\(\)]/g, '');
        return cleanPhone.length >= 6;
    }

    function validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    function validateWohnort(wohnort) {
        return wohnort.trim().length >= 2;
    }

    function validatePflegegrad(pflegegrad) {
        return pflegegrad !== '';
    }

    // Real-time validation
    nameInput.addEventListener('blur', function () {
        if (!validateName(this.value)) {
            this.classList.add('error');
            nameError.textContent = 'Bitte geben Sie einen gültigen Namen ein.';
        } else {
            this.classList.remove('error');
            nameError.textContent = '';
        }
    });

    phoneInput.addEventListener('blur', function () {
        if (!validatePhone(this.value)) {
            this.classList.add('error');
            phoneError.textContent = 'Bitte geben Sie eine gültige Telefonnummer ein.';
        } else {
            this.classList.remove('error');
            phoneError.textContent = '';
        }
    });

    emailInput.addEventListener('blur', function () {
        // Only validate if a value is provided (optional field)
        if (this.value.trim() !== '' && !validateEmail(this.value)) {
            this.classList.add('error');
            emailError.textContent = 'Bitte geben Sie eine gültige E-Mail-Adresse ein.';
        } else {
            this.classList.remove('error');
            emailError.textContent = '';
        }
    });

    wohnortInput.addEventListener('blur', function () {
        if (!validateWohnort(this.value)) {
            this.classList.add('error');
            wohnortError.textContent = 'Bitte geben Sie einen gültigen Wohnort ein.';
        } else {
            this.classList.remove('error');
            wohnortError.textContent = '';
        }
    });

    pflegegradSelect.addEventListener('change', function () {
        if (!validatePflegegrad(this.value)) {
            this.classList.add('error');
            pflegegradError.textContent = 'Bitte wählen Sie einen Pflegegrad aus.';
        } else {
            this.classList.remove('error');
            pflegegradError.textContent = '';
        }
    });

    // Remove error styling on input
    [nameInput, phoneInput, emailInput, wohnortInput, pflegegradSelect].forEach(field => {
        field.addEventListener('input', function () {
            this.classList.remove('error');
        });
    });

    // Form submission
    form.addEventListener('submit', function (e) {
        e.preventDefault();

        // Clear previous errors
        [nameInput, phoneInput, emailInput, wohnortInput, pflegegradSelect].forEach(field => {
            field.classList.remove('error');
        });
        [nameError, phoneError, emailError, wohnortError, pflegegradError].forEach(error => {
            error.textContent = '';
        });

        // Validate all fields
        let isValid = true;

        if (!validateName(nameInput.value)) {
            nameInput.classList.add('error');
            nameError.textContent = 'Bitte geben Sie einen gültigen Namen ein.';
            isValid = false;
        }

        if (!validatePhone(phoneInput.value)) {
            phoneInput.classList.add('error');
            phoneError.textContent = 'Bitte geben Sie eine gültige Telefonnummer ein.';
            isValid = false;
        }

        // Validate email only if provided (optional field)
        if (emailInput.value.trim() !== '' && !validateEmail(emailInput.value)) {
            emailInput.classList.add('error');
            emailError.textContent = 'Bitte geben Sie eine gültige E-Mail-Adresse ein.';
            isValid = false;
        }
        if (!validateWohnort(wohnortInput.value)) {
            wohnortInput.classList.add('error');
            wohnortError.textContent = 'Bitte geben Sie einen gültigen Wohnort ein.';
            isValid = false;
        }

        if (!validatePflegegrad(pflegegradSelect.value)) {
            pflegegradSelect.classList.add('error');
            pflegegradError.textContent = 'Bitte wählen Sie einen Pflegegrad aus.';
            isValid = false;
        }

        // If form is valid, send email and show success message
        if (isValid) {
            // Show loading state
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.textContent;
            submitBtn.textContent = 'Sende...';
            submitBtn.disabled = true;

            const templateParams = {
                to_name: 'Schutzengel Pflege',
                from_name: nameInput.value,
                phone: phoneInput.value,
                email: emailInput.value || 'Nicht angegeben',
                wohnort: wohnortInput.value,
                pflegegrad: pflegegradSelect.value,
                message: 'Neue Kontaktanfrage über die Hauswirtschaft-Webseite'
            };

            // Send via EmailJS
            emailjs.send('service_ih3pfu4', 'template_6f2mwgn', templateParams)
                .then(function () {
                    console.log('SUCCESS!');
                    form.style.display = 'none';
                    successMessage.classList.add('show');
                    successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }, function (error) {
                    console.log('FAILED...', error);
                    alert('Entschuldigung, es gab einen Fehler beim Senden. Bitte versuchen Sie es später erneut oder rufen Sie uns direkt an.');
                    submitBtn.textContent = originalBtnText;
                    submitBtn.disabled = false;
                });
        } else {
            // Scroll to first error
            const firstError = form.querySelector('.error');
            if (firstError) {
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
                firstError.focus();
            }
        }
    });

    // Smooth scroll for CTA button
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // Add scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe service cards
    document.querySelectorAll('.service-card').forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `all 0.5s ease-out ${index * 0.1}s`;
        observer.observe(card);
    });
});
