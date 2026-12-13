window.onload = pageInit;

function pageInit() {
  mobilePrefInit();
  yearInit();
  monthInit();
  document.getElementById("day").innerHTML = "";
  updateDays();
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

function updateDays() {
  var list = document.getElementById("day");
  var month = document.getElementById("month").value;
  var year = document.getElementById("year").value;
  var selected = list.value;
  var days = 31;

  if (month == "4" || month == "6" || month == "9" || month == "11") {
    days = 30;
  }

  if (month == "2") {
    if (year == "" || isLeapYear(parseInt(year))) {
      days = 29;
    } else {
      days = 28;
    }
  }

  list.innerHTML = "<option value=''>יום</option>";

  for (var i = 1; i <= days; i++) {
    list.innerHTML += "<option>" + i + "</option>";
  }

  if (selected <= days) {
    list.value = selected;
  }
}

function validate() {
  var fname = fNameOk();
  var lname = lNameOk();
  var email = emailOk();
  var password = passwordOk();
  var confirmPassword = confirmPasswordOk();
  var phone = phoneOk();
  var bDate = bDateOK();

  return fname && lname && email && password && confirmPassword && phone && bDate;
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

function bDateOK() {
  var bDate_day = document.getElementById("day");
  var bDate_month = document.getElementById("month");
  var bDate_year = document.getElementById("year");
  var bDate_error = document.getElementById("day_error");

  ResetError("day", "day_error");

  if (bDate_day.value == "" || bDate_month.value == "" || bDate_year.value == "") {
    bDate_error.innerHTML = "חסר תאריך לידה!";
    bDate_day.style.borderColor = "Red";
    return false;
  }

  switch (bDate_month.value) {
    case "4":
    case "6":
    case "9":
    case "11":
      if (parseInt(bDate_day.value) == 31) {
        bDate_error.innerHTML = "*בחודש זה יש 30 ימים";
        bDate_day.style.borderColor = "Red";
        return false;
      }
      break;

    case "2":
      if (isLeapYear(parseInt(bDate_year.value))) {
        if (parseInt(bDate_day.value) > 29) {
          bDate_error.innerHTML = "*בחודש זה יש 29 ימים";
          bDate_day.style.borderColor = "Red";
          return false;
        }
      } else if (parseInt(bDate_day.value) > 28) {
        bDate_error.innerHTML = "*בחודש זה יש 28 ימים";
        bDate_day.style.borderColor = "Red";
        return false;
      }
      break;
  }

  return true;
}

function isLeapYear(uYear) {
  if ((uYear % 4 == 0 && uYear % 100 != 0) || uYear % 400 == 0) {
    return true;
  }

  return false;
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
