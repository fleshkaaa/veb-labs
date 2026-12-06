// 1. Зберігання даних про ОС та браузер у localStorage
function saveAndDisplaySystemInfo() {
  const systemData = {
    userAgent: navigator.userAgent,
    platform: navigator.platform || 'Невідома ОС',
    language: navigator.language,
    cookiesEnabled: navigator.cookieEnabled ? 'Увімкнено' : 'Вимкнено',
    screenResolution: `${window.screen.width}x${window.screen.height}`
  };

  localStorage.setItem('osAndBrowserInfo', JSON.stringify(systemData));

  const footerInfo = document.getElementById('system-info');
  let outputHtml = '<strong>Дані з localStorage:</strong><br>';

  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    const value = localStorage.getItem(key);
    outputHtml += `<span>[${key}]: ${value}</span><br>`;
  }

  footerInfo.innerHTML = outputHtml;
}

// 2. Отримання відгуків із сервера (Варіант 6)
const VARIANT_NUMBER = 6;

async function loadComments() {
  const container = document.getElementById('comments-container');

  try {
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/posts/${VARIANT_NUMBER}/comments`
    );

    if (!response.ok) {
      throw new Error(`Помилка HTTP: ${response.status}`);
    }

    const comments = await response.json();
    container.innerHTML = '';

    comments.forEach((comment) => {
      const card = document.createElement('div');
      card.className = 'comment-card';
      card.innerHTML = `
        <h4>${comment.name}</h4>
        <span class="comment-email">${comment.email}</span>
        <p>${comment.body}</p>
      `;
      container.appendChild(card);
    });
  } catch (error) {
    container.innerHTML = `<p>Не вдалося завантажити відгуки: ${error.message}</p>`;
  }
}

// 3. Модальне вікно форми через 1 хвилину (60 000 мс)
function setupFeedbackModal() {
  const modal = document.getElementById('feedback-modal');
  const closeBtn = document.getElementById('close-modal');

  setTimeout(() => {
    modal.classList.remove('hidden');
  }, 60000);

  document.getElementById('open-modal').addEventListener('click', () => {
    modal.classList.remove('hidden');
  });

  closeBtn.addEventListener('click', () => {
    modal.classList.add('hidden');
  });

  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      modal.classList.add('hidden');
    }
  });
}

// 3.1 Надсилання форми на власний сервер (POST /api/contact)
function setupFeedbackForm() {
  const form = document.getElementById('feedback-form');
  const status = document.getElementById('form-status');

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const ratingRaw = String(data.get('rating')).trim();

    const payload = {
      name: data.get('name'),
      email: data.get('email'),
      subject: data.get('subject'),
      message: data.get('message'),
      // порожнє значення лишаємо рядком — сервер відхилить його
      rating: ratingRaw === '' ? '' : Number(ratingRaw)
    };

    status.className = 'form-status';
    status.textContent = 'Надсилання...';

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const result = await response.json();

      if (response.ok && result.ok) {
        status.classList.add('success');
        status.textContent = result.message;
        form.reset();
      } else {
        status.classList.add('error');
        status.textContent = result.error || 'Сталася помилка.';
      }
    } catch (error) {
      status.classList.add('error');
      status.textContent = 'Не вдалося зв\'язатися з сервером.';
    }
  });
}

// 4. Нічний / денний режим (автоматично + кнопка)
function setupTheme() {
  const toggleBtn = document.getElementById('theme-toggle');

  function applyTheme(isDark) {
    if (isDark) {
      document.body.classList.add('dark-mode');
      toggleBtn.textContent = '☀️ Денна тема';
    } else {
      document.body.classList.remove('dark-mode');
      toggleBtn.textContent = '🌙 Нічна тема';
    }
  }

  // Денна тема: 07:00–21:00, нічна: в інший час
  const currentHour = new Date().getHours();
  let isDarkMode = !(currentHour >= 7 && currentHour < 21);
  applyTheme(isDarkMode);

  toggleBtn.addEventListener('click', () => {
    isDarkMode = !isDarkMode;
    applyTheme(isDarkMode);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  saveAndDisplaySystemInfo();
  loadComments();
  setupFeedbackModal();
  setupFeedbackForm();
  setupTheme();
});