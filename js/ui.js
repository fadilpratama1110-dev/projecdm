// UI Rendering

const UI = {
  // Render dashboard
  renderDashboard() {
    const balance = Transaction.calculateBalance();
    const income = Transaction.getTotalIncome();
    const expense = Transaction.getTotalExpense();
    const recentTransactions = Transaction.getRecent(5);

    const dashboardHTML = `
      <div class="header">
        <h1>My Money</h1>
        <div class="header-right">
        </div>
      </div>

      <div class="grid grid-3">
        <div class="card balance">
          <div class="card-header">
            <div class="card-title">Total Saldo</div>
          </div>
          <div class="card-value">${Transaction.formatCurrency(balance)}</div>
          <div class="card-subtext">Saldo Anda Bulan Ini</div>
        </div>

        <div class="card income">
          <div class="card-header">
            <div class="card-title">Total Pemasukan</div>
            <span class="card-badge success">+ 45.2%</span>
          </div>
          <div class="card-value">${Transaction.formatCurrency(income)}</div>
          <div class="card-subtext">Pemasukan Bulan Ini</div>
        </div>

        <div class="card expense">
          <div class="card-header">
            <div class="card-title">Total Pengeluaran</div>
            <span class="card-badge danger">- 38.1%</span>
          </div>
          <div class="card-value">${Transaction.formatCurrency(expense)}</div>
          <div class="card-subtext">Pengeluaran Bulan Ini</div>
        </div>
      </div>

      <div class="summary-section">
        <div class="chart-container">
          <h3>Transaksi Terakhir</h3>
          ${this.renderRecentTransactions(recentTransactions)}
        </div>

        <div class="chart-container">
          <h3>Cash Flow</h3>
          ${this.renderSimpleChart()}
        </div>
      </div>
    `;

    document.getElementById('dashboard').innerHTML = dashboardHTML;
  },

  // Render recent transactions
  renderRecentTransactions(transactions) {
    if (transactions.length === 0) {
      return '<p style="text-align: center; color: var(--text-light); padding: 20px;">Belum ada transaksi</p>';
    }

    let html = '<table><thead><tr><th>Merchant</th><th>Category</th><th>Date</th><th>Amount</th><th>Status</th></tr></thead><tbody>';
    
    transactions.forEach(t => {
      const amountClass = t.type === 'income' ? 'income' : 'expense';
      const amountPrefix = t.type === 'income' ? '+' : '-';
      html += `
        <tr>
          <td><strong>${t.note || 'Transaksi'}</strong></td>
          <td><span class="transaction-category">${t.category}</span></td>
          <td class="transaction-date">${Transaction.formatDate(t.date)}</td>
          <td class="transaction-amount ${amountClass}">${amountPrefix}${Transaction.formatCurrency(t.amount)}</td>
          <td><span class="card-badge success">Selesai</span></td>
        </tr>
      `;
    });

    html += '</tbody></table>';
    return html;
  },

  // Simple chart
  renderSimpleChart() {
    // Get data per bulan (simplified)
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const income = Transaction.getTotalIncome();
    const expense = Transaction.getTotalExpense();
    
    const maxValue = Math.max(income, expense, 1);
    const incomeHeight = (income / maxValue) * 100;
    const expenseHeight = (expense / maxValue) * 100;

    return `
      <div style="display: flex; align-items: flex-end; justify-content: space-around; height: 200px; gap: 10px;">
        <div style="flex: 1; display: flex; flex-direction: column; align-items: center;">
          <div style="background: var(--primary-blue); width: 100%; height: ${incomeHeight}px; border-radius: 4px 4px 0 0; margin-bottom: 10px;"></div>
          <span style="font-size: 12px; color: var(--text-light);">Pemasukan</span>
        </div>
        <div style="flex: 1; display: flex; flex-direction: column; align-items: center;">
          <div style="background: var(--accent-blue); width: 100%; height: ${expenseHeight}px; border-radius: 4px 4px 0 0; margin-bottom: 10px;"></div>
          <span style="font-size: 12px; color: var(--text-light);">Pengeluaran</span>
        </div>
      </div>
      <div style="margin-top: 20px; font-size: 13px; text-align: center; color: var(--text-light);">
        <p>Pemasukan: <strong style="color: var(--text-dark);">${Transaction.formatCurrency(income)}</strong></p>
        <p>Pengeluaran: <strong style="color: var(--text-dark);">${Transaction.formatCurrency(expense)}</strong></p>
      </div>
    `;
  },

  // Render transactions list
  renderTransactionsList() {
    const transactions = Transaction.getAll();

    const html = `
      <div class="header">
        <h1>Daftar Transaksi</h1>
        <div class="header-right">
          <a href="#" onclick="app.navigate('add')" class="btn btn-primary">+ Tambah Transaksi</a>
        </div>
      </div>

      <div class="table-container">
        ${transactions.length === 0 
          ? '<p style="text-align: center; padding: 40px; color: var(--text-light);">Belum ada transaksi</p>'
          : this.renderTransactionsTable(transactions)
        }
      </div>
    `;

    document.getElementById('transactions').innerHTML = html;
  },

  // Render transactions table
  renderTransactionsTable(transactions) {
    let html = `
      <table>
        <thead>
          <tr>
            <th>Merchant/Catatan</th>
            <th>Kategori</th>
            <th>Tipe</th>
            <th>Tanggal</th>
            <th>Jumlah</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
    `;

    transactions.forEach(t => {
      const amountClass = t.type === 'income' ? 'income' : 'expense';
      const amountPrefix = t.type === 'income' ? '+' : '-';
      const typeLabel = t.type === 'income' ? 'Pemasukan' : 'Pengeluaran';
      
      html += `
        <tr>
          <td><strong>${t.note || 'Transaksi'}</strong></td>
          <td><span class="transaction-category">${t.category}</span></td>
          <td><span class="card-badge ${amountClass}">${typeLabel}</span></td>
          <td class="transaction-date">${Transaction.formatDate(t.date)}</td>
          <td class="transaction-amount ${amountClass}">${amountPrefix}${Transaction.formatCurrency(t.amount)}</td>
          <td>
            <button class="btn btn-sm btn-danger" onclick="app.deleteTransaction(${t.id})">Hapus</button>
          </td>
        </tr>
      `;
    });

    html += '</tbody></table>';
    return html;
  },

  // Render add transaction form
  renderAddTransaction() {
    const today = new Date().toISOString().split('T')[0];
    
    const html = `
      <div class="header">
        <h1>Tambah Transaksi</h1>
      </div>

      <div class="card" style="max-width: 600px;">
        <form id="addTransactionForm">
          <div class="form-row">
            <div class="form-group">
              <label>Tipe Transaksi</label>
              <select id="transactionType" name="type" required>
                <option value="">-- Pilih Tipe --</option>
                <option value="income">Pemasukan</option>
                <option value="expense">Pengeluaran</option>
              </select>
            </div>
            <div class="form-group">
              <label>Kategori</label>
              <input list="categoryList" id="transactionCategory" name="category" placeholder="Ketik atau pilih kategori..." required>
              <datalist id="categoryList">
                <option value="Gaji">
                <option value="Bonus">
                <option value="Freelance">
                <option value="Investasi">
                <option value="Makanan">
                <option value="Transportasi">
                <option value="Hiburan">
                <option value="Belanja">
                <option value="Tagihan">
                <option value="Lainnya">
              </datalist>
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label>Jumlah</label>
              <input type="number" id="transactionAmount" name="amount" min="0" step="1000" required placeholder="0">
            </div>
            <div class="form-group">
              <label>Tanggal</label>
              <input type="date" id="transactionDate" name="date" value="${today}" required>
            </div>
          </div>

          <div class="form-group">
            <label>Catatan/Deskripsi</label>
            <textarea id="transactionNote" name="note" placeholder="Tambahkan catatan..."></textarea>
          </div>

          <div class="btn-group">
            <button type="submit" class="btn btn-primary">Simpan Transaksi</button>
            <button type="button" class="btn btn-secondary" onclick="app.navigate('transactions')">Batal</button>
          </div>
        </form>
      </div>
    `;

    document.getElementById('add').innerHTML = html;

    // Event listener
    document.getElementById('addTransactionForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const formData = new FormData(e.target);
      
      if (!formData.get('type') || !formData.get('category') || !formData.get('amount')) {
        UI.showAlert('danger', 'Semua field harus diisi!');
        return;
      }

      const transactionType = formData.get('type');
      const amount = formData.get('amount');

      Transaction.add(
        transactionType,
        amount,
        formData.get('category'),
        formData.get('date'),
        formData.get('note')
      );

      const typeLabel = transactionType === 'income' ? 'Pemasukan' : 'Pengeluaran';
      const prefix = transactionType === 'income' ? '+' : '-';
      showToast('success', 'Transaksi Ditambahkan', `${typeLabel} ${prefix}${Transaction.formatCurrency(amount)} berhasil disimpan`);
      setTimeout(() => app.navigate('dashboard'), 1500);
    });
  },

  // Render statistik
  renderStats() {
    const categories = Transaction.groupByCategory();
    const income = Transaction.getTotalIncome();
    const expense = Transaction.getTotalExpense();

    const html = `
      <div class="header">
        <h1>Statistik</h1>
      </div>

      <div class="grid grid-2">
        <div class="card">
          <div class="card-title">Total Pemasukan</div>
          <div class="card-value" style="color: var(--success);">${Transaction.formatCurrency(income)}</div>
        </div>
        <div class="card">
          <div class="card-title">Total Pengeluaran</div>
          <div class="card-value" style="color: var(--danger);">${Transaction.formatCurrency(expense)}</div>
        </div>
      </div>

      <div class="chart-container">
        <h3>Statistik per Kategori</h3>
        ${this.renderCategoryStats(categories)}
      </div>
    `;

    document.getElementById('stats').innerHTML = html;
  },

  // Render category stats
  renderCategoryStats(categories) {
    if (categories.length === 0) {
      return '<p style="text-align: center; padding: 40px; color: var(--text-light);">Belum ada data</p>';
    }

    let html = '<table><thead><tr><th>Kategori</th><th>Pemasukan</th><th>Pengeluaran</th><th>Total</th></tr></thead><tbody>';

    categories.forEach(cat => {
      const totalClass = cat.total >= 0 ? 'income' : 'expense';
      html += `
        <tr>
          <td><strong>${cat.category}</strong></td>
          <td style="color: var(--success);">${Transaction.formatCurrency(cat.income)}</td>
          <td style="color: var(--danger);">${Transaction.formatCurrency(cat.expense)}</td>
          <td class="transaction-amount ${totalClass}">${Transaction.formatCurrency(cat.total)}</td>
        </tr>
      `;
    });

    html += '</tbody></table>';
    return html;
  },

  // Render settings
  renderSettings() {
    const html = `
      <div class="header">
        <h1>Pengaturan</h1>
      </div>

      <div class="card" style="max-width: 600px;">
        <h3 style="margin-bottom: 20px; color: var(--text-dark);">Pengaturan Aplikasi</h3>

        <div class="form-group">
          <label>Hapus Semua Data</label>
          <p style="font-size: 13px; color: var(--text-light); margin-bottom: 15px;">
            Klik tombol di bawah untuk menghapus semua data transaksi. Tindakan ini tidak dapat dibatalkan.
          </p>
          <button type="button" class="btn btn-danger" onclick="app.resetData()">
            🗑️ Hapus Semua Data
          </button>
        </div>

        <hr style="margin: 30px 0; border: none; border-top: 1px solid var(--border-gray);">

        <div class="form-group">
          <label>dilzz and mann</label>
          <p style="font-size: 14px; color: var(--text-dark);">My Money Manager</p>
        </div>
      </div>
    `;

    document.getElementById('settings').innerHTML = html;
  },

  // Show alert
  showAlert(type, message, duration = 3000) {
    const alertContainer = document.getElementById('alertContainer');
    const alertClass = `alert alert-${type} show`;
    alertContainer.innerHTML = `<div class="${alertClass}">${message}</div>`;
    
    setTimeout(() => {
      alertContainer.innerHTML = '';
    }, duration);
  }
};
