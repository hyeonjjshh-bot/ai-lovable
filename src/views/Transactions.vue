<script setup>
import { onMounted, ref, computed } from 'vue'
import { useTransactionStore } from '../stores/transactions'

const store = useTransactionStore()
const filterType = ref('all')
const search = ref('')

onMounted(() => { if (!store.items.length) store.fetchAll() })

const fmt = (n) => n.toLocaleString('ko-KR') + '원'

const filtered = computed(() => {
  return store.items
    .filter((t) => filterType.value === 'all' || t.type === filterType.value)
    .filter((t) => !search.value || t.description.includes(search.value) || t.category.includes(search.value))
    .sort((a,b) => b.date.localeCompare(a.date))
})

const remove = async (id) => {
  if (confirm('삭제하시겠습니까?')) await store.removeTransaction(id)
}
</script>

<template>
  <div>
    <h2 class="mb-4">거래 내역</h2>
    <div class="card card-panel p-3 mb-3">
      <div class="row g-2">
        <div class="col-md-4">
          <select v-model="filterType" class="form-select">
            <option value="all">전체</option>
            <option value="income">수입</option>
            <option value="expense">지출</option>
          </select>
        </div>
        <div class="col-md-8">
          <input v-model="search" class="form-control" placeholder="검색 (설명/카테고리)" />
        </div>
      </div>
    </div>

    <div class="card card-panel">
      <div class="table-responsive">
        <table class="table table-hover mb-0 align-middle">
          <thead class="table-light">
            <tr>
              <th>날짜</th>
              <th>유형</th>
              <th>카테고리</th>
              <th>설명</th>
              <th class="text-end">금액</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="t in filtered" :key="t.id">
              <td>{{ t.date }}</td>
              <td>
                <span class="badge" :class="t.type === 'income' ? 'bg-success' : 'bg-danger'">
                  {{ t.type === 'income' ? '수입' : '지출' }}
                </span>
              </td>
              <td><span class="badge badge-cat">{{ t.category }}</span></td>
              <td>{{ t.description }}</td>
              <td class="text-end fw-bold" :class="t.type === 'income' ? 'text-income' : 'text-expense'">
                {{ t.type === 'income' ? '+' : '-' }}{{ fmt(t.amount) }}
              </td>
              <td class="text-end">
                <button class="btn btn-sm btn-outline-danger" @click="remove(t.id)">
                  <i class="fa-solid fa-trash"></i>
                </button>
              </td>
            </tr>
            <tr v-if="!filtered.length">
              <td colspan="6" class="text-center text-muted py-4">데이터가 없습니다.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>
