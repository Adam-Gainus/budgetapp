import { useState } from 'react'
import './App.css'
import "tailwindcss"
import { useTransactionContext } from './components/context.jsx'
import { clearTransactions } from './localStorage.jsx'

function App() {

  const {
    transactions,
    balance,
    income,
    expenses,
    addTransaction,
    deleteTransaction
  } = useTransactionContext()

  const [formData, setFormData] = useState({
    description: '',
    amount: '',
    type: 'expense'
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!formData.description || !formData.amount) {
      alert('Please fill in all fields')
      return
    }

    addTransaction({
      description: formData.description,
      amount: parseFloat(formData.amount),
      type: formData.type
    })
    
    setFormData({
      description: '',
      amount: '',
      type: 'expense'
    })
  }

  return (
    <>
    <div className="budget-app border p-4 max-w-md mx-auto my-8 bg-gray-700 rounded-lg shadow-md">
      <header className="budget-header">
        <h1 className="text-white">Track Your Budget!</h1>
        <p className="tagline text-gray-300 underline font-bold">Your current budget:</p>
      </header>

      <section className="balance">
        <h2>Current Balance</h2>
        <div className="amount">${balance.toFixed(2)}</div>
        <div className="summary">
          <div className="income m-4 bg-green-800 p-2 rounded">
            <label>Income</label>
            <div className="value">+${income.toFixed(2)}</div>
          </div>
          <div className="expenses m-4 bg-red-800 p-2 rounded">
            <label>Expenses</label>
            <div className="value">-${expenses.toFixed(2)}</div>
          </div>
        </div>
      </section>

      <section className="add-transaction">
        <h3>Add Transaction</h3>
        <form className="transaction-form" onSubmit={handleSubmit}>
          <div className="row m-4 flex flex-col gap-2">
            <input type="text" name="description" placeholder="Description" value={formData.description} onChange={handleInputChange} />
            <input type="number" name="amount" placeholder="Amount" step="0.01" value={formData.amount} onChange={handleInputChange} />
            <select name="type" value={formData.type} onChange={handleInputChange}>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
            <button type="submit" className="bg-green-700 text-white px-4 py-0.5 rounded">Add</button>
          </div>
        </form>
      </section>

       <section className="transactions">
        <h3>Transactions</h3>
        <ul className="transaction-list">
          {transactions.map(transaction => (
            <li 
              key={transaction.id} 
              className={`transaction ${transaction.type === 'income' ? 'income-item' : 'expense-item'}`}
            >
              <span className="desc">{transaction.description}</span>
              <span className={`amt ${transaction.type === 'income' ? 'text-green-400' : 'text-red-400'}`}>
                {transaction.type === 'income' ? '+' : '-'} ${transaction.amount.toFixed(2)}
              </span>
              <button onClick={() => deleteTransaction(transaction.id)} className="text-red-500 hover:text-red-700 bg-gray-800 px-2 py-0.5 rounded">×</button>
            </li>
          ))}
        </ul>
      </section>

      <footer className="budget-footer">
        <small className="text-gray-300">© 2025 Budget Tracker</small>
      </footer>
    </div>
    </>
  )
}

export default App
