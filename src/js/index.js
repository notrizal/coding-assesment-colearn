let ticTacToeArray = [
    [[], [], []],
    [[], [], []],
    [[], [], []],
];
let listOfElement = [];
let ticTacToeDisplay;
let level;

function checkDoubleHorizontal(letter) {
    let doubleLetterIndex = [[0], [0], [0]];
    let nullIndex = [[], [], []];

    ticTacToeArray.forEach((row, rowIndex) => {
        row.forEach((col) => {
            if (col.length !== 0 && col[0] === letter) {
                doubleLetterIndex[rowIndex][0]++;
            }
        });
    });

    doubleLetterIndex.forEach((row, rowIndex) => {
        if (row[0] >= 2) {
            ticTacToeArray[rowIndex].forEach((col, colIndex) => {
                if (col.length === 0) {
                    nullIndex[rowIndex].push([rowIndex, colIndex]);
                }
            });
        }
    });

    return nullIndex;
}

function checkDoubleVertical(letter) {
    let ticTacToeArrayRevese = [
        [[], [], []],
        [[], [], []],
        [[], [], []],
    ];

    ticTacToeArray.forEach((row, rowIndex) => {
        row.forEach((col, colIndex) => {
            ticTacToeArrayRevese[colIndex][rowIndex] = col;
        });
    });

    let doubleLetterIndex = [[0], [0], [0]];
    let nullIndex = [[], [], []];

    ticTacToeArray.forEach((row, rowIndex) => {
        row.forEach((col, colIndex) => {
            if (col.length !== 0 && col[0] === letter) {
                doubleLetterIndex[colIndex][0]++;
            }
        });
    });

    doubleLetterIndex.forEach((col, colIndex) => {
        if (col[0] >= 2) {
            ticTacToeArrayRevese[colIndex].forEach((row, rowIndex) => {
                if (row.length === 0) {
                    nullIndex[colIndex].push([rowIndex, colIndex]);
                }
            });
        }
    });

    return nullIndex;
}

function checkDoubleDiagonal(letter) {
    let doubleLetterIndex = [[0], [0]];
    let nullIndex = [[], []];

    const slashDiagonal = [
        [0, 2],
        [1, 1],
        [2, 0],
    ];

    const backSlashDiagonal = [
        [0, 0],
        [1, 1],
        [2, 2],
    ];

    const allDiagonal = [slashDiagonal, backSlashDiagonal];

    allDiagonal.forEach((diagonal, indexTop) => {
        diagonal.forEach((diag) => {
            if (ticTacToeArray[diag[0]][diag[1]][0] === letter) {
                doubleLetterIndex[indexTop][0]++;
            }
        });
    });

    doubleLetterIndex.forEach((row, rowIndex) => {
        if (row[0] >= 2) {
            allDiagonal[rowIndex].forEach((data) => {
                if (ticTacToeArray[data[0]][data[1]].length === 0) {
                    nullIndex[rowIndex].push([data[0], data[1]]);
                }
            });
        }
    });

    return nullIndex;
}

function checkAllDouble(letter) {
    let targetCoordinat = [];
    const doubleHorizontalResult = checkDoubleHorizontal(letter);
    const doubleVerticalResult = checkDoubleVertical(letter);
    const doubleDiagonalResult = checkDoubleDiagonal(letter);

    doubleHorizontalResult.forEach((horizontal) => {
        if (horizontal.length !== 0) {
            targetCoordinat.push(horizontal);
        }
    });

    doubleVerticalResult.forEach((vertial) => {
        if (vertial.length !== 0) {
            targetCoordinat.push(vertial);
        }
    });

    doubleDiagonalResult.forEach((diagonal) => {
        if (diagonal.length !== 0) {
            targetCoordinat.push(diagonal);
        }
    });

    if (targetCoordinat.length === 0) {
        return false;
    }

    return targetCoordinat;
}

function scanForSpace() {
    let spaceAvailable = [];

    ticTacToeArray.forEach((ticTacToe, indexTop) => {
        ticTacToe.forEach((ticTac, indexDown) => {
            if (ticTac.length === 0) {
                spaceAvailable.push([indexTop, indexDown]);
            }
        });
    });

    return spaceAvailable.length !== 0 ? spaceAvailable : 0;
}

function addImage({ box, type }) {
    box.innerHTML = `<img src='./src/assets/images/${type}.png' alt='' />`;
}

const sequenceChecker = {
    horizontalChecker: (letter) => {
        let rows = [[0], [0], [0]];
        let data = { rows, status: false };

        ticTacToeArray.forEach((row, indexTop) => {
            row.forEach((col) => {
                if (col[0] === letter) {
                    indexTop === 0 ? rows[indexTop][0]++ : rows;
                    indexTop === 1 ? rows[indexTop][0]++ : rows;
                    indexTop === 2 ? rows[indexTop][0]++ : rows;
                }
            });
        });

        rows.forEach((row) => {
            row[0] === 3 ? (data.status = true) : data.status;
        });

        return data;
    },
    verticalChecker: (letter) => {
        let column = [[0], [0], [0]];
        let data = { column, status: false };

        ticTacToeArray.forEach((row) => {
            row.forEach((col, indexDown) => {
                col[0] === letter ? column[indexDown][0]++ : column;
            });
        });

        column.forEach((col) => {
            col[0] === 3 ? (data.status = true) : data.status;
        });

        return data;
    },
    diagonalChecker: (letter) => {
        let diagonal = [[0], [0], [0]];
        let data = { diagonal, status: false };

        if (!(ticTacToeArray[1][1][0] === letter)) {
            return data;
        }

        const backSlashCondition =
            ticTacToeArray[0][0][0] === letter &&
            ticTacToeArray[2][2][0] === letter;

        const slashCondition =
            ticTacToeArray[0][2][0] === letter &&
            ticTacToeArray[2][0][0] === letter;

        if (backSlashCondition) {
            diagonal = [
                [0, 0],
                [1, 1],
                [2, 2],
            ];
            data.status = true;
        }

        if (slashCondition) {
            diagonal = [
                [0, 2],
                [1, 1],
                [2, 0],
            ];
            data.status = true;
        }

        data.diagonal = diagonal;
        return data;
    },
};

function checkAllSequence(letter) {
    const horizontalResult = sequenceChecker.horizontalChecker(letter);
    const verticalResult = sequenceChecker.verticalChecker(letter);
    const diagonalResult = sequenceChecker.diagonalChecker(letter);

    return horizontalResult.status ||
        verticalResult.status ||
        diagonalResult.status
        ? true
        : false;
}

function randomRun(listOfElement) {
    const spaceAvailable = scanForSpace();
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
    const spaceAvailable = scanForSpace();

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

    const attackTargetCoordinat = checkAllDouble("o");
    const defenseTargetCoordinat = checkAllDouble("x");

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

    const result = checkAllSequence("o");
    if (result) {
        setTimeout(() => {
            alert("Kamu kalah.. Silahkan Coba lagi");
            return resetGame();
        }, 150);
    }
}

function playerRun({ index, box }, listOfElement) {
    const spaceAvailable = scanForSpace();

    const isAvailable = spaceAvailable
        .map(JSON.stringify)
        .includes(JSON.stringify(index));

    if (!isAvailable) {
        return;
    }

    ticTacToeArray[index[0]][index[1]].push("x");
    addImage({ box, type: "x" });

    const result = checkAllSequence("x");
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

    const allImage = ticTacToeDisplay.querySelectorAll("img");
    allImage.forEach((image) => {
        image.remove();
    });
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
