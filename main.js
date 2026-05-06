
const form = document.querySelector('.hero__first');
const amountInput = document.querySelector('.hero__input');
const select = document.querySelector('.hero__main-select');
const resultInput = document.querySelector('.hero__input-result');

const API = "https://api.exchangerate-api.com/v4/latest/";

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const amount = amountInput.value;
  const currency = select.value;

  fetch(API + currency)
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      const rate = data.rates.UZS;
      const result = amount * rate;
      resultInput.value = result + " UZS";
    })
    .catch(function () {
      alert("Xatolik yuz berdi");
    });
});

form.addEventListener("reset", function () {
  resultInput.value = "";
});
