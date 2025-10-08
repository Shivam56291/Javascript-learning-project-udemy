"use script";

let secretNumber = Math.trunc(Math.random() * 30) + 1;

let highScore = 0;
let score = 10;

// function of querySelector
const displayMessage = function (message) {
    document.querySelector(".message").textContent = message;
};

// Again button functionalities
document.querySelector(".again").addEventListener("click", function () {
    score = 10;
    secretNumber = Math.trunc(Math.random() * 30) + 1;
    // document.querySelector(".message").textContent = "Start guessing...";
    displayMessage("Start guessing...");
    document.querySelector(".score").textContent = score;
    document.querySelector(".guess").value = "";

    document.querySelector(".number").textContent = "?";
    document.querySelector("body").style.backgroundColor = "#222";

    document.querySelector(".number").style.width = "15rem";
});

// GAme logic
document.querySelector(".check").addEventListener("click", function () {
    const guess = Number(document.querySelector(".guess").value);
    console.log(guess, typeof guess);

    // When there is no Input
    if (!guess) {
        // document.querySelector(".message").textContent = "⛔ No number!";
        displayMessage("⛔ No number!");

        // When player wins
    } else if (guess === secretNumber) {
        document.querySelector(".number").textContent = secretNumber;

        // document.querySelector(".message").textContent = "🎉 Correct Number!";
        displayMessage("🎉 Correct Number!");

        document.querySelector("body").style.backgroundColor = "#60b347";

        document.querySelector(".number").style.width = "30rem";

        if (score > highScore) {
            highScore = score;
            document.querySelector(".highscore").textContent = highScore;
        }

        // When player guess too high
    } else {
        if (score > 1) {
            // document.querySelector(".message").textContent = guess > secretNumber ? "📈 Too high!" : "📉 Too low!";
            displayMessage(
                guess > secretNumber ? "📈 Too high!" : "📉 Too low!"
            );
            score--;
            document.querySelector(".score").textContent = score;
        } else {
            // document.querySelector(".message").textContent = "🤦🏼 You lost the game!";
            displayMessage("🤦🏼 You lost the game!");
            document.querySelector(".score").textContent = 0;
        }
    }
});
