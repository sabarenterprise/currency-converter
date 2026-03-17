const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
const button = document.getElementById("calc-btn");
const exchangeRateText = document.querySelector(".exchange-rate");
const amountInput = document.querySelector("input");

// Load mata uang
async function loadCurrencies() {
    try {
        let res = await fetch("https://latest.currency-api.pages.dev/v1/currencies.json");
        let data = await res.json();

        for (let code in data) {
            let option1 = document.createElement("option");
            let option2 = document.createElement("option");

            option1.value = option2.value = code.toUpperCase();
            option1.text = option2.text = code.toUpperCase();

            fromCurrency.appendChild(option1);
            toCurrency.appendChild(option2);
        }

        fromCurrency.value = "USD";
        toCurrency.value = "IDR";

    } catch (err) {
        console.error(err);
        alert("Gagal load mata uang!");
    }
}

// Convert
async function convertCurrency(from, to, amount) {
    try {
        let url = `https://latest.currency-api.pages.dev/v1/currencies/${from.toLowerCase()}.json`;
        let res = await fetch(url);
        let data = await res.json();

        let rate = data[from.toLowerCase()][to.toLowerCase()];

        if (!rate) {
            exchangeRateText.innerText = "Mata uang tidak ditemukan!";
            return;
        }

        let result = (amount * rate).toFixed(2);

        exchangeRateText.innerText = `${amount} ${from} = ${result} ${to}`;

    } catch (err) {
        exchangeRateText.innerText = "Gagal mengambil data!";
        console.error(err);
    }
}

// Event
button.addEventListener("click", (e) => {
    e.preventDefault();

    let amount = parseFloat(amountInput.value);

    // Validasi
    if (isNaN(amount)) {
        alert("Masukkan angka!");
        return;
    }

    if (amount < 1) {
        alert("Jumlah minimal adalah 1!");
        return;
    }

    convertCurrency(
        fromCurrency.value,
        toCurrency.value,
        amount
    );
});	

amountInput.addEventListener("input", () => {
    if (amountInput.value < 1) {
        amountInput.value = "";
    }
});

const resetBtn = document.getElementById("reset-btn");

resetBtn.addEventListener("click", () => {
    // Kosongkan input
    amountInput.value = "";

    // Kembalikan dropdown ke awal
    fromCurrency.value = "USD";
    toCurrency.value = "IDR";

    // Reset teks hasil
    exchangeRateText.innerText = "Kurs";
});

loadCurrencies();