// File: /css 1/script - Copy.js (Cleaned Version)

// This file is a cleaned version of the original 'script - Copy.js'.
// Most functionalities have been moved to or are already present in 'script.js'.
// This file can be removed or kept as a reference if needed.

// Performance optimization: Debounce scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply debounce to scroll-heavy functions
const debouncedScrollHandler = debounce(() => {
    // Any heavy scroll operations can go here
}, 10);

window.addEventListener('scroll', debouncedScrollHandler);

// Console welcome message
console.log(`
🚀 Welcome to Muh.Devara Hmw's Portfolio!
💼 Web Developer & UI Designer
📧 Contact: defarahermawan@mail.com
🌟 Built with love and code!
`);