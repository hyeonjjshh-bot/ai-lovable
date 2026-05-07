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
