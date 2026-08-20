const app=document.querySelector(".quiz");
const playquiz=document.querySelector(".start");
const getstarted=document.getElementById("set");
const ques=document.getElementById("questions");
const ans=document.getElementById("options");
const after=document.getElementById("next");
const finish=document.getElementById("complete");
const scoreElement=document.getElementById("Scorecard");
const reset=document.getElementById("restart");
let currq=0;
let curra=0; 
let score=0;
let arr=[{
    Questions:"What is full form of HTML?",
    Options:["Hyper Text Mail Language",
        "Hyper Text Markup Language",
    "Hyper Text Makeup Language",],
    Answer:"Hyper Text Markup Language",
},
{
    Questions:"What is use of CSS?",
    Options:["Styling a HTML doc",
        "API calling",
        "Backend programming",
        "Database connection",
    ],
    Answer:"Styling a HTML doc",
},
{
    Questions:"Where is the JS used?",
    Options:["Frontend scripting",
        "Backend scripting",
        "Both A and B",
        "None of the above",
    ],
    Answer:"Both A and B",
}]

getstarted.addEventListener("click",function(){

app.style.display="none";
playquiz.style.display="block";
showquestion();
return;
});
function showquestion(){
    const currentquestion=arr[currq];
    ques.textContent=currentquestion.Questions;
    ans.innerHTML="";
    after.style.display="none";
    currentquestion.Options.forEach(function(option){
    const button=document.createElement("button");
    button.textContent=option;
    button.classList.add("option-btn");
    button.addEventListener("click",function(){
        const alloption=document.querySelectorAll(".option-btn");
        alloption.forEach(function (btn){
button.classList.remove("selected");
        })
    button.classList.add("selected");
        if(option===currentquestion.Answer){
            score++;
        }
        console.log("option clicked");
        console.log(after);
        after.style.display="block";
    })
    ans.appendChild(button);
    });
}
 after.addEventListener("click",function(){
        currq++;
        if(currq<arr.length){
            showquestion();
    }else{
        showscore();
    }
    });
function showscore(){
    playquiz.style.display="none";
    finish.style.display="block";
    scoreElement.textContent=`🎉🎉Your score is: ${score} out of ${arr.length}`;
}
reset.addEventListener("click",function(){
currq=0;
score=0;
finish.style.display="none";
app.style.display="block";
});
