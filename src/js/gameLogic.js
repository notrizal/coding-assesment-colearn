function checkDoubleHorizontal(letter, ticTacToeArray) {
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

function checkDoubleVertical(letter, ticTacToeArray) {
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

function checkDoubleDiagonal(letter, ticTacToeArray) {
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

export function checkAllDouble(letter, ticTacToeArray) {
    let targetCoordinat = [];
    const doubleHorizontalResult = checkDoubleHorizontal(
        letter,
        ticTacToeArray
    );
    const doubleVerticalResult = checkDoubleVertical(letter, ticTacToeArray);
    const doubleDiagonalResult = checkDoubleDiagonal(letter, ticTacToeArray);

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

export const sequenceChecker = {
    horizontalChecker: (letter, ticTacToeArray) => {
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
    verticalChecker: (letter, ticTacToeArray) => {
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
    diagonalChecker: (letter, ticTacToeArray) => {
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

export function checkAllSequence(letter, ticTacToeArray) {
    const horizontalResult = sequenceChecker.horizontalChecker(
        letter,
        ticTacToeArray
    );
    const verticalResult = sequenceChecker.verticalChecker(
        letter,
        ticTacToeArray
    );
    const diagonalResult = sequenceChecker.diagonalChecker(
        letter,
        ticTacToeArray
    );

    return horizontalResult.status ||
        verticalResult.status ||
        diagonalResult.status
        ? true
        : false;
}
