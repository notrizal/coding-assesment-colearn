export function scanForSpace(ticTacToeArray) {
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
