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
  if (people === "" || bill === "") {
    peopleErrorMessage.style.visibility = "hidden";
    // peopleCountInput.style.border = "1px #7da3a6 solid"; 
    
    // billErrorMessage.style.visibility = "hidden";
    tipPerPerson.textContent = "$0.00";
    totalPerPerson.textContent = "$0.00";
  }

  if (people === "" || bill === "") {
    billErrorMessage.style.visibility = "hidden";
    // billInput.style.border = "1px #7da3a6 solid";
    
    // billErrorMessage.style.visibility = "hidden";
    tipPerPerson.textContent = "$0.00";
    totalPerPerson.textContent = "$0.00";
  }

   if ((peopleCountInput.value <= 0 && peopleCountInput.value !== "")  ) {
    peopleErrorMessage.style.visibility = "visible";
    // billErrorMessage.style.visibility = "visible";
    peopleCountInput.style.border = "1px red solid";
  }


  if ((billCountInput.value <= 0 && billCountInput.value !== "")  ) {
    billErrorMessage.style.visibility = "visible";
    // billErrorMessage.style.visibility = "visible";
    billCountInput.style.border = "1px red solid";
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

  tipPercentageButtons.forEach((button) => {
    button.classList.remove("active");
  });

  calculation();
});

billCountInput.addEventListener("input", calculation);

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

  tipPercentageButtons.forEach((button) => {
    button.classList.remove("active");
  });
});
