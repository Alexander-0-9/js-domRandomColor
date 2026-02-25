const setColorBtn = document.getElementById("setColorBtn");
const randomColorBtn = document.getElementById("randomColorBtn");
const resetBtn = document.getElementById("resetBtn");

const colorInput = document.getElementById("colorInput");
const div1 = document.getElementById("div1");
const div2 = document.getElementById("div2");

// Set Color
setColorBtn.addEventListener("click", function () {
    const color = colorInput.value;
    div1.style.backgroundColor = color;

    div1.innerHTML = "";

    const colorText = document.createElement("p");
    colorText.textContent = color;

    div1.appendChild(colorText);
});

// Random Color
randomColorBtn.addEventListener("click", function () {
    const randomColor = getRandomColor();
    div2.style.backgroundColor = randomColor;

    div2.innerHTML = "";

    const colorText = document.createElement("p");
    colorText.textContent = randomColor;

    div2.appendChild(colorText);
});

// Reset
resetBtn.addEventListener("click", function () {
    div1.style.backgroundColor = "white";
    div2.style.backgroundColor = "white";

    div1.innerHTML = "";
    div2.innerHTML = "";

    colorInput.value = "";
});

// Funksjon som lager tilfeldig farge (hex)
function getRandomColor() {
    const letters = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}