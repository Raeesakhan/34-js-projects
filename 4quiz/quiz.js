const quiz = [
    {
        question: " what is the most used programming language of 2024",
        ans1text: "java",
        ans2text: "js",
        ans3text: "c++",
        ans4text: "c",
        answer: "js",

    },
    {
        question: " who is pm of USA",
        ans1text: "jdkedoe",
        ans2text: "joe Bidaen",
        ans3text: "kww ",
        ans4text: "cjnoewm",
        answer: "joe Bidaen",

    },
    {
        question: " HTML stand for",
        ans1text: "nowwm+",
        ans2text: "smow",
        ans3text: "hyper text markup Language",
        ans4text: " wowd cniru v",
        answer: "hyper text markup Language",

    },
    {
        question: " css stands for",
        ans1text: "ws xolsw",
        ans2text: "nwcmwncbv",
        ans3text: "womcid cjd mko",
        ans4text: " cascading style sheet",
        answer: " cascading style sheet",

    },
]

let question = document.getElementById("question")
console.log(question)
console.log(question.textContent)
const optionA = document.getElementById("text_option_a")
const optionB = document.getElementById("text_option_b")
const optionC = document.getElementById("text_option_c")
const optionD = document.getElementById("text_option_d")
const answerElement = document.querySelectorAll(".answer")


console.log(optionA)
console.log(optionB)
console.log(optionC)
console.log(optionD)
console.log(optionA.textContent)
console.log(optionB.textContent)
console.log(optionC.textContent)
console.log(optionD.textContent)

const submit = document.getElementById("submit-btn")
let currentQuestion = 0;
let score = 0;
console.log(quiz[currentQuestion].question)
console.log(quiz[currentQuestion].ans1text)
console.log(quiz[currentQuestion].ans2text)
console.log(quiz[currentQuestion].ans3text)
console.log(quiz[currentQuestion].ans4text)
question.textContent = quiz[currentQuestion].question;
optionA.textContent = quiz[currentQuestion].ans1text;
optionB.textContent = quiz[currentQuestion].ans2text;
optionC.textContent = quiz[currentQuestion].ans3text;
optionD.textContent = quiz[currentQuestion].ans4text;

console.log("answerElement", answerElement)

submit.addEventListener(("click"), () => {
    const checkedAns = document.querySelector('input[type="radio"]:checked')
    console.log(checkedAns)
    // console.log(checkedAns.nextElementSibling.textContent)
    if (checkedAns === null) {
        alert("please select an answer")
    } else {
        if (checkedAns.nextElementSibling.textContent === quiz[currentQuestion].answer) {
            score++;
        }
        
        currentQuestion++;

        if (currentQuestion < quiz.length) {

            question.textContent = quiz[currentQuestion].question;
            optionA.textContent = quiz[currentQuestion].ans1text;
            optionB.textContent = quiz[currentQuestion].ans2text;
            optionC.textContent = quiz[currentQuestion].ans3text;
            optionD.textContent = quiz[currentQuestion].ans4text;

            checkedAns.checked = false;

        }
        else{
            alert("your score is "+score + "out of"+quiz.length)
            location.reload();
        }
    }
});






