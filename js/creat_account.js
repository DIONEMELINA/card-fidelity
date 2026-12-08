console.log("Signup JavaScript is connected!");
const registerForm = document.getElementById("register-form");
const formStatus = document.getElementById("form-status");
const submitBtn = document.getElementById("submit-btn");

const firstName = document.getElementById("first-name");
const surName = document.getElementById("surname");
const email = document.getElementById("email");
const phoneCode = document.getElementById("phone-code");
const phoneNumber = document.getElementById("phone");
const country = document.getElementById("country");
const currency = document.getElementById("currency");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirm-password");
const terms = document.getElementById("terms");

const countryCodes = {
  COD: "+243",
  COG: "+242",
  BDI: "+257",
  RWA: "+250",
  UGA: "+256",
};

const phoneLengths = {
  "+243": 9,
  "+242": 9,
  "+257": 8,
  "+250": 9,
  "+256": 9,
};

function displayStatus(input, message, isValid) {
  const statusElement = document.getElementById(input.id + "Status");

  statusElement.textContent = isValid ? "" : message;

  statusElement.className = isValid ? "status" : "status error";

  input.classList.toggle("valid", isValid);
  input.classList.toggle("invalid", !isValid);

  input.setAttribute("aria-invalid", String(!isValid));
}

function validateFirstName() {
  const value = firstName.value.trim();

  if (value == "") {
    displayStatus(firstName, "First name is required", false);
    return false;
  }
  if (value.length < 3) {
    displayStatus(firstName, "Name must contain at least 3 characters", false);
    return false;
  }
  displayStatus(firstName, "Valid name", true);
  return true;
}

function validateSurname() {
  const value = surName.value.trim();

  if (value == "") {
    displayStatus(surName, "Surname is required", false);
    return false;
  }
  if (value.length < 3) {
    displayStatus(surName, "Name must contain at least 3 characters", false);
    return false;
  }

  displayStatus(surName, "Valid name", true);
  return true;
}

function validateEmail() {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const value = email.value.trim();

  if (value == "") {
    displayStatus(email, "Email address is required", false);
    return false;
  }

  if (!emailPattern.test(value)) {
    displayStatus(email, "Please enter a valid email address", false);
    return false;
  }
  displayStatus(email, "valid email address", true);
  return true;
}

function validateNumber() {
  const code = phoneCode.value;
  const requiredLength = phoneLengths[code];
  const phone = phoneNumber.value.replace(/[\s\-().]/g, "");

  if (phone == "") {
    displayStatus(phoneNumber, "Phone number is required", false);
    return false;
  }
  if (!/^\d+$/.test(phone)) {
    displayStatus(
      phoneNumber,
      "Use digits only, without the country code",
      false,
    );
    return false;
  }

  if (phone.length > 9) {
    displayStatus(phoneNumber, "phone number exceeds required digits", false);
    return false;
  }

  if (phone.length < 9) {
    displayStatus(phoneNumber, "phone number is less than 9", false);
    return false;
  }

  const localNumber =
    phone.length == requiredLength + 1 && phone.startsWith("0")
      ? phone.slice(1)
      : phone;

  if (localNumber.length != requiredLength) {
    displayStatus(
      phoneNumber,
      "Number must have " + requiredLength + " digits after " + code,
      false,
    );
    return false;
  }
  displayStatus(phoneNumber, "valid number", true);
  return true;
}

function validatePassword() {
  const value = password.value;

  if (value.trim() == "") {
    displayStatus(password, "Password is required", false);
    return false;
  }
  if (value.length < 12) {
    displayStatus(
      password,
      "Password must contain at least 12 characters",
      false,
    );
    return false;
  }
  displayStatus(password, "valid password", true);
  return true;
}

function validateConfirmPassword() {
  const value = confirmPassword.value;

  if (value == "") {
    displayStatus(confirmPassword, "Please confirm your password", false);
    return false;
  }

  if (value != password.value) {
    displayStatus(confirmPassword, "Passwords do not match", false);
    return false;
  }

  displayStatus(confirmPassword, "Passwords match", true);
  return true;
}

function validateCurrency() {
  const value = currency.value;

  if (value == "") {
    displayStatus(currency, "Select currency", false);
    return false;
  }

  displayStatus(currency, "currency selected", true);
  return true;
}

function validateCountry() {
  const value = country.value;

  if (value == "") {
    displayStatus(country, "Select country", false);
    return false;
  }
  displayStatus(country, "country selected", true);
  return true;
}

function validateTerms() {
  if (!terms.checked) {
    displayStatus(terms, "You must accept the terms and privacy policy", false);
    return false;
  }
  displayStatus(terms, "terms accepted", true);
  return true;
}

function validateForm() {
  const isFirstNameValid = validateFirstName();
  const isSurnameValid = validateSurname();
  const isEmailValid = validateEmail();
  const isPasswordValid = validatePassword();
  const isConfirmPasswordValid = validateConfirmPassword();
  const isPhoneNumberValid = validateNumber();
  const isCountryValid = validateCountry();
  const isCurrencyValid = validateCurrency();
  const isTermsValid = validateTerms();

  return (
    isFirstNameValid &&
    isSurnameValid &&
    isEmailValid &&
    isPasswordValid &&
    isConfirmPasswordValid &&
    isPhoneNumberValid &&
    isCountryValid &&
    isCurrencyValid &&
    isTermsValid
  );
}

firstName.addEventListener("input", validateFirstName);

email.addEventListener("input", validateEmail);
surName.addEventListener("input", validateSurname);

password.addEventListener("input", () => {
  validatePassword();

  if (confirmPassword.value != "") {
    validateConfirmPassword();
  }
});

confirmPassword.addEventListener("input", validateConfirmPassword);

currency.addEventListener("change", validateCurrency);

country.addEventListener("change", () => {
  validateCountry();

  phoneCode.value = countryCodes[country.value];

  if (phoneNumber.value.trim() !== "") {
    validateNumber();
  }
});

phoneCode.addEventListener("change", () => {
  if (phoneNumber.value.trim() !== "") {
    validateNumber();
  }
});

terms.addEventListener("input", validateTerms);

registerForm.addEventListener("submit", async function (event) {
  event.preventDefault();

  formStatus.textContent = "";
  formStatus.className = "";

  const isFormValid = validateForm();

  if (!isFormValid) {
    formStatus.textContent = "Please correct the errors before submitting.";
    formStatus.className = "error";

    const firstInvalid = registerForm.querySelector(".invalid");

    if (firstInvalid) {
      firstInvalid.focus();
    }

    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = "Creating Account...";

  window.location.href = "verify_email.html";
});
