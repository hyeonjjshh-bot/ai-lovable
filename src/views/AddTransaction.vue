<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useTransactionStore } from '../stores/transactions'

const router = useRouter()
const store = useTransactionStore()

const form = ref({
  type: 'expense',
  category: '식비',
  description: '',
  amount: 0,
  date: new Date().toISOString().slice(0, 10)
})

const categories = {
  expense: ['식비','교통','쇼핑','주거','의료','문화','교육','기타'],
  income: ['급여','보너스','용돈','투자','기타']
}

const submit = async () => {
  if (!form.value.description || form.value.amount <= 0) {
    alert('내용과 금액을 입력하세요.')
    return
  }
  await store.addTransaction({ ...form.value, amount: Number(form.value.amount) })
  router.push('/transactions')
}
</script>

<template>
  <div>
    <h2 class="mb-4">거래 추가</h2>
    <div class="card card-panel p-4" style="max-width:600px">
      <form @submit.prevent="submit">
        <div class="mb-3">
          <label class="form-label">유형</label>
          <div class="btn-group w-100">
            <input type="radio" class="btn-check" id="t-exp" value="expense" v-model="form.type" />
            <label class="btn btn-outline-danger" for="t-exp"><i class="fa-solid fa-minus me-1"></i>지출</label>
            <input type="radio" class="btn-check" id="t-inc" value="income" v-model="form.type" />
            <label class="btn btn-outline-success" for="t-inc"><i class="fa-solid fa-plus me-1"></i>수입</label>
          </div>
        </div>
        <div class="mb-3">
          <label class="form-label">카테고리</label>
          <select v-model="form.category" class="form-select">
            <option v-for="c in categories[form.type]" :key="c" :value="c">{{ c }}</option>
          </select>
        </div>
        <div class="mb-3">
          <label class="form-label">설명</label>
          <input v-model="form.description" class="form-control" placeholder="예: 점심 식사" />
        </div>
        <div class="mb-3">
          <label class="form-label">금액 (원)</label>
          <input v-model.number="form.amount" type="number" class="form-control" min="0" />
        </div>
        <div class="mb-3">
          <label class="form-label">날짜</label>
          <input v-model="form.date" type="date" class="form-control" />
        </div>
        <button class="btn btn-primary w-100"><i class="fa-solid fa-check me-1"></i>저장</button>
      </form>
    </div>
  </div>
</template>
