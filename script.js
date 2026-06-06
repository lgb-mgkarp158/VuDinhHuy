/**
 * Digital Portfolio - Vũ Đình Huy
 * MSV: 25010134 | Sư phạm Khoa học tự nhiên
 * Trường Đại học Giáo dục, ĐHQGHN
 */

document.addEventListener('DOMContentLoaded', () => {
  const navItems = document.querySelectorAll('.nav-item');
  const sections = document.querySelectorAll('.section');

  function activateSection(targetId) {
    sections.forEach(s => s.classList.remove('active'));
    navItems.forEach(n => n.classList.remove('active'));

    const targetSection = document.getElementById(targetId);
    if (targetSection) targetSection.classList.add('active');

    const targetNav = document.getElementById('nav-' + targetId);
    if (targetNav) targetNav.classList.add('active');

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const href = item.getAttribute('href');
      if (href && href.startsWith('#')) {
        activateSection(href.substring(1));
      }
    });
  });

  // Keyboard navigation (arrow keys)
  const sectionIds = ['intro', 'practices', 'reflection', 'skills', 'conclusion'];
  document.addEventListener('keydown', (e) => {
    const activeSection = document.querySelector('.section.active');
    if (!activeSection) return;
    const currentIdx = sectionIds.indexOf(activeSection.id);
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      const nextIdx = Math.min(currentIdx + 1, sectionIds.length - 1);
      activateSection(sectionIds[nextIdx]);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      const prevIdx = Math.max(currentIdx - 1, 0);
      activateSection(sectionIds[prevIdx]);
    }
  });

  // Nature Tech Console Greeting
  console.log('%c🌿 Portfolio Vũ Đình Huy | Sư phạm KHTN | UEd-VNU', 
    'color: #0d9488; font-size: 14px; font-family: sans-serif; font-weight: bold;');
  console.log('%c* System ready *', 'color: #d97706; font-family: monospace;');
});
