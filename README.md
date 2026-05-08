# 가계부 대시보드 (Vue 3 + json-server)

## 기술 스택
- **Vue 3 (Composition API)** + Vite
- **Pinia** (`src/stores/transactions.js` — axios로 json-server 연결)
- **Vue Router 4**
- **Bootstrap 5** + **Font Awesome 6** (CDN)
- **Google Charts** (`vue-google-charts`)
- **Axios** + **json-server**

## 실행 방법

```bash
# 1. 의존성 설치
npm install

# 2. 샘플 데이터 100건 생성
node generate-data.js

# 3. json-server + Vite 동시 실행
npm start
```

- 앱: http://localhost:5173
- API: http://localhost:3001/transactions

## 폴더 구조
```
src/
  api/http.js              # axios 인스턴스
  stores/transactions.js   # Pinia 스토어 (json-server 연결부)
  router/index.js
  views/
    Dashboard.vue          # 대시보드 (Google Charts)
    Transactions.vue       # 거래 목록 / 검색 / 삭제
    AddTransaction.vue     # 거래 추가 폼
  App.vue
  main.js
```

---

## 📊 json-server & db.json 상세 설명

### db.json이란?

**db.json**은 json-server에서 사용되는 **로컬 JSON 데이터베이스 파일**입니다.
- 실제 데이터베이스(MySQL, PostgreSQL)를 대신하는 간단한 JSON 파일
- 개발 단계에서 빠르게 REST API 테스트 가능
- 파일 기반이므로 서버를 재시작하면 메모리에 있던 변경사항이 사라질 수 있음

### db.json 구조

```json
{
  "transactions": [
    {
      "id": 1,
      "date": "2026-05-01",
      "category": "식비",
      "description": "점심 식사",
      "amount": 15000,
      "type": "지출"
    },
    {
      "id": 2,
      "date": "2026-05-02",
      "category": "급여",
      "description": "월급",
      "amount": 3000000,
      "type": "수입"
    },
    ...
  ]
}
```

### 주요 필드 설명

| 필드 | 타입 | 설명 |
|------|------|------|
| `id` | Number | 고유 식별자 (자동 증가) |
| `date` | String | 거래 날짜 (YYYY-MM-DD) |
| `category` | String | 카테고리 (식비, 급여, 교통비 등) |
| `description` | String | 거래 설명/메모 |
| `amount` | Number | 거래 금액 |
| `type` | String | 거래 유형 (수입/지출) |

### json-server 자동 생성 API

json-server는 db.json을 기반으로 **자동으로 REST API**를 생성합니다:

```
GET    http://localhost:3001/transactions        # 모든 거래 조회
GET    http://localhost:3001/transactions/:id    # 특정 거래 조회
POST   http://localhost:3001/transactions        # 새 거래 추가
PUT    http://localhost:3001/transactions/:id    # 거래 수정
DELETE http://localhost:3001/transactions/:id    # 거래 삭제
```

---

## 🔄 Vue 서버 & json-server 관계도

### 아키텍처 다이어그램

```
┌─────────────────────────────────────────────────────────────────┐
│                        사용자 브라우저                            │
│                   http://localhost:5173                          │
└──────────────────────────┬──────────────────────────────────────┘
                           │
                           │ HTTP Request/Response
                           │
┌──────────────────────────▼──────────────────────────────────────┐
│                    Vue 3 + Vite 서버                             │
│                  (Dev Server - Port 5173)                        │
│                                                                  │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │ Vue Components (Dashboard, Transactions, AddTransaction) │ │
│  └────────────────┬─────────────────────────────────────────┘ │
│                   │                                            │
│  ┌────────────────▼─────────────────────────────────────────┐ │
│  │          Pinia Store (State Management)                 │ │
│  │    src/stores/transactions.js                           │ │
│  │  - 상태 관리 (거래 데이터)                              │ │
│  │  - 액션 (API 호출 로직)                                │ │
│  └────────────────┬─────────────────────────────────────────┘ │
│                   │                                            │
│  ┌────────────────▼─────────────────────────────────────────┐ │
│  │         Axios HTTP Client                              │ │
│  │       src/api/http.js                                  │ │
│  │  (json-server와 통신)                                  │ │
│  └────────────────┬─────────────────────────────────────────┘ │
└───────────────────┼────────────────────────────────────────────┘
                    │
                    │ REST API Call
                    │ POST/GET/PUT/DELETE
                    │
┌───────────────────▼────────────────────────────────────────────┐
│             json-server (Port 3001)                            │
│          Node.js 기반 REST API 서버                             │
│                                                                │
│  ┌──────────────────────────────────────────────────────────┐ │
│  │              db.json                                     │ │
│  │  (로컬 JSON 데이터베이스)                                 │ │
│  │                                                          │ │
│  │  {                                                       │ │
│  │    "transactions": [                                     │ │
│  │      { "id": 1, "date": "...", "amount": 15000 },       │ │
│  │      { "id": 2, "date": "...", "amount": 3000000 },     │ │
│  │      ...                                                 │ │
│  │    ]                                                     │ │
│  │  }                                                       │ │
│  └──────────────────────────────────────────────────────────┘ │
│                                                                │
│  (자동 생성된 REST API 엔드포인트)                              │
│  - GET /transactions         ✓                                │
│  - POST /transactions        ✓                                │
│  - PUT /transactions/:id     ✓                                │
│  - DELETE /transactions/:id  ✓                                │
└────────────────────────────────────────────────────────────────┘
```

