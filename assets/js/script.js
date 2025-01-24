// assets/js/script.js

/*******************************
 * 1) PAGE NAVIGATION
 *******************************/
const navLinks = document.querySelectorAll('.nav-link');
const pages = document.querySelectorAll('.page');

navLinks.forEach((button) => {
  button.addEventListener('click', () => {
    // 1) Deactivate all nav buttons
    navLinks.forEach((btn) => btn.classList.remove('active'));
    // 2) Activate clicked nav button
    button.classList.add('active');

    // 3) Hide all page sections
    pages.forEach((page) => page.classList.remove('active'));
    // 4) Show the matching page
    const pageName = button.getAttribute('data-page-btn'); // e.g. "about", "cv", "contact"
    const targetPage = document.querySelector(`[data-page="${pageName}"]`);
    if (targetPage) {
      targetPage.classList.add('active');
    }
  });
});

/*******************************
 * 2) SIDEBAR "SHOW CONTACTS" TOGGLE
 *******************************/
// If you have a "Show Contacts" button in the sidebar:
const sidebarBtn = document.querySelector('[data-sidebar-btn]');
const sidebarMore = document.querySelector('.sidebar-info_more');

if (sidebarBtn && sidebarMore) {
  sidebarBtn.addEventListener('click', () => {
    // Toggle the 'active' class on the hidden contact info section
    sidebarMore.classList.toggle('active');
  });
}
