const container = document.querySelector("#container");
const resizeBtn = document.querySelector("#resize-btn");

function createGrid(size) {
    container.innerHTML = "";

    for (let i = 0; i < size * size; i++) {
        const square = document.createElement("div");

        square.classList.add("square");

        square.style.width = `calc(100% / ${size})`;
        square.style.height = `calc(100% / ${size})`;

        square.addEventListener("mouseenter", () => {
            square.style.backgroundColor = "black";
        });

        container.appendChild(square);
    }
}

createGrid(16);

resizeBtn.addEventListener("click", () => {
    const size = Number(prompt("Enter grid size:"));

    if (size < 1 || size > 100 || Number.isNaN(size)) {
        alert("Please enter a number between 1 and 100.");
        return;
    }

    createGrid(size);
});