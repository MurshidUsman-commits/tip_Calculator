console.log("is this work");

const input_bill = document.getElementById("input-bill");
const tip_percentage_set = document.querySelectorAll(".tips button");
const custom_percentage = document.querySelector(".custom");
const people_input = document.getElementById("people-input");
const tip_amt = document.getElementById("tip-amount");
const total_amt = document.getElementById("total-amount");
const reset = document.getElementById("reset");
const people_error = document.getElementById("people-error");
const people_validation = document.getElementById("people_validation");

let tip_percentage = 0;

people_error.style.visibility = "hidden";

function calculation() {
  bill = parseFloat(input_bill.value) || "";
  people = parseFloat(people_input.value) || "";
  console.log(people);
  if (people === "" || bill === "") {
    people_error.style.visibility = "hidden";
    people_input.style.border = "1px #7da3a6 solid";
    tip_amt.textContent = "$0.00";
    total_amt.textContent = "$0.00";
  }

  if (people_input.value <= 0 && people_input.value !== "") {
    people_error.style.visibility = "visible";
    people_input.style.border = "1px red solid";
  }

  if (people > 0 && bill > 0) {
    let tip_per_person = (bill * (tip_percentage / 100)) / people;
    let amt_per_person = bill / people + tip_per_person;
    // people_error.style.visibility = "hidden";

    tip_amt.textContent = `$${tip_per_person.toFixed(2)}`;
    total_amt.textContent = `$${amt_per_person.toFixed(2)}`;
    return;
  }
}
tip_percentage_set.forEach((btn) => {
  btn.addEventListener("click", () => {
    tip_percentage_set.forEach((item) => {
      item.classList.remove("active");
    });

    btn.classList.add("active");

    tip_percentage = parseFloat(btn.dataset.tip);
    custom_percentage.value = "";
    calculation();
  });
});

custom_percentage.addEventListener("input", () => {
  tip_percentage = parseFloat(custom_percentage.value) || 0;
  tip_percentage_set.forEach((item) => {
    item.classList.remove("active");
  });
  calculation();
});

input_bill.addEventListener("input", calculation);
people_input.addEventListener("input", () => {
  console.log(people_input.value);
  calculation();
});

reset.addEventListener("click", () => {
  input_bill.value = "";
  people_input.value = "";
  custom_percentage.value = "";
  tip_percentage = 0;
  tip_amt.textContent = "$0.00";
  total_amt.textContent = "$0.00";
  people_error.style.visibility = "hidden";
  people_input.style.border = "none";
  tip_percentage_set.forEach((item) => {
    item.classList.remove("active");
  });
});
