import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import http from '../api/http'

export const useTransactionStore = defineStore('transactions', () => {
  const items = ref([])
  const loading = ref(false)
  const error = ref(null)

  // axios + json-server 연결부
  const fetchAll = async () => {
    loading.value = true
    error.value = null
    try {
      const { data } = await http.get('/transactions')
      items.value = data
    } catch (e) {
      error.value = e.message
    } finally {
      loading.value = false
    }
  }

  const addTransaction = async (payload) => {
    const { data } = await http.post('/transactions', payload)
    items.value.push(data)
    return data
  }

  const removeTransaction = async (id) => {
    await http.delete(`/transactions/${id}`)
    items.value = items.value.filter((t) => t.id !== id)
  }

  const updateTransaction = async (id, payload) => {
    const { data } = await http.put(`/transactions/${id}`, payload)
    const idx = items.value.findIndex((t) => t.id === id)
    if (idx !== -1) items.value[idx] = data
  }

  const totalIncome = computed(() =>
    items.value.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0)
  )
  const totalExpense = computed(() =>
    items.value.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0)
  )
  const balance = computed(() => totalIncome.value - totalExpense.value)

  const byCategory = computed(() => {
    const map = {}
    items.value
      .filter((t) => t.type === 'expense')
      .forEach((t) => {
        map[t.category] = (map[t.category] || 0) + t.amount
      })
    return map
  })

  const byMonth = computed(() => {
    const map = {}
    items.value.forEach((t) => {
      const m = t.date.slice(0, 7)
      if (!map[m]) map[m] = { income: 0, expense: 0 }
      map[m][t.type] += t.amount
    })
    return map
  })

  return {
    items, loading, error,
    fetchAll, addTransaction, removeTransaction, updateTransaction,
    totalIncome, totalExpense, balance, byCategory, byMonth
  }
})
