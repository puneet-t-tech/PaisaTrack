
import { useState } from 'react'
import './App.css'

const initialTransactions = [
  { id: 1, name: 'Monthly Salary', category: 'Income', date: '2026-12-05', amount: 65000, type: 'income' },
  { id: 2, name: 'Grocery Shopping', category: 'Food', date: '2026-12-04', amount: 2400, type: 'expense' },
  { id: 3, name: 'Netflix Subscription', category: 'Entertainment', date: '2026-12-03', amount: 649, type: 'expense' },
  { id: 4, name: 'Electricity Bill', category: 'Utilities', date: '2026-12-02', amount: 1800, type: 'expense' },
  { id: 5, name: 'Freelance Project', category: 'Income', date: '2026-12-01', amount: 12000, type: 'income' },
]

function formatCurrency(amount) {
  return '₹' + amount.toLocaleString('en-IN', {
    maximumFractionDigits: 2,
  })
}

function formatDate(date) {
  return new Date(`${date}T00:00:00`).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

// Reusable summary card
function SummaryCard({ title, amount, icon, color, description }) {
  return (
    <div className="summary-card">
      <div className="summary-top">
        <span className="summary-title">{title}</span>
        <span className={`summary-icon ${color}`}>{icon}</span>
      </div>

      <h2>{formatCurrency(amount)}</h2>
      <p>{description}</p>
    </div>
  )
}

// Sidebar
function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">P</div>
        <h2>PaisaTrack</h2>
      </div>

      <p className="nav-heading">WORKSPACE</p>

      <nav className="navigation">
        <a className="nav-link active" href="#dashboard">
          <span>▦</span> Dashboard
        </a>
        <a className="nav-link" href="#transactions">
          <span>⇄</span> Transactions
        </a>
        <a className="nav-link" href="#budgets">
          <span>▤</span> Budgets
        </a>
        <a className="nav-link" href="#analytics">
          <span>▥</span> Analytics
        </a>
      </nav>

      <div className="sidebar-bottom">
        <p className="nav-heading">PREFERENCES</p>
        <a className="nav-link" href="#settings">
          <span>⚙</span> Settings
        </a>

        <div className="profile">
          <div className="avatar">P</div>
          <div>
            <strong>Paisa User</strong>
            <small>Personal Account</small>
          </div>
        </div>
      </div>
    </aside>
  )
}

