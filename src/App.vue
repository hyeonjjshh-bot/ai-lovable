<script setup>
import { RouterView, RouterLink } from 'vue-router'
</script>

<template>
  <div class="container-fluid">
    <div class="row">
      <aside class="col-md-2 sidebar p-3">
        <h4 class="text-white mb-4"><i class="fa-solid fa-wallet me-2"></i>MyBudget</h4>
        <ul class="nav flex-column">
          <li class="nav-item">
            <RouterLink to="/" class="nav-link"><i class="fa-solid fa-chart-line me-2"></i>대시보드</RouterLink>
          </li>
          <li class="nav-item">
            <RouterLink to="/transactions" class="nav-link"><i class="fa-solid fa-list me-2"></i>거래 내역</RouterLink>
          </li>
          <li class="nav-item">
            <RouterLink to="/add" class="nav-link"><i class="fa-solid fa-plus me-2"></i>거래 추가</RouterLink>
          </li>
        </ul>
      </aside>
      <main class="col-md-10 p-4">
        <RouterView />
      </main>
    </div>
  </div>
</template>