### 데이터 흐름 예시

#### 1️⃣ **거래 조회 (GET)**
```
사용자가 "거래 목록" 페이지 방문
    ↓
Vue Component 마운트
    ↓
Pinia Store의 fetchTransactions() 호출
    ↓
Axios → GET http://localhost:3001/transactions
    ↓
json-server가 db.json 파일 읽기
    ↓
응답: [{ id: 1, ... }, { id: 2, ... }, ...]
    ↓
Pinia Store 상태 업데이트
    ↓
Vue Component 리렌더링 (거래 목록 표시)
```

#### 2️⃣ **거래 추가 (POST)**
```
사용자가 "거래 추가" 폼 작성 후 제출
    ↓
Vue Component에서 Pinia Store의 addTransaction() 호출
    ↓
Axios → POST http://localhost:3001/transactions
{
  "date": "2026-05-08",
  "category": "식비",
  "amount": 12000,
  "type": "지출"
}
    ↓
json-server가 새 데이터를 db.json에 추가 + id 자동 할당
    ↓
응답: { id: 101, date: "...", ... }
    ↓
Pinia Store 상태 업데이트
    ↓
Dashboard 차트 자동 갱신
```

#### 3️⃣ **거래 삭제 (DELETE)**
```
사용자가 거래 항목의 "삭제" 버튼 클릭
    ↓
Vue Component에서 Pinia Store의 deleteTransaction(id) 호출
    ↓
Axios → DELETE http://localhost:3001/transactions/1
    ↓
json-server가 db.json에서 해당 id 항목 삭제
    ↓
응답: 204 No Content (성공)
    ↓
Pinia Store 상태 업데이트
    ↓
거래 목록 재렌더링 (삭제된 항목 제외)
```

---

## 🔌 Axios 설정 (src/api/http.js)

```javascript
import axios from 'axios'

const http = axios.create({
  baseURL: 'http://localhost:3001',
  timeout: 5000,
  headers: {
    'Content-Type': 'application/json'
  }
})

export default http
```

---

## 💾 Pinia Store 예시 (src/stores/transactions.js)

```javascript
import { defineStore } from 'pinia'
import { ref } from 'vue'
import http from '@/api/http'

export const useTransactionStore = defineStore('transactions', () => {
  const transactions = ref([])

  // 모든 거래 조회
  const fetchTransactions = async () => {
    try {
      const { data } = await http.get('/transactions')
      transactions.value = data
    } catch (error) {
      console.error('거래 조회 실패:', error)
    }
  }

  // 거래 추가
  const addTransaction = async (newTransaction) => {
    try {
      const { data } = await http.post('/transactions', newTransaction)
      transactions.value.push(data)
      return data
    } catch (error) {
      console.error('거래 추가 실패:', error)
    }
  }

  // 거래 삭제
  const deleteTransaction = async (id) => {
    try {
      await http.delete(`/transactions/${id}`)
      transactions.value = transactions.value.filter(t => t.id !== id)
    } catch (error) {
      console.error('거래 삭제 실패:', error)
    }
  }

  return { transactions, fetchTransactions, addTransaction, deleteTransaction }
})
```

---

## 📝 json-server 장점 & 단점

### ✅ 장점
- **설치 간단**: `npm install -g json-server`
- **빠른 개발**: 백엔드 없이 빠르게 프로토타이핑 가능
- **자동 API 생성**: db.json만 있으면 REST API 자동 생성
- **필터링/정렬 지원**: `?category=식비&_sort=date`

### ❌ 단점
- **프로덕션 부적합**: 프로덕션 환경에서는 사용 불가
- **동시 접근 문제**: 여러 요청 동시에 처리 시 데이터 손상 가능
- **인증 미지원**: 기본적으로 사용자 인증 기능 없음
- **파일 기반**: 대규모 데이터에 부적합

---

## 🚀 다음 단계

프로덕션 배포 시 json-server를 실제 데이터베이스로 교체:
- **Node.js/Express** + **MongoDB**
- **Node.js/Express** + **PostgreSQL**
- **Firebase Realtime Database**
- **Supabase** (PostgreSQL 기반)

Axios의 `baseURL`만 변경하면 Vue 컴포넌트는 수정 없이 작동합니다! ✨
