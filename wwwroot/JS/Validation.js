window.onload = pageInit;

function pageInit() {
  mobilePrefInit();
  yearInit();
  monthInit();
  dayInit();
}

function mobilePrefInit() {
  var prefs = ["050", "052", "053", "054", "055", "058", "059"];
  var list = document.getElementById("mPhonePref");
  list.innerHTML = "";

  for (var i = 0; i < prefs.length; i++) {
    list.innerHTML += "<option>" + prefs[i] + "</option>";
  }
}

function yearInit() {
  var list = document.getElementById("year");
  list.innerHTML = "<option value=''>שנה</option>";

  for (var i = 2026; i >= 1920; i--) {
    list.innerHTML += "<option>" + i + "</option>";
  }
}

function monthInit() {
  var list = document.getElementById("month");
  list.innerHTML = "<option value=''>חודש</option>";

  for (var i = 1; i <= 12; i++) {
    list.innerHTML += "<option>" + i + "</option>";
  }
}

function dayInit() {
  var list = document.getElementById("day");
  list.innerHTML = "<option value=''>יום</option>";

  for (var i = 1; i <= 31; i++) {
    list.innerHTML += "<option>" + i + "</option>";
  }
}

function validate() {
  var fname = fNameOk();
  var lname = lNameOk();
  var email = emailOk();
  var password = passwordOk();
  var confirmPassword = confirmPasswordOk();
  var phone = phoneOk();

  return fname && lname && email && password && confirmPassword && phone;
}

function ResetError(controlName, errorName) {
  document.getElementById(controlName).style.borderColor = "";
  document.getElementById(errorName).innerHTML = "";
}

function fNameOk() {
  var input = document.getElementById("fName");
  var error = document.getElementById("fName_error");

  ResetError("fName", "fName_error");

  if (input.value.length == 0) {
    error.innerHTML = "חסר שם פרטי!";
    input.style.borderColor = "Red";
    return false;
  }

  return true;
}

function lNameOk() {
  var input = document.getElementById("lName");
  var error = document.getElementById("lName_error");

  ResetError("lName", "lName_error");

  if (input.value.length == 0) {
    error.innerHTML = "חסר שם משפחה!";
    input.style.borderColor = "Red";
    return false;
  }

  return true;
}

function emailOk() {
  var input = document.getElementById("uEmail");
  var error = document.getElementById("email_error");

  ResetError("uEmail", "email_error");

  if (input.value.length == 0) {
    error.innerHTML = "חסר אימייל!";
    input.style.borderColor = "Red";
    return false;
  }

  return true;
}

function passwordOk() {
  var input = document.getElementById("uPass");
  var error = document.getElementById("password_error");

  ResetError("uPass", "password_error");

  if (input.value.length == 0) {
    error.innerHTML = "חסרה סיסמה";
    input.style.borderColor = "Red";
    return false;
  }

  if (input.value.length < 6) {
    error.innerHTML = "לפחות 6 תווים!";
    input.style.borderColor = "Red";
    return false;
  }

  for (var i = 0; i < input.value.length; i++) {
    var c = input.value[i];

    if (!(c >= "a" && c <= "z") && !(c >= "A" && c <= "Z") && !(c >= "0" && c <= "9")) {
      error.innerHTML = "אותיות באנגלית וספרות בלבד!";
      input.style.borderColor = "Red";
      return false;
    }
  }

  return true;
}

function confirmPasswordOk() {
  var input = document.getElementById("confirmPassword");
  var error = document.getElementById("confirmPassword_error");

  ResetError("confirmPassword", "confirmPassword_error");

  if (input.value.length == 0) {
    error.innerHTML = "חסר אימות סיסמה!";
    input.style.borderColor = "Red";
    return false;
  }

  if (input.value != document.getElementById("uPass").value) {
    error.innerHTML = "הסיסמאות אינן תואמות!";
    input.style.borderColor = "Red";
    return false;
  }

  return true;
}

function phoneOk() {
  var input = document.getElementById("uMobile");
  var error = document.getElementById("phone_error");

  ResetError("uMobile", "phone_error");

  if (input.value.length == 0) {
    error.innerHTML = "חסר טלפון!";
    input.style.borderColor = "Red";
    return false;
  }

  if (input.value.length != 7) {
    error.innerHTML = "חסר ספרות!";
    input.style.borderColor = "Red";
    return false;
  }

  for (var i = 0; i < input.value.length; i++) {
    if (input.value[i] < "0" || input.value[i] > "9") {
      error.innerHTML = "ספרות בלבד!";
      input.style.borderColor = "Red";
      return false;
    }
  }

  return true;
}

function showPassword() {
  var password = document.getElementById("uPass");
  var checkbox = document.getElementById("checkboxID");

  if (checkbox.checked) {
    password.type = "text";
  } else {
    password.type = "password";
  }
}
