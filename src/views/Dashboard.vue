<script setup>
import { onMounted, computed } from 'vue'
import { GChart } from 'vue-google-charts'
import { useTransactionStore } from '../stores/transactions'

const store = useTransactionStore()
onMounted(() => { if (!store.items.length) store.fetchAll() })

const fmt = (n) => n.toLocaleString('ko-KR') + '원'

const pieData = computed(() => {
  const rows = Object.entries(store.byCategory).map(([k, v]) => [k, v])
  return [['카테고리', '금액'], ...rows]
})
const pieOptions = {
  title: '카테고리별 지출',
  pieHole: 0.4,
  chartArea: { width: '90%', height: '80%' },
  colors: ['#4f46e5','#06b6d4','#f59e0b','#ef4444','#10b981','#8b5cf6','#ec4899','#64748b']
}

const lineData = computed(() => {
  const months = Object.keys(store.byMonth).sort()
  const rows = months.map((m) => [m, store.byMonth[m].income, store.byMonth[m].expense])
  return [['월', '수입', '지출'], ...rows]
})
const lineOptions = {
  title: '월별 수입/지출 추이',
  curveType: 'function',
  legend: { position: 'bottom' },
  colors: ['#16a34a', '#dc2626'],
  chartArea: { width: '85%', height: '70%' }
}

const barData = computed(() => {
  const rows = Object.entries(store.byCategory)
    .sort((a,b) => b[1]-a[1]).slice(0,6)
    .map(([k, v]) => [k, v])
  return [['카테고리', '금액'], ...rows]
})
const barOptions = {
  title: 'TOP 6 지출 카테고리',
  legend: { position: 'none' },
  colors: ['#4f46e5'],
  chartArea: { width: '70%', height: '75%' }
}

const recent = computed(() =>
  [...store.items].sort((a,b) => b.date.localeCompare(a.date)).slice(0,5)
)
</script>

<template>
  <div>
    <div class="d-flex justify-content-between align-items-center mb-4">
      <div>
        <h2 class="mb-1">대시보드</h2>
        <p class="text-muted mb-0">한눈에 보는 가계 현황</p>
      </div>
      <button class="btn btn-primary" @click="store.fetchAll()">
        <i class="fa-solid fa-rotate me-1"></i>새로고침
      </button>
    </div>

    <div v-if="store.loading" class="text-center py-5">
      <div class="spinner-border text-primary"></div>
    </div>

    <template v-else>
      <div class="row g-3 mb-4">
        <div class="col-md-4">
          <div class="card stat-card p-3">
            <div class="d-flex align-items-center">
              <div class="stat-icon text-income" style="background:#dcfce7">
                <i class="fa-solid fa-arrow-trend-up"></i>
              </div>
              <div class="ms-3">
                <div class="text-muted small">총 수입</div>
                <div class="h4 mb-0 text-income">{{ fmt(store.totalIncome) }}</div>
              </div>
            </div>
          </div>
        </div>
        <div class="col-md-4">
          <div class="card stat-card p-3">
            <div class="d-flex align-items-center">
              <div class="stat-icon text-expense" style="background:#fee2e2">
                <i class="fa-solid fa-arrow-trend-down"></i>
              </div>
              <div class="ms-3">
                <div class="text-muted small">총 지출</div>
                <div class="h4 mb-0 text-expense">{{ fmt(store.totalExpense) }}</div>
              </div>
            </div>
          </div>
        </div>
        <div class="col-md-4">
          <div class="card stat-card p-3">
            <div class="d-flex align-items-center">
              <div class="stat-icon" style="background:var(--brand-soft);color:var(--brand)">
                <i class="fa-solid fa-piggy-bank"></i>
              </div>
              <div class="ms-3">
                <div class="text-muted small">잔액</div>
                <div class="h4 mb-0" :class="store.balance >= 0 ? 'text-income' : 'text-expense'">
                  {{ fmt(store.balance) }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="row g-3 mb-4">
        <div class="col-lg-8">
          <div class="card card-panel p-3">
            <GChart type="LineChart" :data="lineData" :options="lineOptions" :settings="{ packages: ['corechart'] }" />
          </div>
        </div>
        <div class="col-lg-4">
          <div class="card card-panel p-3">
            <GChart type="PieChart" :data="pieData" :options="pieOptions" :settings="{ packages: ['corechart'] }" />
          </div>
        </div>
      </div>

      <div class="row g-3">
        <div class="col-lg-6">
          <div class="card card-panel p-3">
            <GChart type="BarChart" :data="barData" :options="barOptions" :settings="{ packages: ['corechart'] }" />
          </div>
        </div>
        <div class="col-lg-6">
          <div class="card card-panel p-3">
            <h6 class="mb-3"><i class="fa-solid fa-clock-rotate-left me-2"></i>최근 거래</h6>
            <ul class="list-group list-group-flush">
              <li v-for="t in recent" :key="t.id" class="list-group-item d-flex justify-content-between align-items-center px-0">
                <div>
                  <div class="fw-semibold">{{ t.description }}</div>
                  <small class="text-muted">{{ t.date }} · <span class="badge badge-cat">{{ t.category }}</span></small>
                </div>
                <span :class="t.type === 'income' ? 'text-income' : 'text-expense'" class="fw-bold">
                  {{ t.type === 'income' ? '+' : '-' }}{{ fmt(t.amount) }}
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>
