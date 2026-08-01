const optionInput = document.getElementById("optionInput");
const addOptionBtn = document.getElementById("addOptionBtn");
const options = document.getElementById("options");
const pickBtn = document.getElementById("pickBtn");
const selectedOption = document.getElementById("selectedOption");
const copyBtn = document.getElementById("copyBtn");
const emptyMessage = document.getElementById("emptyMessage");

const decisionOptions = [];

addOptionBtn.addEventListener("click", () => {

    const option = optionInput.value.trim();

    if (option === "") {
        return;
    }

    decisionOptions.push(option);
    emptyMessage.style.display = "none";

    const optionCard = document.createElement("div");
    optionCard.classList.add("option-card");
    optionCard.textContent = option;
    options.appendChild(optionCard);
    options.scrollTop = options.scrollHeight;
    optionInput.value = "";
    optionInput.focus();
});

pickBtn.addEventListener("click", () => {

    if (decisionOptions.length === 0) {
        selectedOption.textContent = "Please add at least one option!"
        return;
    }

    const randomIndex = Math.floor(Math.random() * decisionOptions.length);

    const randomOption = decisionOptions[randomIndex];

    selectedOption.textContent = randomOption;
});

copyBtn.addEventListener("click", () => {
    if (selectedOption.textContent === "Your decision will appear here") {
        return;
    }
    navigator.clipboard.writeText(selectedOption.textContent);

    copyBtn.textContent = "✅ Copied!"

    setTimeout(() => {
        copyBtn.textContent = "📋 Copy";
    }, 1500);
});
