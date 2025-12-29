/*************************
 * GLOBAL STATE
 *************************/
let selectedService = "";

/*************************
 * LIVE VALIDATION – SCREEN 1
 *************************/
const requiredFields = ["custName", "custPhone", "custAddress"];

requiredFields.forEach(id => {
  document.getElementById(id).addEventListener("input", validateScreen1);
});

function validateScreen1() {
  const name = custName.value.trim();
  const phone = custPhone.value.trim();
  const address = custAddress.value.trim();

  const validPhone = /^\d{10}$/.test(phone);
  const btn = document.getElementById("btnNext1");
  const hint = document.getElementById("formHint");

  if (name && validPhone && address) {
    btn.disabled = false;
    btn.classList.remove("disabled");
    hint.innerText = "Looks good! You can continue";
    hint.classList.add("valid");
  } else {
    btn.disabled = true;
    btn.classList.add("disabled");
    hint.innerText = "Please fill all required fields to continue";
    hint.classList.remove("valid");
  }
}

/*************************
 * EXIT APP
 *************************/
function confirmExit() {
  const ok = confirm("Cancel this request?\nAll entered details will be cleared.");
  if (!ok) return;

  localStorage.removeItem("custData");
  location.reload();
}

/*************************
 * SCREEN NAVIGATION
 *************************/
function showScreen(step) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  document.getElementById("screen-" + step).classList.add("active");

  updateStep(step);

  const exitBtn = document.querySelector(".exit-btn");
  exitBtn.style.display = step === 4 ? "none" : "block";
}

function backTo(step) {
  showScreen(step);
}

function updateStep(step) {
  document.getElementById("stepIndicator").innerText = `Step ${step} of 4`;
  document.getElementById("progressBar").style.width = (step * 25) + "%";
}

/*************************
 * SCREEN 1 → SCREEN 2
 *************************/
function goToServiceScreen() {
  document.querySelectorAll(".error").forEach(e => (e.innerText = ""));

  const name = custName.value.trim();
  const phone = custPhone.value.trim();
  const email = custEmail.value.trim();
  const dob = custDob.value;
  const address = custAddress.value.trim();

  let valid = true;

  if (!name) {
    errName.innerText = "Name is required";
    valid = false;
  }

  if (!/^\d{10}$/.test(phone)) {
    errPhone.innerText = "Enter valid 10-digit mobile number";
    valid = false;
  }

  if (email && !email.includes("@")) {
    errEmail.innerText = "Invalid email address";
    valid = false;
  }

  if (dob) {
    const d = new Date(dob);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (d > today) {
      errDob.innerText = "DOB cannot be a future date";
      valid = false;
    }
  }

  if (!address) {
    errAddress.innerText = "Address is required";
    valid = false;
  }

  if (!valid) return;

  saveCustomerDetails();
  showScreen(2);
}

/*************************
 * LOCAL STORAGE
 *************************/
function saveCustomerDetails() {
  localStorage.setItem(
    "custData",
    JSON.stringify({
      name: custName.value,
      phone: custPhone.value,
      email: custEmail.value,
      dob: custDob.value,
      address: custAddress.value
    })
  );
}

function loadCustomerDetails() {
  const data = JSON.parse(localStorage.getItem("custData"));
  if (!data) return;

  custName.value = data.name || "";
  custPhone.value = data.phone || "";
  custEmail.value = data.email || "";
  custDob.value = data.dob || "";
  custAddress.value = data.address || "";

  validateScreen1();
}

window.onload = loadCustomerDetails;

/*************************
 * SCREEN 2 → SCREEN 3
 *************************/
function selectMainService(service) {
  selectedService = service;

  document.querySelectorAll(".sub-box").forEach(b => (b.style.display = "none"));

  const activeBox = document.getElementById(service + "Box");
  if (activeBox) activeBox.style.display = "block";

  const titles = {
    property: "Property Management Services",
    pooja: "Puja Services",
    gifting: "Return Gifting Services",
    event: "Event Planning Services",
    calendar: "Annual Calendar Planning",
    whatsapp: "WhatsApp Assistant Services"
  };

  subServiceTitle.innerText = titles[service];
  showScreen(3);
}

/*************************
 * SCREEN 3 → SCREEN 4 (REVIEW)
 *************************/
function goToReview() {
  const checked = document.querySelectorAll(
    `#${selectedService}Box input[type="checkbox"]:checked`
  );

  let servicesText = "";
  checked.forEach(item => {
    servicesText += "✅ " + item.value + "\n";
  });

  if (!servicesText) {
    servicesText = "✅ General consultation\n";
  }

  const serviceNames = {
    property: "Property Management",
    pooja: "Puja Services",
    gifting: "Return Gifting",
    event: "Event Planning",
    calendar: "Annual Calendar Planning",
    whatsapp: "WhatsApp Assistant"
  };

  const message =
`📌 *SERVICE REQUEST – Krishna's Service Provider*

👤 *Name:* ${custName.value}
📞 *Mobile:* ${custPhone.value}
📧 *Email:* ${custEmail.value || "Not provided"}
🎂 *DOB:* ${custDob.value || "Not provided"}
🏠 *Address:* ${custAddress.value}

━━━━━━━━━━━━━━━━━━━━
🛠 *SELECTED SERVICE*
➡️ ${serviceNames[selectedService]}
━━━━━━━━━━━━━━━━━━━━

🧩 *REQUIRED SERVICES*
${servicesText}

🙏 Please contact me regarding the above requirement.

━━━━━━━━━━━━━━━━━━━━
📍 *Krishna's Service Provider*
📞 +91 8309007537
🌐 We Handle What Matters`;

  document.getElementById("finalMessage").innerText = message;
  showScreen(4);
}

/*************************
 * SEND TO WHATSAPP
 *************************/
function sendToWhatsApp() {
  const ok = confirm("Do you want to send this request via WhatsApp?");
  if (!ok) return;

  const message = document.getElementById("finalMessage").innerText;
  const whatsappNumber = "918309007537"; // 🔴 replace with your number

  const url =
    "https://wa.me/" +
    whatsappNumber +
    "?text=" +
    encodeURIComponent(message);

  window.open(url, "_blank");
}
