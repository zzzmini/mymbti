// data.js 안에 
import { results, mbtis } from "../data/data.js";
// http://127.0.0.1:5500/results.html?mbti=isfj

// 쿼리스트링에서 mbti 값 꺼내기
const params = new URLSearchParams(location.search)
const mbti = params.get('mbti')

// mbtis 객체에서 mbti 의 값을 찾아요
const resultIndex = mbtis[mbti]
console.log('resultIndex : ' + resultIndex)
console.log('전달받은 파라미터 : ' + mbti)
// 결과출력에 필요한 데이터 가져오기
const result = results[resultIndex]
console.log(result)
// console.log(results)
// console.log(mbtis)

// 화면에 채우기 작업
const titleEl = document.querySelector('.page-title')
const characterEl = document.querySelector('.character')
const lectureEl = document.querySelector('.lecture')
const lectureImgEl = document.querySelector('.lecture img')
const boxEls = document.querySelectorAll('.box')
const jobEls = document.querySelectorAll('.job')

// 값 할당하기
titleEl.innerHTML = result.title 
characterEl.src = result.character
lectureEl.href = result.lectureUrl
lectureImgEl.src = result.lectureImg

// box와 job을 forEach 구문으로 처리
boxEls.forEach(function(boxEl, index){
    boxEl.innerHTML = result.results[index]
})

jobEls.forEach(function(job, index){
    job.innerHTML = result.jobs[index]
})