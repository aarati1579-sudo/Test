const emojis = {
    r: "💎",
    p: "📃",
    s: "✂"
};

let userscore = 0;
let computerscore = 0;


function play(userchoice) {
    const choices = ["r", "p", "s"];
    const computerchoice = choices[Math.floor(Math.random() * 3)];

    let result = "";

    if (userchoice === computerchoice) {
        result = "It's a Draw! 🤝";
    } else if (
        (userchoice === "r" && computerchoice === "s") ||
        (userchoice === "s" && computerchoice === "p") ||
        (userchoice === "p" && computerchoice === "r")
    ) {
        result = "You Win! 🎉";
        userscore++;
    } else {
        result = "Better Luck Next Time! 😜";
        computerscore++;
    }

    const resultText = `You ${emojis[userchoice]} vs Computer ${emojis[computerchoice]}\n${result}`;

    const resultElement = document.getElementById("result");
    resultElement.innerText = resultText;

    // color feedback
    if (result.includes("Win")) {
        resultElement.style.color = "lightgreen";
    } else if (result.includes("Better")) {
        resultElement.style.color = "red";
    } else {
        resultElement.style.color = "yellow";
    }

    // update score
    document.getElementById("score").innerText =
        `Score: You ${userscore} - ${computerscore} Computer`;
}


