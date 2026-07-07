export function initNavigation() {
    const menuBtns = document.querySelectorAll('.menu-btn');
    const pages = document.querySelectorAll('.page');

    menuBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            // Get the target page ID from the clicked button
            const targetTab = btn.getAttribute('data-tab');

            // 1. Reset all buttons, then highlight the clicked one
            menuBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // 2. Hide all pages, then reveal the target page
            pages.forEach(page => page.classList.add('hidden'));
            document.getElementById(targetTab).classList.remove('hidden');
        });
    });
}