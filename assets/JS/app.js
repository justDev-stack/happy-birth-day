// Interactions for modals, typing effect, video, and gallery tabs
(function () {
  const MODAL_MESSAGE_ID = 'messageModal';
  const MODAL_VIDEO_ID = 'videoModal';
  const MODAL_GALLERY_ID = 'galleryModal';

  const body = document.body;
  const modals = document.querySelectorAll('.modal');
  const triggers = document.querySelectorAll('[data-modal-target]');
  const closeButtons = document.querySelectorAll('[data-modal-close]');
  const messageElement = document.getElementById('messageText');
  const videoElement = document.getElementById('birthdayVideo');

  // Message typing animation (smooth per-letter with line breaks)
  const messageLines = [
    'HAPPY BIRTDAY BES ETO D NA TO BIRO HAHAHAHHAHA',
    'NEXT YEAR NLNG YUNG MEME YUNG MESSAGE KO SAYO',
    'NASA VIDEO HANAPIN MO NLNG SA MGA GIFS',
    '',
    'FROM: CELHERSON',
  ];

  const fullMessage = messageLines.join('\n');

  let typingIndex = 0;
  let typingTimer = null;

  function startMessageTyping() {
    if (!messageElement) return;
    clearInterval(typingTimer);
    typingIndex = 0;
    messageElement.textContent = '';

    typingTimer = setInterval(() => {
      if (typingIndex >= fullMessage.length) {
        clearInterval(typingTimer);
        return;
      }
      messageElement.textContent += fullMessage.charAt(typingIndex++);
    }, 55);
  }

  function stopMessageTyping() {
    if (typingTimer) {
      clearInterval(typingTimer);
      typingTimer = null;
    }
  }

  function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;

    modal.classList.add('is-visible');
    if (!body.classList.contains('modal-open')) {
      body.classList.add('modal-open');
    }

    if (modalId === MODAL_MESSAGE_ID) {
      startMessageTyping();
    }

    if (modalId === MODAL_VIDEO_ID && videoElement) {
      videoElement.currentTime = 0;
      videoElement.play().catch(() => {});
    }
  }

  function closeModal(modal) {
    if (!modal) return;
    modal.classList.remove('is-visible');

    if (!document.querySelector('.modal.is-visible')) {
      body.classList.remove('modal-open');
    }

    if (modal.id === MODAL_MESSAGE_ID) {
      stopMessageTyping();
    }

    if (modal.id === MODAL_VIDEO_ID && videoElement) {
      videoElement.pause();
    }
  }

  // Open modals from GIF clicks
  triggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const targetId = trigger.getAttribute('data-modal-target');
      if (targetId) {
        openModal(targetId);
      }
    });
  });

  // Close buttons
  closeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const modal = btn.closest('.modal');
      if (modal) {
        closeModal(modal);
      }
    });
  });

  // Overlay clicks
  modals.forEach((modal) => {
    const overlay = modal.querySelector('.modal__overlay');
    if (overlay) {
      overlay.addEventListener('click', () => closeModal(modal));
    }
  });

  // Escape key closes any open modal
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      const openModals = document.querySelectorAll('.modal.is-visible');
      openModals.forEach((modal) => closeModal(modal));
    }
  });

  // Gallery tabs
  const tabButtons = document.querySelectorAll('[data-gallery-tab]');
  const galleryItems = document.querySelectorAll('.gallery-grid [data-category]');

  tabButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const category = button.getAttribute('data-gallery-tab');
      tabButtons.forEach((btn) => {
        btn.classList.toggle('is-active', btn === button);
      });

      galleryItems.forEach((item) => {
        const itemCategory = item.getAttribute('data-category');
        const show = category === 'all' || itemCategory === category;
        item.style.display = show ? '' : 'none';
      });
    });
  });
})();
