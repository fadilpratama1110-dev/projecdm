// Notification Manager
// Mengelola notifikasi toast dan history

const NotificationManager = {
  notifications: [],
  maxNotifications: 20,

  init() {
    this.notifications = JSON.parse(localStorage.getItem('notifications')) || [];
    this.setupNotificationDropdown();
    this.renderNotificationList();
  },

  add(type, title, message) {
    const notification = {
      id: Date.now(),
      type,
      title,
      message,
      timestamp: new Date().toISOString()
    };

    this.notifications.unshift(notification);

    // Keep only last 20 notifications
    if (this.notifications.length > this.maxNotifications) {
      this.notifications.pop();
    }

    this.saveToStorage();
    this.updateBadge();
    this.renderNotificationList();
  },

  remove(id) {
    this.notifications = this.notifications.filter(n => n.id !== id);
    this.saveToStorage();
    this.updateBadge();
    this.renderNotificationList();
  },

  clearAll() {
    this.notifications = [];
    this.saveToStorage();
    this.updateBadge();
    this.renderNotificationList();
  },

  saveToStorage() {
    localStorage.setItem('notifications', JSON.stringify(this.notifications));
  },

  updateBadge() {
    const badge = document.getElementById('notificationBadge');
    if (badge) {
      const count = Math.min(this.notifications.length, 99);
      badge.textContent = count;
    }
  },

  setupNotificationDropdown() {
    const btn = document.getElementById('headerNotificationBtn');
    const dropdown = document.getElementById('notificationDropdown');
    const clearBtn = document.getElementById('clearNotifications');

    if (!btn || !dropdown) return;

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      dropdown.classList.toggle('active');
    });

    clearBtn.addEventListener('click', () => {
      if (confirm('Hapus semua notifikasi?')) {
        this.clearAll();
      }
    });

    document.addEventListener('click', (e) => {
      if (!dropdown.contains(e.target) && !btn.contains(e.target)) {
        dropdown.classList.remove('active');
      }
    });
  },

  renderNotificationList() {
    const list = document.getElementById('notificationList');
    if (!list) return;

    if (this.notifications.length === 0) {
      list.innerHTML = '<div class="notification-empty">Tidak ada notifikasi</div>';
      return;
    }

    list.innerHTML = this.notifications.map(notif => {
      const time = this.formatTime(notif.timestamp);
      return `
        <div class="notification-item ${notif.type}">
          <div class="notification-item-icon">
            ${this.getIcon(notif.type)}
          </div>
          <div class="notification-item-content">
            <p class="notification-item-title">${notif.title}</p>
            <p class="notification-item-message">${notif.message}</p>
          </div>
          <span class="notification-item-time">${time}</span>
          <button class="notification-item-delete" onclick="NotificationManager.remove(${notif.id})">×</button>
        </div>
      `;
    }).join('');
  },

  getIcon(type) {
    const icons = {
      success: '✓',
      danger: '!',
      warning: '⚠',
      info: 'i'
    };
    return icons[type] || '•';
  },

  formatTime(timestamp) {
    const now = new Date();
    const time = new Date(timestamp);
    const diff = Math.floor((now - time) / 1000);

    if (diff < 60) return 'baru saja';
    if (diff < 3600) return Math.floor(diff / 60) + 'm';
    if (diff < 86400) return Math.floor(diff / 3600) + 'h';
    return Math.floor(diff / 86400) + 'd';
  }
};

// Show toast notification
function showToast(type, title, message, duration = 3000) {
  // Add to notification history
  NotificationManager.add(type, title, message);

  // Show toast popup
  const container = document.getElementById('notificationContainer');
  
  const icons = {
    success: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg>',
    danger: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>',
    warning: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>'
  };

  const toastHTML = `
    <div class="toast-notification ${type}">
      <div class="toast-icon">
        ${icons[type] || icons['info']}
      </div>
      <div class="toast-content">
        <p class="toast-title">${title}</p>
        <p class="toast-message">${message}</p>
      </div>
    </div>
  `;

  const toast = document.createElement('div');
  toast.innerHTML = toastHTML;
  const toastElement = toast.firstElementChild;
  
  container.appendChild(toastElement);

  setTimeout(() => {
    toastElement.style.animation = 'slideOutRight 0.3s ease forwards';
    setTimeout(() => {
      toastElement.remove();
    }, 300);
  }, duration);
}
