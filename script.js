const steps = document.querySelectorAll(".step");
const stepIndicators = document.querySelectorAll(".steps span");

let data = {
  pickup: "",
  drop: "",
  notes: "",
  weight: 0,
  price: 0
};

function showStep(index) {
  steps.forEach((s, i) => {
    s.classList.toggle("active", i === index);
    stepIndicators[i].classList.toggle("active", i === index);
  });
}

/* STEP 1 VALIDATION */
const pickup = document.getElementById("pickup");
const drop = document.getElementById("drop");
const toStep2 = document.getElementById("toStep2");

[pickup, drop].forEach(input => {
  input.addEventListener("input", () => {
    toStep2.disabled = !(pickup.value && drop.value);
  });
});

toStep2.onclick = () => {
  data.pickup = pickup.value;
  data.drop = drop.value;
  showStep(1);
};

/* STEP 2 VALIDATION */
const weight = document.getElementById("weight");
const toStep3 = document.getElementById("toStep3");

weight.addEventListener("input", () => {
  toStep3.disabled = weight.value <= 0 || weight.value > 20;
});

toStep3.onclick = () => {
  data.weight = weight.value;
  data.price = 50 + data.weight * 10; // mocked pricing
  updateSummary();
  showStep(2);
};

/* STEP 3 */
function updateSummary() {
  document.querySelector(".summary").innerHTML = `
    <p><b>Pickup:</b> ${data.pickup}</p>
    <p><b>Drop:</b> ${data.drop}</p>
    <p><b>Weight:</b> ${data.weight} kg</p>
    <p><b>Total Price:</b> ₹${data.price}</p>
  `;
}

document.getElementById("toStep4").onclick = () => showStep(3);

/* BACK BUTTONS */
document.querySelectorAll(".back").forEach(btn => {
  btn.onclick = () => showStep(
    Array.from(steps).findIndex(s => s.classList.contains("active")) - 1
  );
});

/* STEP 4 */
document.getElementById("placeOrder").onclick = () => {
  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;

  if (!name || phone.length !== 10) {
    alert("Enter valid details");
    return;
  }

  document.querySelector(".loading").style.display = "block";

  setTimeout(() => {
    document.querySelector(".loading").style.display = "none";
    document.getElementById("bookingId").innerText =
      "LS-" + Math.floor(100000 + Math.random() * 900000);
    showStep(4);
  }, 2000);
};
