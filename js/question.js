// ../data/data.js를 읽어들임
import { questions } from "../data/data.js";

// console.log("question.js 입니다.")
// console.log(questions)
// console.log(questions[0].number)
// console.log(questions[0]['number'])
// console.log(questions[0].question)
// console.log(questions[0].choices)
// console.log(questions[0].choices[0].text)
// console.log(questions[0].choices[0].value)

// 화면위치를 찾는 태그의 변수 선언
const numberEl = document.querySelector('.number')
const questionEl = document.querySelector('.question')
const choice1El = document.querySelector('.choice1')
const choice2El = document.querySelector('.choice2')
// 프로그래스바의 노랑색 위치
const progressValueEl = document.querySelector('.progress .value') 

// 질문 답을 선택했을 때 이벤트가 발생하도록 처리
// 해당 버튼이 눌리면 정의된 함수가 실행되도록 함.
// 두개의 choice1~2가 눌리면 함수가 실행되도록 함.
choice1El.addEventListener('click', function(){
    // choices의 눌린 색인값 전달
    nextQuestion(0)
})
choice2El.addEventListener('click', function(){
    // choices의 눌린 색인값 전달
    nextQuestion(1)
})

// 현재 선택한 질문 번호 변수로 저장
let currentNumber = 0

// 질문 출력 영역을 함수로 정의
function renderQuestion() {
    // 현재 질문을 변수로 저장
    const question = questions[currentNumber]
    numberEl.innerHTML = question.number
    questionEl.innerHTML = question.question
    choice1El.innerHTML = question.choices[0].text
    choice2El.innerHTML = question.choices[1].text
    // 진행막대 보이기
    // 10%~100%, currentNumber : 0 ~ 9
    const percent = (currentNumber + 1) * 10
    progressValueEl.style.width = percent + '%' 
}
// 함수를 호출
renderQuestion()

// mbti 결과를 담을 변수 선언
let mbti = ''
function nextQuestion(choiceNumber){
    const question = questions[currentNumber]
    // 선택한 답안의 questions[0].choices[0].value
    // questions[0].choices[1].value
    // 연속적으로 선택한 값을 이어붙여서 mbti 결과 생성
    mbti = mbti + question.choices[choiceNumber].value
    console.log('mbti = ' + mbti)
    // 마지막 질문이면 결과페이지로 이동
    if(currentNumber === questions.length - 1){
        showResultPage()
        return
    }

    currentNumber = currentNumber + 1
    
    renderQuestion()
}

// 결과 페이지로 이동하는 함수
function showResultPage(){
    // 쿼리스트링
    // ./results.html?mbti=isfj
    location.href = './results.html?mbti=' + mbti
}