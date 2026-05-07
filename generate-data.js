// 100건 샘플 거래 생성 → db.json
import fs from 'fs'

const expenseCats = ['식비','교통','쇼핑','주거','의료','문화','교육','기타']
const incomeCats = ['급여','보너스','용돈','투자','기타']
const expenseDesc = {
  식비: ['점심 식사','저녁 외식','커피','마트 장보기','배달 주문','편의점'],
  교통: ['지하철','버스','택시','주유','KTX'],
  쇼핑: ['옷 구매','신발','화장품','전자제품','생활용품'],
  주거: ['월세','관리비','전기요금','수도요금','가스요금'],
  의료: ['병원 진료','약국','건강검진'],
  문화: ['영화','콘서트','도서','넷플릭스','게임'],
  교육: ['학원','온라인 강의','책'],
  기타: ['선물','경조사','기부']
}
const incomeDesc = {
  급여: ['월급'],
  보너스: ['성과급','명절 보너스'],
  용돈: ['부모님 용돈'],
  투자: ['주식 배당','이자 수익'],
  기타: ['중고거래','환급']
}

const rand = (a) => a[Math.floor(Math.random() * a.length)]
const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min

const transactions = []
for (let i = 1; i <= 100; i++) {
  const isIncome = Math.random() < 0.25
  const type = isIncome ? 'income' : 'expense'
  const category = isIncome ? rand(incomeCats) : rand(expenseCats)
  const description = isIncome ? rand(incomeDesc[category]) : rand(expenseDesc[category])
  const amount = isIncome
    ? randInt(50, 350) * 10000
    : randInt(3, 200) * 1000

  const month = randInt(1, 6)
  const day = randInt(1, 28)
  const date = `2025-${String(month).padStart(2,'0')}-${String(day).padStart(2,'0')}`

  transactions.push({ id: i, type, category, description, amount, date })
}

fs.writeFileSync('db.json', JSON.stringify({ transactions }, null, 2))
console.log('db.json 생성 완료 (100건)')
