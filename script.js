// DEFAULT QUOTES
const quotes = [
    "You deserve to feel loved, even by yourself.",
    "Breathe. You’re doing your best, and that’s enough.",
    "Choose kindness — it looks good on you.",
    "Be the reason someone believes in soft hearts.",
    "Little progress is still progress, keep going ♡."
];

// RANDOM QUOTE BUTTON
const randomBtn = document.getElementById("randomBtn");
const defaultQuotes = document.getElementById("defaultQuotes");

randomBtn.addEventListener("click", () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    defaultQuotes.children[0].innerHTML = `“${quotes[randomIndex]}”`;
});

// QUOTE EDITOR
const createBtn = document.getElementById("createBtn");
const quoteInput = document.getElementById("quoteInput");
const bgSelect = document.getElementById("bgSelect");
const fontSelect = document.getElementById("fontSelect");
const cardContainer = document.getElementById("cardContainer");

createBtn.addEventListener("click", () => {
    const text = quoteInput.value.trim();
    if (text === "") return alert("Tulis dulu quote-nya ya ♡");

    const card = document.createElement("div");
    card.classList.add("user-card", bgSelect.value);
    card.style.fontFamily = fontSelect.value;
    card.innerHTML = `“${text}”`;

    cardContainer.prepend(card);
    quoteInput.value = "";
});