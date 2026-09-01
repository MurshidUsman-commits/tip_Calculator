console.log("is this work");

const billCountInput = document.getElementById("bill-input");
const tipOptions = document.getElementById("tip-options");
const customTipInput = document.querySelector(".custom-tip-input");
const peopleCountInput = document.getElementById("people-count-input");
const tipPerPerson = document.getElementById("tip-per-person");
const totalPerPerson = document.getElementById("total-per-person");
const resetButton = document.getElementById("reset-button");
const peopleErrorMessage = document.getElementById("people-error-message");
const peopleValidation = document.getElementById("people-validation");
const billErrorMessage = document.getElementById("bill-error-message");
const DEFAULT_CUSTOM_PERCENTAGE = 0;
// const tipOptions = document.getElementById("tip-options")

let tipPercentage = 0;

peopleErrorMessage.style.visibility = "hidden";
billErrorMessage.style.visibility = "hidden";

let tipValues = [5, 10, 15, 25, 50];

for (let i = 0; i < tipValues.length; i++) {
  const tipButton = document.createElement("button");
  tipButton.textContent = `${tipValues[i]}%`;
  tipButton.setAttribute("data-tip", tipValues[i]);
  tipOptions.appendChild(tipButton);
}

tipOptions.appendChild(customTipInput);

const tipPercentageButtons = document.querySelectorAll(".tip-options button");

function validateTheInputs(bill, people) {
  // Reset error states
  billCountInput.classList.remove("error");
  peopleCountInput.classList.remove("error");

  peopleErrorMessage.style.visibility = "hidden";
  billErrorMessage.style.visibility = "hidden";

  if (people !== "" && people <= 0) {
    peopleErrorMessage.style.visibility = "visible";
    peopleCountInput.classList.add("error");
  }

  if (bill !== "" && bill <= 0) {
    billErrorMessage.style.visibility = "visible";
    billCountInput.classList.add("error");
  }

  if (people === "" || bill === "") {
    tipPerPerson.textContent = "$0.00";
    totalPerPerson.textContent = "$0.00";
  }
}

function calculation() {
  bill = parseFloat(billCountInput.value) || "";
  people = parseInt(peopleCountInput.value) || "";
  console.log(people);
  validateTheInputs(bill, people);

  if (people > 0 && bill > 0) {
    let tipAmountPerPerson = (bill * (tipPercentage / 100)) / people;
    let totalAmountPerPerson = bill / people + tipAmountPerPerson;
    tipPerPerson.textContent = `$${tipAmountPerPerson.toFixed(2)}`;
    totalPerPerson.textContent = `$${totalAmountPerPerson.toFixed(2)}`;
    return;
  }
}

tipOptions.addEventListener("click", (event) => {
  if (event.target !== tipOptions) {
    return;
  }
  tipPercentageButtons.forEach((button) => {
    button.classList.remove("active");
  });
  tipPercentage = 0;
  calculation();
});

tipPercentageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    tipPercentageButtons.forEach((item) => {
      item.classList.remove("active");
    });

    button.classList.add("active");
    tipPercentage = parseFloat(button.dataset.tip);
    customTipInput.value = "";
    calculation();
  });
});

customTipInput.addEventListener("input", () => {
  tipPercentage = parseFloat(customTipInput.value) || 0;
  if (customTipInput.value < 0) {
    tipPercentage = DEFAULT_CUSTOM_PERCENTAGE;
    calculation();
  }

  if (customTipInput.value > 100) {
    tipPercentage = DEFAULT_CUSTOM_PERCENTAGE;
    calculation();
  }

  tipPercentageButtons.forEach((button) => {
    button.classList.remove("active");
  });

  calculation();
});

// billCountInput.addEventListener("input", () => {
//   billCountInput.style.border = "red 1px solid";
// });

billCountInput.addEventListener("input", () => {
  calculation();
});

peopleCountInput.addEventListener("input", () => {
  console.log(peopleCountInput.value);
  calculation();
});

resetButton.addEventListener("click", () => {
  billCountInput.value = "";
  peopleCountInput.value = "";
  customTipInput.value = "";
  tipPercentage = 0;
  tipPerPerson.textContent = "$0.00";
  totalPerPerson.textContent = "$0.00";
  peopleErrorMessage.style.visibility = "hidden";
  peopleCountInput.style.border = "none";
  billErrorMessage.style.visibility = "hidden";
  billCountInput.style.border = "none";
  tipPercentageButtons.forEach((button) => {
    button.classList.remove("active");
  });
});
