// Main App Logic
// Create a multi-page money management web app using vanilla JavaScript.
// Pages: Home, Transactions, Add Transaction, Stats, Settings.
// Features:
// - Add income & expense
// - Auto calculate balance
// - Store data in localStorage
// - Render transaction list
// - Delete transaction
// No backend, no framework.
// Notification management di notification.js

// Main App
const app = {
  transactions: [],
  balance: 0,
  currentPage: 'dashboard',

  // Initialize app
  init() {
    this.loadData();
    this.setupNavigation();
    NotificationManager.init();
    this.navigate('dashboard');
  },

  // Load data from localStorage
  loadData() {
    this.transactions = storage.load();
    Transaction.calculateBalance();
  },

  // Setup navigation
  setupNavigation() {
    document.querySelectorAll('.sidebar-menu a').forEach(link => {
      link.addEventListener('click', (e) => {
        const page = e.currentTarget.getAttribute('data-page');
        if (page) {
          e.preventDefault();
          this.navigate(page);
        }
      });
    });
  },

  // Navigate to page
  navigate(page) {
    // Remove active class from all links
    document.querySelectorAll('.sidebar-menu a').forEach(link => {
      link.classList.remove('active');
    });

    // Add active class to current link
    const activeLink = document.querySelector(`[data-page="${page}"]`);
    if (activeLink) {
      activeLink.classList.add('active');
    }

    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
      section.classList.remove('active');
    });

    // Show current section
    const currentSection = document.getElementById(page);
    if (currentSection) {
      currentSection.classList.add('active');
    }

    // Render based on page
    switch(page) {
      case 'dashboard':
        UI.renderDashboard();
        break;
      case 'transactions':
        UI.renderTransactionsList();
        break;
      case 'add':
        UI.renderAddTransaction();
        break;
      case 'stats':
        UI.renderStats();
        break;
      case 'settings':
        UI.renderSettings();
        break;
    }

    this.currentPage = page;
    window.scrollTo(0, 0);
  },

  // Delete transaction
  deleteTransaction(id) {
    if (confirm('Yakin ingin menghapus transaksi ini?')) {
      Transaction.delete(id);
      showToast('success', 'Transaksi Dihapus', 'Transaksi berhasil dihapus');
      UI.renderTransactionsList();
    }
  },

  // Reset all data
  resetData() {
    if (confirm('Yakin ingin menghapus SEMUA data? Tindakan ini tidak dapat dibatalkan!')) {
      storage.clear();
      this.transactions = [];
      this.balance = 0;
      UI.showAlert('success', 'Semua data berhasil dihapus!');
      setTimeout(() => this.navigate('dashboard'), 1500);
    }
  }
};

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  app.init();
});
