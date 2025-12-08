export function addImage({ box, type }) {
    box.innerHTML = `<img src='./src/assets/images/${type}.png' alt='' />`;
}

export function resetBoardDisplay(ticTacToeDisplay) {
    const allImage = ticTacToeDisplay.querySelectorAll("img");
    allImage.forEach((image) => {
        image.remove();
    });
}
