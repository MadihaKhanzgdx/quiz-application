var questions = [
  {
    question: "Q1: HTML Stands for?",
   answers: [
    {text:"Hyper Text Markup Language",correct:false },
    {text:"Hyper Text Markup Language",correct:true },
    {text:"Hyper Text Markup Language",correct:false },
   ]
   },
   {
     question: "CSS Stands for",
   answers: [
    {text:"Cascoding Style Sheets",correct:false },
    {text:"Cascading Style Sheets",correct:true },
    {text:"Cascating Style Sheets",correct:false },
   ]
   },
  {
    question: "push() method is used to add element in the start of array ",
   answers: [
    {text:"True",correct:false },
    {text:"False",correct:true },
    {text:"None of above",correct:false },
   ]
  },
  {
    question:  "Which tag is used to make element unique ",
   answers: [
    {text:"id",correct:true },
    {text:"class",correct:false },
    {text:"label",correct:false },
   ]
  },
  {
   question:  "CSS can be used with ______ methods ",
   answers: [
    {text:"8",correct:false },
    {text:"3",correct:true },
    {text:"4",correct:false },
   ]
  },
  {
     question: "In JS variable types are ____________ ",
   answers: [
    {text:"6",correct:false },
    {text:"3",correct:false },
    {text:"8",correct:true },
   ]
  }
];
var questionElement = document.getElementById("question");
var answerButtons = document.getElementById("answer-buttons");
var nextButton = document.getElementById("next-btn");

var currentQuestionIndex = 0;
var score = 0;


function startQuiz(){
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}

function showQuestion(){
    resetState();
    var currentQuestion = questions[currentQuestionIndex];
    var questionNo = currentQuestionIndex +1;
    questionElement.innerHTML = questionNo + ". " +currentQuestion.
    question ;

    currentQuestion.answers.forEach(answer =>{
      var button = document.createElement("button");
     button.innerHTML = answer.text;
     button.classList.add("btn");
      answerButtons.appendChild(button);
        // if
        // button.addEventListener("click",selectAnswer);


//     });
// }

// function  resetState(){
//     nextButton.style.display = "none";
//     while(answerButtons.firstChild){
//         answerButtons.removeChild(answerButtons.firstChild);

//     }
// }

// function selectAnswer(e){
//  var selectBtn = e.target;
//  var isCorrect = selectBtn.dataset.correct ==="true";
//  if(isCorrect){
//     selectBtn.classList.add("correct");
//  }else{
//     selectBtn.classList.add("incorrect");
//  }
//   Array.from(answerButtons.children).forEach(button =>{
//     if(button.dataset.correct === "true"){
//         button.classList.add("correct");
//     }
//     button.dissable = true ;
//  });
//  nextButton.style.display ="block";
//  }
// function showScore(){
//   resetState();
//   questionElement.innerText = `you scored ${score} out of ${questions.
//     length}!`;
//     nextButton.innerText = "Play Again "
//   nextButton.style.display = "block";
// }
// function handleNextButton(){
//   currentQuestionIndex++;
//   if(currentQuestionIndex < questions.length){
//     showQuestion();
//   }else{
//     showScore();
//   }
// }

//  nextButton.addEventListener("click",()=>{
//   if(currentQuestionIndex < questions.length){
//     handleNextButton();
//   }else{
//     startQuiz();
//   }
//  })
startQuiz();