// Add transaction popup
function AddTransactionModal({ onClose, onAdd }) {
  const [name, setName] = useState('')
  const [amount, setAmount] = useState('')
  const [type, setType] = useState('expense')
  const [category, setCategory] = useState('Food')
  const [date, setDate] = useState(
    new Date().toLocaleDateString('en-CA')
  )

  function handleSubmit(event) {
    event.preventDefault()

    const newTransaction = {
      id: Date.now(),
      name: name.trim(),
      amount: Number(amount),
      type,
      category,
      date,
    }

    onAdd(newTransaction)
    onClose()
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="modal-heading">
          <div>
            <h2>Add Transaction</h2>
            <p>Record a new financial activity</p>
          </div>

          <button
            className="close-button"
            onClick={onClose}
            type="button"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <label>Transaction name</label>
          <input
            type="text"
            placeholder="e.g. Grocery shopping"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
            maxLength={100}
          />

          <label>Amount (₹)</label>
          <input
            type="number"
            placeholder="Enter amount"
            min="0.01"
            step="0.01"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            required
          />

          <label>Transaction type</label>
          <select
            value={type}
            onChange={(event) => {
              const newType = event.target.value
              setType(newType)
              setCategory(newType === 'income' ? 'Salary' : 'Food')
            }}
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>

          <label>Category</label>
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            {type === 'income' ? (
              <>
                <option>Salary</option>
                <option>Freelance</option>
                <option>Investment</option>
                <option>Other</option>
              </>
            ) : (
              <>
                <option>Food</option>
                <option>Transport</option>
                <option>Shopping</option>
                <option>Entertainment</option>
                <option>Utilities</option>
                <option>Health</option>
                <option>Other</option>
              </>
            )}
          </select>

          <label>Date</label>
          <input
            type="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
            required
          />

          <div className="modal-actions">
            <button
              type="button"
              className="cancel-button"
              onClick={onClose}
            >
              Cancel
            </button>

            <button type="submit" className="add-button">
              Save Transaction
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

// Dashboard
function Dashboard({ transactions, onOpenModal, onDelete }) {
  const income = transactions
    .filter((transaction) => transaction.type === 'income')
    .reduce((total, transaction) => total + transaction.amount, 0)

  const expenses = transactions
    .filter((transaction) => transaction.type === 'expense')
    .reduce((total, transaction) => total + transaction.amount, 0)

  const balance = income - expenses

  const monthlySpending = [
    { month: 'Jul', value: 45 },
    { month: 'Aug', value: 65 },
    { month: 'Sep', value: 38 },
    { month: 'Oct', value: 80 },
    { month: 'Nov', value: 55 },
    { month: 'Dec', value: 30 },
  ]

  const recentTransactions = [...transactions].sort(
    (a, b) => b.id - a.id
  )

  return (
    <main className="main-content" id="dashboard">
      <header className="topbar">
        <div>
          <p className="eyebrow">YOUR FINANCES AT A GLANCE</p>
          <h1>Dashboard</h1>
          <p className="welcome-text">
            Welcome back! Here's your financial overview.
          </p>
        </div>

        <button className="add-button" onClick={onOpenModal}>
          + Add Transaction
        </button>
      </header>

      <section className="summary-grid">
        <SummaryCard
          title="Total Balance"
          amount={balance}
          icon="₹"
          color="purple"
          description="Income minus expenses"
        />

        <SummaryCard
          title="Total Income"
          amount={income}
          icon="↗"
          color="green"
          description="All recorded income"
        />

        <SummaryCard
          title="Total Expenses"
          amount={expenses}
          icon="↘"
          color="red"
          description="All recorded expenses"
        />
      </section>

      <section className="content-grid">
        <div className="panel spending-panel">
          <div className="panel-heading">
            <div>
              <h3>Spending Overview</h3>
              <p>Illustrative monthly spending</p>
            </div>

            <span className="period-label">6 months</span>
          </div>

          <div className="chart">
            {monthlySpending.map((item) => (
              <div className="chart-column" key={item.month}>
                <div className="bar-area">
                  <div
                    className={`bar ${item.month === 'Dec' ? 'current-bar' : ''}`}
                    style={{ height: `${item.value}%` }}
                  />
                </div>
                <span>{item.month}</span>
              </div>
            ))}
          </div>

          <div className="chart-legend">
            <span className="legend-dot" />
            Monthly expenses
          </div>
        </div>

        <div className="panel transactions-panel" id="transactions">
          <div className="panel-heading">
            <div>
              <h3>Recent Transactions</h3>
              <p>Your latest financial activity</p>
            </div>

            <span className="transaction-count">
              {transactions.length} total
            </span>
          </div>

          <div className="transaction-list">
            {recentTransactions.length === 0 ? (
              <div className="empty-state">
                <span>↗</span>
                <p>No transactions yet.</p>
                <small>Add your first transaction to get started.</small>
              </div>
            ) : (
              recentTransactions.map((transaction) => (
                <div className="transaction-row" key={transaction.id}>
                  <div className={`transaction-icon ${transaction.type}`}>
                    {transaction.type === 'income' ? '↗' : '↘'}
                  </div>

                  <div className="transaction-details">
                    <strong>{transaction.name}</strong>
                    <small>
                      {transaction.category} · {formatDate(transaction.date)}
                    </small>
                  </div>

                  <div className="transaction-actions">
                    <strong className={transaction.type}>
                      {transaction.type === 'income' ? '+' : '-'}
                      {formatCurrency(transaction.amount)}
                    </strong>

                    <button
                      className="delete-button"
                      onClick={() => onDelete(transaction.id)}
                      title="Delete transaction"
                      aria-label={`Delete ${transaction.name}`}
                    >
                      ×
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      <footer className="dashboard-footer">
        PaisaTrack · Personal Finance Tracker
      </footer>
    </main>
  )
}

// Main application
function App() {
  const [transactions, setTransactions] = useState(initialTransactions)
  const [isModalOpen, setIsModalOpen] = useState(false)

  function addTransaction(transaction) {
    setTransactions((previousTransactions) => [
      ...previousTransactions,
      transaction,
    ])
  }

  function deleteTransaction(id) {
    const confirmed = window.confirm(
      'Are you sure you want to delete this transaction?'
    )

    if (!confirmed) return

    setTransactions((previousTransactions) =>
      previousTransactions.filter(
        (transaction) => transaction.id !== id
      )
    )
  }

  return (
    <div className="app-layout">
      <Sidebar />

      <Dashboard
        transactions={transactions}
        onOpenModal={() => setIsModalOpen(true)}
        onDelete={deleteTransaction}
      />

      {isModalOpen && (
        <AddTransactionModal
          onClose={() => setIsModalOpen(false)}
          onAdd={addTransaction}
        />
      )}
    </div>
  )
}

export default App
