// Local Storage Management
const STORAGE_KEY = 'moneta_transactions';

const storage = {
  // Simpan ke localStorage
  save(transactions) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  },

  // Ambil dari localStorage
  load() {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  },

  // Clear semua data
  clear() {
    localStorage.removeItem(STORAGE_KEY);
  }
};
