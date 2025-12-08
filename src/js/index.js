import { checkAllSequence, checkAllDouble } from "./gameLogic.js";
import { addImage, resetBoardDisplay } from "./ui.js";
import { scanForSpace } from "./utils.js";

let ticTacToeArray = [
    [[], [], []],
    [[], [], []],
    [[], [], []],
];
let listOfElement = [];
let ticTacToeDisplay;
let level;

function randomRun(listOfElement) {
    const spaceAvailable = scanForSpace(ticTacToeArray);
    const random = Math.floor(Math.random() * spaceAvailable.length);

    if (!spaceAvailable) {
        alert("Draw");
        return resetGame();
    }

    let index1 = spaceAvailable[random][0];
    let index2 = spaceAvailable[random][1];

    ticTacToeArray[index1][index2].push("o");
    addImage({ box: listOfElement[index1][index2], type: "o" });
}

function tacticalRun(listOfElement, targetCoordinat) {
    const spaceAvailable = scanForSpace(ticTacToeArray);

    if (!spaceAvailable) {
        alert("Draw");
        return resetGame();
    }

    const index1 = targetCoordinat[0][0][0];
    const index2 = targetCoordinat[0][0][1];

    ticTacToeArray[index1][index2].push("o");
    addImage({ box: listOfElement[index1][index2], type: "o" });
}

function botDecision(listOfElement) {
    if (level === "easy") {
        return randomRun(listOfElement);
    }

    const attackTargetCoordinat = checkAllDouble("o", ticTacToeArray);
    const defenseTargetCoordinat = checkAllDouble("x", ticTacToeArray);

    if (attackTargetCoordinat) {
        tacticalRun(listOfElement, attackTargetCoordinat);
    } else if (defenseTargetCoordinat) {
        tacticalRun(listOfElement, defenseTargetCoordinat);
    } else {
        randomRun(listOfElement);
    }
}

function botRun(listOfElement) {
    botDecision(listOfElement);

    const result = checkAllSequence("o", ticTacToeArray);
    if (result) {
        setTimeout(() => {
            alert("Kamu kalah.. Silahkan Coba lagi");
            return resetGame();
        }, 150);
    }
}

function playerRun({ index, box }, listOfElement) {
    const spaceAvailable = scanForSpace(ticTacToeArray);

    const isAvailable = spaceAvailable
        .map(JSON.stringify)
        .includes(JSON.stringify(index));

    if (!isAvailable) {
        return;
    }

    ticTacToeArray[index[0]][index[1]].push("x");
    addImage({ box, type: "x" });

    const result = checkAllSequence("x", ticTacToeArray);
    if (result) {
        setTimeout(() => {
            alert("Selamat kamu menang");
            return resetGame();
        }, 150);
    } else {
        setTimeout(() => {
            botRun(listOfElement);
        }, 150);
    }
}

function resetGame() {
    ticTacToeArray = [
        [[], [], []],
        [[], [], []],
        [[], [], []],
    ];

    resetBoardDisplay(ticTacToeDisplay);
}

window.onload = () => {
    ticTacToeDisplay = document.getElementById("tic-tac-toe");
    const allElement = ticTacToeDisplay.querySelectorAll(".rows");
    const resetButton = document.getElementById("reset-button");

    const levelSelect = document.getElementById("level-select");
    level = levelSelect.value;

    levelSelect.addEventListener("change", (e) => {
        level = e.target.value;
        resetGame();
    });

    resetButton.addEventListener("click", (e) => {
        resetGame();
    });

    allElement.forEach((element) => {
        let column = element.querySelectorAll(".col");
        listOfElement.push(column);
    });

    listOfElement.forEach((element, indexTop) => {
        element.forEach((e, indexDown) => {
            e.addEventListener("click", () => {
                playerRun(
                    { index: [indexTop, indexDown], box: e },
                    listOfElement
                );
            });
        });
    });
};
