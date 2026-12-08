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

  return fname && lname && email;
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

function showPassword() {
  var password = document.getElementById("uPass");
  var checkbox = document.getElementById("checkboxID");

  if (checkbox.checked) {
    password.type = "text";
  } else {
    password.type = "password";
  }
}
