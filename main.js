const form = document.getElementById("customer-form");
const phoneInput = document.getElementById("phone_number");
const yesCheck = document.getElementById("check-yes");
const maybeCheck = document.getElementById("check-maybe");
const noCheck = document.getElementById("check-no");
const hearSelect = document.getElementById("hear_about");
const hiddenOther = document.getElementById("hidden-other");
const otherInput = document.getElementById("other_source");

const firstNameInput = document.getElementById("first_name");
const lastNameInput = document.getElementById("last_name");
const streetInput = document.getElementById("street_address");
const zipInput = document.getElementById("zip");

// TOO MUCH REGEX
// const NAME_INVALID_RE = /[^\p{L}\s-]/u;
// const ADDRESS_INVALID_RE = /[^\p{L}\d\s.,/#-]/u;
// const DIGITS_RE = /^\d+$/;

const NAME_INVALID_RE = /[^a-zA-Z\s-]/;
const ADDRESS_INVALID_RE = /[^a-zA-Z0-9\s.,/#-]/;
const DIGITS_RE = /^\d+$/;

/* Creating or removing a <div class="error"> inside the .section */
function toggleError(input, message, isInvalid) {
  const section = input.closest(".section");
  if (!section) return;

  let errorDiv = section.querySelector(".error");

  if (isInvalid) {
    section.classList.add("section-error");

    if (!errorDiv) {
      errorDiv = document.createElement("div");
      errorDiv.className = "error";
      section.appendChild(errorDiv);
    } 
    errorDiv.textContent = message;
  } else {
    section.classList.remove("section-error");
    if (errorDiv) {
      errorDiv.remove();
    }
  }
}

// VALIDATIONS

function validateText(input) {
  const val = input.value.trim();

  const isEmpty = val.length === 0;
  const isBadFormat = NAME_INVALID_RE.test(val);

  let msg = "";
  let isInvalid = false;

  if (isEmpty) {
    msg = "This field is required";
    isInvalid = true;
  } else if (isBadFormat) {
    msg = "Letters and hyphens only";
    isInvalid = true;
  }

  toggleError(input, msg, isInvalid);

  return !isInvalid;
}

function validateNumeric(input, min, max, label) {
  const val = input.value.trim();
  const isEmpty = val.length === 0;
  const isBadFormat = !DIGITS_RE.test(val);
  const isBadLength = val.length < min || val.length > max;

  let msg = "";
  let isInvalid = false;

  if (isEmpty) {
    msg = `This field is required`;
    isInvalid = true;
  } else if (isBadFormat) {
    msg = "Numbers only";
    isInvalid = true;
  } else if (isBadLength) {
    msg = `${label} must be ${min}-${max} digits`;
    isInvalid = true;
  }

  toggleError(input, msg, isInvalid);
  return !isInvalid;
}

function validateAddress(input) {
  const val = input.value.trim();
  const isEmpty = val.length === 0;
  const isBadFormat = ADDRESS_INVALID_RE.test(val);

  let msg = "";
  let isInvalid = false;

  if (isEmpty) {
    msg = "Address is required";
    isInvalid = true;
  } else if (isBadFormat) {
    msg = "Invalid symbols in address";
    isInvalid = true;
  }
  toggleError(input, msg, isInvalid);
  return !isInvalid;
}


const overlay = document.getElementById("thankyou-overlay");
overlay.addEventListener("click", function (e) {
  e.stopPropagation();
  overlay.style.display = "none";
});


// SUBMIT
form.addEventListener("submit", function (e) {
  e.preventDefault();

  let isValid = true;

  if (!validateText(firstNameInput)) {
    isValid = false;
  }
  if (!validateText(lastNameInput)) {
    isValid = false;
  }

  if (!validateNumeric(phoneInput, 10, 15, "Phone")) {
    isValid = false;
  }

  if (!validateAddress(streetInput)) {
    isValid = false;
  }

  if (!isValid) {
    console.log("Validation failed. Stopping submission.");
    return;
  }

  overlay.style.display = "flex";

  const data = Object.fromEntries(new FormData(form));
  console.log("Success! Data captured:", data);

  form.reset();
  hiddenOther.hidden = true;

  document.querySelectorAll(".error").forEach((el) => el.remove());
});
