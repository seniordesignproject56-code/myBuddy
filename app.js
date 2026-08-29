/**
 * SDP Portfolio Interactions & Navigation Logic
 * School of Automation & Robotics, KLE Tech
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavbarScroll();
  initActiveNavSpy();
});

/**
 * Update navbar styling on scroll
 */
function initNavbarScroll() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

/**
 * Highlight active nav link depending on current scroll position
 */
function initActiveNavSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    const scrollPosition = window.scrollY + 120;

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}

/**
 * Copy USN to Clipboard and trigger toast feedback
 * @param {string} text - USN to copy
 * @param {HTMLElement} element - Clicked element
 */
function copyUSN(text, element) {
  if (!navigator.clipboard) {
    // Fallback for older browsers
    const textArea = document.createElement('textarea');
    textArea.value = text;
    document.body.appendChild(textArea);
    textArea.select();
    try {
      document.execCommand('copy');
      showToast(`Copied ${text} to clipboard!`);
    } catch (err) {
      showToast(`USN: ${text}`);
    }
    document.body.removeChild(textArea);
    return;
  }

  navigator.clipboard.writeText(text).then(() => {
    showToast(`Copied USN ${text} to clipboard!`);
    
    // Quick micro-pulse feedback on badge
    if (element) {
      const origText = element.innerHTML;
      element.style.transform = 'scale(0.96)';
      setTimeout(() => {
        element.style.transform = 'scale(1)';
      }, 150);
    }
  }).catch(() => {
    showToast(`USN: ${text}`);
  });
}

/**
 * Display toast notification
 * @param {string} msg - Message to display
 */
let toastTimeout;
function showToast(msg) {
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toastMessage');
  if (!toast || !toastMessage) return;

  toastMessage.textContent = msg;
  toast.classList.add('show');

  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.remove('show');
  }, 2800);
}
