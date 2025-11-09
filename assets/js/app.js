// Home Page JavaScript

function startNavigation() {
    // Clear any previous navigation state
    sessionStorage.removeItem('navigationState');

    // Navigate to scanner page
    window.location.href = 'scan.html';
}

// Add smooth entrance animation when page loads
document.addEventListener('DOMContentLoaded', function() {
    const heroSection = document.querySelector('.hero-section');
    const infoSection = document.querySelector('.info-section');

    if (heroSection) {
        heroSection.style.opacity = '0';
        heroSection.style.transform = 'translateY(20px)';

        setTimeout(() => {
            heroSection.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            heroSection.style.opacity = '1';
            heroSection.style.transform = 'translateY(0)';
        }, 100);
    }

    if (infoSection) {
        infoSection.style.opacity = '0';
        infoSection.style.transform = 'translateY(20px)';

        setTimeout(() => {
            infoSection.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            infoSection.style.opacity = '1';
            infoSection.style.transform = 'translateY(0)';
        }, 300);
    }
});
