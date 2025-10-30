const Choices = document.querySelectorAll(".choice");
const UserScore = document.querySelector("#user-score");
const CompScore = document.querySelector("#comp-score");
const MsgPara = document.querySelector("#msg");
let CompScoreCard = 0;
let UserScoreCard = 0;

Choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        let UserChoice = choice.getAttribute("id");
        console.log("user =", UserChoice);
        CompChoiceFun(UserChoice);
    });
});

const CompChoiceFun = (UserChoice) => {
    let CompIndx = Math.floor(Math.random() * 3);
    let ChoicesArr = ["rock", "paper", "scissors"];
    let CompChoice = ChoicesArr[CompIndx];
    console.log(CompChoice);
    ShoWiner(UserChoice, CompChoice);
}

const ShoWiner = (UserChoice, CompChoice) => {
    if(UserChoice === CompChoice) {
        DrawGame(UserChoice, CompChoice);
        MsgPara.style.backgroundColor = "lightgray";
        MsgPara.style.color = "black";
    } else {
        let UserWin = true;
        if(UserChoice === "rock") {
           UserWin = CompChoice === "paper" ? false : true;
        } else if(UserChoice === "paper") {
           UserWin = CompChoice === "scissors" ? false : true;
        } else {
            UserWin = CompChoice === "rock" ? false : true;
        }
        Winner(UserWin, UserChoice, CompChoice);
    }
    }

    const Winner = (UserWin, UserChoice, CompChoice) => {
        if(UserWin) {
            MsgPara.innerText = `You won! Your ${UserChoice} Beats Computer ${CompChoice}`;
            MsgPara.style.backgroundColor = "green";
            MsgPara.style.color = "white";
            // MsgPara.style.boxShadow = "0px 0px 15px lightblue";
            UserScoreCard++;
            UserScore.innerText = UserScoreCard;
            console.log("you win")
        } else {
            MsgPara.innerText = `You lost Computer ${CompChoice} Beats Your ${UserChoice}`;
            MsgPara.style.backgroundColor = "red";
            MsgPara.style.color = "white";
            CompScoreCard++;
            CompScore.innerText = CompScoreCard;
            console.log("you lost");
        }
    }

const DrawGame = (UserChoice, CompChoice) => {
    MsgPara.innerText = `Game was Draw UserChoice ${UserChoice} and CompChoice ${CompChoice}`;
}
