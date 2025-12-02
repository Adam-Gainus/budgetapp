import { createContext, useContext, useReducer, useEffect } from 'react';
import { saveTransactions, loadTransactions } from '../localStorage.jsx'

const initialState = () => {
    const savedTransactions = loadTransactions()

    return {
     transactions: savedTransactions || [
       { id: 1, description: 'Salary', amount: 2000, type: 'income' },
       { id: 2, description: 'Rent', amount: 1200, type: 'expense' },
       { id: 3, description: 'Groceries', amount: 150, type: 'expense' }
      ]
    }
}

const actionTypes = {
  ADD_TRANSACTION: 'ADD_TRANSACTION',
  DELETE_TRANSACTION: 'DELETE_TRANSACTION',
  UPDATE_TRANSACTION: 'UPDATE_TRANSACTION'
}

function transactionReducer(state, action) {
  switch (action.type) {
    case actionTypes.ADD_TRANSACTION:
      return {
        ...state,
        transactions: [...state.transactions, action.payload]
      }
    
    case actionTypes.DELETE_TRANSACTION:
      return {
        ...state,
        transactions: state.transactions.filter(t => t.id !== action.payload)
      }
    
    case actionTypes.UPDATE_TRANSACTION:
      return {
        ...state,
        transactions: state.transactions.map(t => 
          t.id === action.payload.id ? action.payload : t
        )
      }
    
    default:
      return state
  }
}

const TransactionContext = createContext()

export function TransactionProvider({ children }) {
  const [state, dispatch] = useReducer(transactionReducer, initialState())

  useEffect(() => {
    saveTransactions(state.transactions)
  }, [state.transactions])

  const income = state.transactions
    .filter(t => t.type === 'income')
    .reduce((acc, t) => acc + t.amount, 0)
  
  const expenses = state.transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => acc + t.amount, 0)
  
  const balance = income - expenses

  const addTransaction = (transaction) => {
    dispatch({
      type: actionTypes.ADD_TRANSACTION,
      payload: {
        ...transaction,
        id: Date.now()
      }
    })
  }

  const deleteTransaction = (id) => {
    dispatch({
      type: actionTypes.DELETE_TRANSACTION,
      payload: id
    })
  }

  const updateTransaction = (transaction) => {
    dispatch({
      type: actionTypes.UPDATE_TRANSACTION,
      payload: transaction
    })
  }

  const value = {
    transactions: state.transactions,
    balance,
    income,
    expenses,
    addTransaction,
    deleteTransaction,
    updateTransaction
  }

  return (
    <TransactionContext.Provider value={value}>
      {children}
    </TransactionContext.Provider>
  )
}

export function useTransactionContext() {
  const context = useContext(TransactionContext)
  
  if (!context) {
    throw new Error('useTransactionContext must be used within TransactionProvider')
  }
  
  return context
}

export default TransactionContext