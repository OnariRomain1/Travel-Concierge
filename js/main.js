'use strict';

// Mobile navigation
function initializeNavigation() {
    const menuButton = document.querySelector('.menu');
    const navigation = document.querySelector('#nav');

    function closeMenu() {
        navigation.classList.remove('open');
        menuButton.setAttribute('aria-expanded', 'false');
    }

    menuButton.addEventListener('click', () => {
        const isOpen = navigation.classList.toggle('open');
        menuButton.setAttribute('aria-expanded', String(isOpen));
    });

    navigation.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', closeMenu);
    });
}

// Connect each package card to the inquiry form.
function initializePackageSelection() {
    const experienceField = document.querySelector('#experience');
    const inquirySection = document.querySelector('#plan');
    const nameField = document.querySelector('input[name="name"]');

    document.querySelectorAll('[data-trip]').forEach((button) => {
        button.addEventListener('click', () => {
            experienceField.value = button.dataset.trip;
            inquirySection.scrollIntoView({ behavior: 'smooth' });
            nameField.focus({ preventScroll: true });
        });
    });
}

// Format today's local date for the HTML date input.
function getLocalDate() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
}

function buildInquiryPreview(formData) {
    return `Inquiry preview: ${formData.get('name')}, your ` +
        `${formData.get('experience')} for ${formData.get('travelers')} ` +
        `traveler(s), starting ${formData.get('date')}, with a budget of ` +
        `${formData.get('budget')}, is ready to review. No request has been sent.`;
}

// Preview only: no network requests or persistent storage.
function initializeInquiryForm() {
    const form = document.querySelector('#trip-form');
    const dateField = form.querySelector('[name="date"]');
    const result = document.querySelector('#result');

    dateField.min = getLocalDate();

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        const formData = new FormData(form);
        result.textContent = buildInquiryPreview(formData);
        result.hidden = false;
        result.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
}

// Entry point: the deferred script runs after HTML parsing.
initializeNavigation();
initializePackageSelection();
initializeInquiryForm();
