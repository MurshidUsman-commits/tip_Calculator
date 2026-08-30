console.log("is this work");

const billInputEl = document.getElementById("input-bill");
const tipsPercentageBtnEls = document.querySelectorAll(
  ".tips-percentage button",
);
const defaultPercentBtnEl = document.getElementById("default-tips-percentage");
const customPercentInpEl = document.getElementById("custom-percentage");
const peopleInputEl = document.getElementById("people-input");

const tipAmtDispEl = document.getElementById("tip-amount");
const totalAmtDispEl = document.getElementById("total-amount");
const resetBtnEl = document.getElementById("reset");

const people_error = document.getElementById("people-error");
const people_validation = document.getElementById("people_validation");

const DEFAULT_INPUTS_VALIDITY = true;
const DEFAULT_BILL_AMT = 100;
const DEFAULT_TIP_PERCENT = 15;
const DEFAULT_PEOPLE_COUNT = 1;
const DEFAULT_TIP_AMT = 15;
const DEFAULT_TOTAL_AMT = 15;

let isAllInputsValid = true;
let billAmt = 100;
let tipPercentage = 15;
let peopleCount = 1;
let tipAmt = 15;
let totalAmt = 15;

function calculate() {
  tipAmt = (tipPercentage / 100) * billAmt;
  totalAmt = tipAmt / peopleCount;
}

function display() {
  tipAmtDispEl.innerText = tipAmt;
  totalAmtDispEl.innerText = totalAmt;
}

function calculateAndDisplayResult() {
  if (!isAllInputsValid) return;
  calculate();
  display();
}

// attach event handlers

billInputEl.addEventListener("change", () => {
  const value = billInputEl.value;
  if (value >= 1) {
    billInputEl.style.border = "1px solid blue";
  } else {
    isAllInputsValid = false;
    billInputEl.style.border = "1px solid red";
  }
  billAmt = value;
  calculateAndDisplayResult();
});

peopleInputEl.addEventListener("change", () => {
  const value = peopleInputEl.value;
  if (value >= 1) {
    peopleInputEl.style.border = "1px solid blue";
  } else {
    isAllInputsValid = false;
    peopleInputEl.style.border = "1px solid red";
  }
  peopleCount = value;
  calculateAndDisplayResult();
});

customPercentInpEl.addEventListener("change", () => {
  const value = customPercentInpEl.value;
  if (value >= 1 && value <= 100) {
    customPercentInpEl.style.border = "1px solid blue";
  } else {
    isAllInputsValid = false;
    customPercentInpEl.style.border = "1px solid red";
  }
  peopleCount = value;
  calculateAndDisplayResult();
});

resetBtnEl.addEventListener("click", () => {
  isAllInputsValid = DEFAULT_INPUTS_VALIDITY;
  billAmt = DEFAULT_BILL_AMT;
  tipPercentage = DEFAULT_TIP_PERCENT;
  peopleCount = DEFAULT_PEOPLE_COUNT;
  tipAmt = DEFAULT_TIP_AMT;
  totalAmt = DEFAULT_TOTAL_AMT;

  billInputEl.value = DEFAULT_BILL_AMT;
  customPercentInpEl.value = 8;
  peopleInputEl.value = DEFAULT_PEOPLE_COUNT;

  tipAmtDispEl.innerText = DEFAULT_TIP_AMT;
  totalAmtDispEl.innerText = DEFAULT_TOTAL_AMT;
});
