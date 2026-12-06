"use strict";

const punches = [
  { employee: "Riley Chen", clockIn: "08:58", exception: "" },
  { employee: "Dara Cole", clockIn: "09:18", exception: "Late" },
  { employee: "Morgan Hale", clockIn: "None", exception: "Missing punch" },
  { employee: "Sam Kim", clockIn: "08:54", exception: "" },
];
const attendance = document.querySelector("#attendance");
const filter = document.querySelector("#attendance-filter");
const summary = document.querySelector("#attendance-summary");

function renderAttendance() {
  attendance.replaceChildren();
  const pending = punches.filter(punch => punch.exception && !punch.reviewed);
  const visible = filter.value === "exceptions" ? pending : punches;
  for (const punch of visible) {
    const row = attendance.insertRow();
    row.insertCell().textContent = punch.employee;
    row.insertCell().textContent = punch.clockIn;
    const status = row.insertCell();
    status.textContent = punch.reviewed ? "Reviewed" : punch.exception || "On time";
    if (punch.exception && !punch.reviewed) {
      const review = document.createElement("button");
      review.textContent = "Review";
      review.setAttribute("aria-label", "Review " + punch.employee);
      review.addEventListener("click", () => {
        punch.reviewed = true;
        renderAttendance();
        filter.focus();
      });
      status.append(" ", review);
    }
  }
  summary.textContent = pending.length + (pending.length === 1 ? " exception to review" : " exceptions to review");
}
filter.addEventListener("change", renderAttendance);
renderAttendance();

const products = [
  { name: "Notebook", cents: 450 },
  { name: "Pen set", cents: 325 },
  { name: "Desk planner", cents: 1100 },
];
const basket = new Map();
const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const money = cents => currency.format(cents / 100);
const productButtons = document.querySelector("#products");
const basketList = document.querySelector("#basket");
const checkout = document.querySelector("#checkout");
const receipt = document.querySelector("#receipt");
const totalLabel = document.querySelector("#total");
let saleNumber = 0;

function totalCents() {
  return Array.from(basket, ([product, quantity]) => product.cents * quantity)
    .reduce((total, amount) => total + amount, 0);
}

function renderBasket() {
  basketList.replaceChildren();
  for (const [product, quantity] of basket) {
    const item = document.createElement("li");
    const remove = document.createElement("button");
    item.textContent = product.name + " × " + quantity + " ";
    remove.textContent = "Remove one";
    remove.setAttribute("aria-label", "Remove one " + product.name);
    remove.addEventListener("click", () => {
      if (quantity === 1) basket.delete(product);
      else basket.set(product, quantity - 1);
      renderBasket();
      productButtons.querySelector("button").focus();
    });
    item.append(remove);
    basketList.append(item);
  }
  totalLabel.textContent = "Total " + money(totalCents());
  checkout.disabled = basket.size === 0;
}

for (const product of products) {
  const button = document.createElement("button");
  button.textContent = product.name + " " + money(product.cents);
  button.addEventListener("click", () => {
    basket.set(product, (basket.get(product) || 0) + 1);
    receipt.textContent = "";
    renderBasket();
  });
  productButtons.append(button);
}
checkout.addEventListener("click", () => {
  if (!basket.size) return;
  saleNumber += 1;
  receipt.textContent = "Sale " + saleNumber + " complete · " + money(totalCents());
  basket.clear();
  renderBasket();
  productButtons.querySelector("button").focus();
});
