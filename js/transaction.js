// Transaction Logic

const Transaction = {
  // Add transaksi baru
  add(type, amount, category, date, note) {
    const transaction = {
      id: Date.now(),
      type, // 'income' atau 'expense'
      amount: parseFloat(amount),
      category,
      date,
      note,
      createdAt: new Date().toISOString()
    };

    app.transactions.push(transaction);
    storage.save(app.transactions);
    return transaction;
  },

  // Hapus transaksi
  delete(id) {
    app.transactions = app.transactions.filter(t => t.id !== id);
    storage.save(app.transactions);
  },

  // Hitung saldo
  calculateBalance() {
    let balance = 0;
    app.transactions.forEach(t => {
      if (t.type === 'income') {
        balance += t.amount;
      } else {
        balance -= t.amount;
      }
    });
    app.balance = balance;
    return balance;
  },

  // Total pemasukan
  getTotalIncome() {
    return app.transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
  },

  // Total pengeluaran
  getTotalExpense() {
    return app.transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
  },

  // Transaksi terakhir (n items) - terbaru di atas
  getRecent(limit = 5) {
    return app.transactions
      .sort((a, b) => {
        const dateA = new Date(a.date);
        const dateB = new Date(b.date);
        if (dateA.getTime() !== dateB.getTime()) {
          return dateB.getTime() - dateA.getTime();
        }
        return new Date(b.createdAt) - new Date(a.createdAt);
      })
      .slice(0, limit);
  },

  // Semua transaksi sorted by date (terbaru di atas)
  getAll() {
    return app.transactions.sort((a, b) => {
      // Sort by date first (descending)
      const dateA = new Date(a.date);
      const dateB = new Date(b.date);
      if (dateA.getTime() !== dateB.getTime()) {
        return dateB.getTime() - dateA.getTime();
      }
      // If dates are same, sort by createdAt (descending - newest first)
      return new Date(b.createdAt) - new Date(a.createdAt);
    });
  },

  // Group by kategori
  groupByCategory() {
    const grouped = {};
    app.transactions.forEach(t => {
      if (!grouped[t.category]) {
        grouped[t.category] = {
          category: t.category,
          income: 0,
          expense: 0,
          total: 0
        };
      }
      if (t.type === 'income') {
        grouped[t.category].income += t.amount;
      } else {
        grouped[t.category].expense += t.amount;
      }
      grouped[t.category].total = grouped[t.category].income - grouped[t.category].expense;
    });
    return Object.values(grouped);
  },

  // Format currency
  formatCurrency(value) {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(value);
  },

  // Format date
  formatDate(date) {
    return new Date(date).toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }
};
