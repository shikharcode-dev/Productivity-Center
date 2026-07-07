export function initTheme() {
    const themeBtn = document.getElementById('theme-btn');
    const body = document.getElementById('body');
    const icon = themeBtn.querySelector('i');

    // 1. Check Local Storage to see if they already picked Light Mode before
    const savedTheme = localStorage.getItem('pro-dash-theme');
    
    if (savedTheme === 'light') {
        body.classList.add('light-theme');
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    }

    // 2. Listen for the Click
    themeBtn.addEventListener('click', () => {
        // Toggle the class on the body element
        body.classList.toggle('light-theme');
        
        // Check which mode we are in now, and update the icon + storage
        if (body.classList.contains('light-theme')) {
            localStorage.setItem('pro-dash-theme', 'light');
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        } else {
            localStorage.setItem('pro-dash-theme', 'dark');
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        }
    });
}