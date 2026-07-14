let container = document.getElementById('container');
let mcqContainer = document.getElementById('mcqOptions');
let congratsSec = document.getElementById('congrats');
let subjects = document.querySelectorAll('#imgContainer')
const quizQuestions = await fetch('questions.json').then(response => response.json()).then(data => data.subjects);
let next = document.querySelector('#mcqOptions button');
let randomBtn = document.querySelector('#quizOption button');
let homeBtn = document.querySelector('#congrats button');
let correct = document.querySelector('#mcqOptions h1 #correct');
let wrong = document.querySelector('#mcqOptions h1 #wrong');
let scoreHolder = document.getElementById('score');
let totalQues = document.getElementById('totalQues');
let optionDiv = document.querySelectorAll('#mcqOptions div p');

container.style.display = "flex";
mcqContainer.style.display = "none";
congratsSec.style.display = "none";
correct.style.display = "none";
wrong.style.display = "none";

let index = 0;
let score;

let data;

function showQiuz(subject) {
    score = 0;
    index = 0;
    let temp;

    for (let i = 0; i < quizQuestions.length; i++) {
        if (quizQuestions[i].subject == subject) {
            temp = quizQuestions[i];
        }
    }

    data = temp.questions;
    questionContainer(index, data);
}

function checkOption(e) {
    e.target.classList.add('selected');
    document.querySelector('#mcqOptions div').classList.add('disabled');
    if (data[index].answer === e.target.textContent) {
        score++;
        correct.style.display = "block";
        wrong.style.display = "none";
    } else {
        correct.style.display = "none";
        wrong.style.display = "block";
    }
}

function questionContainer(index, data) {
    correct.style.display = "none";
    wrong.style.display = "none";
    if (container.style.display !== "none") {
        container.style.display = "none";
    }
    if (index === data.length) {
        congratsSec.style.display = "flex";
        mcqContainer.style.display = "none";
        scoreHolder.textContent = score;
        totalQues.textContent = data.length;
    } else {
        mcqContainer.style.display = "flex";
        let ques = document.querySelector('#mcqOptions h1');
        ques.textContent = data[index].question;
        optionDiv.forEach((ele, indx) => {
            ele.textContent = data[index].options[indx];
            ele.classList.remove('selected');
        })
    }
}

subjects.forEach((sub) => {
    sub.addEventListener('click', () => {
        showQiuz(sub.className);
    })
})

optionDiv.forEach((ele)=>{
    ele.addEventListener('click',checkOption);
})

next.addEventListener('click', () => {
    index++;
    document.querySelector('#mcqOptions div').classList.remove('disabled');
    questionContainer(index, data);
})

randomBtn.addEventListener('click', () => {
    let i = Math.floor(Math.random() * (subjects.length));
    showQiuz(subjects[i].className);
})

homeBtn.addEventListener('click', () => {
    index = 0;
    score = 0;
    container.style.display = "flex";
    congratsSec.style.display = "none";
})