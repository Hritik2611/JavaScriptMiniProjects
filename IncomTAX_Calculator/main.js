const form = document.querySelector("form");

form.addEventListener("submit", (e) => {
  e.preventDefault();
 
  const income = document.getElementById("income");
  const amount = parseInt(income.value);

  const totalTAX = document.getElementById("totalTAX");

  let Pay_tax = 0;

  if (amount <= 1200000) {
    Pay_tax = 0;
  } else if (amount <= 1600000) {
    Pay_tax = (amount - 1200000) * 0.15;
  } else if (amount <= 2000000) {
    Pay_tax = (amount - 1600000) * 0.25 + 60000;
  } else if (amount <= 2400000) {
    Pay_tax = (amount - 120000) * 0.25 + 60000 + 80000;
  } else {
    Pay_tax = (amount - 240000) * 0.3 + 60000 + 80000 + 100000;
  }

  totalTAX.textContent = `Total Tax: ${Pay_tax}`;

  form.reset();
});
