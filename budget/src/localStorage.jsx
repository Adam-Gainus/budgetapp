const STORAGE_KEY = 'budget_tracker_transactions'

export const saveTransactions = (transactions) => {
  try {
    const serialized = JSON.stringify(transactions)
    localStorage.setItem(STORAGE_KEY, serialized)
  } catch (error) {
    console.error('Error saving to localStorage:', error)
  }
}

export const loadTransactions = () => {
  try {
    const serialized = localStorage.getItem(STORAGE_KEY)
    if (serialized === null) {
      return null
    }
    return JSON.parse(serialized)
  } catch (error) {
    console.error('Error loading from localStorage:', error)
    return null
  }
}

export const clearTransactions = () => {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch (error) {
    console.error('Error clearing localStorage:', error)
  }
}