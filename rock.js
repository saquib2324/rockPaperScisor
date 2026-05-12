let userScore=0;
let compScore=0;

let choices=document.querySelectorAll(".image");
let msg=document.querySelector("#msg");
let msgContainer=document.querySelector(".msg-container")
let userScoreP=document.querySelector(".userScore");
let compScoreP=document.querySelector(".compScore");

const genCompChoice=()=>{

    let options=["rock","paper","scisor"];
    let randIndx=Math.floor(Math.random()*3);
    return options[randIndx];

}

const draw=()=>{
    console.log("Game is Draw");
    msg.innerText="DRAW . Pls play again!";
     msgContainer.style.backgroundColor="black";
}

let showWinner=(userWin)=>{
    if(userWin){
        console.log("you win ");
        userScore++;
        userScoreP.innerText=userScore;
        msg.innerText="you win ";
        msgContainer.style.backgroundColor="green";
    }else{
        console.log("computer won ");
        compScore++;
        compScoreP.innerText=compScore;
        msg.innerText="you lose ";
        msgContainer.style.backgroundColor="red";
    }
}


const playGame=(userChoice)=>{
 console.log("you chose = ",userChoice);
// computer choice ayegi 
let compChoice=genCompChoice();
console.log("computer chose= ",compChoice);

if(userChoice===compChoice){
    draw();
}else{
    let userWin=true;

if(userChoice==="rock"){
    userWin= compChoice==="paper"?false:true;

}else if(userChoice==="paper"){
    userWin= compChoice==="rock"?true:false;
}else {
    userWin=compChoice==="rock"?false:true;

}
showWinner(userWin);
}
}

choices.forEach((choice)=>{


 choice.addEventListener("click",()=>{
    let userChoice=choice.getAttribute("id");
    
    playGame(userChoice);
 })

})