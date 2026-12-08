window.onload = myInitilize;

function myInitilize() {
    buildMobilePref();
    buildBYear();
    buildBMonth();
    buildBDay();
}

function buildMobilePref() {
    var mPhonePref = document.getElementById("mPhonePref");
    var prefs = ["050", "052", "053", "054", "055", "058"];

    mPhonePref.innerHTML = "";
    for (var i = 0; i < prefs.length; i++) {
        mPhonePref.innerHTML += "<option>" + prefs[i] + "</option>";
    }
}

function buildBYear() {
    var year = document.getElementById("year");

    year.innerHTML = "<option value=''>שנה</option>";
    for (var i = 2026; i >= 1920; i--) {
        year.innerHTML += "<option>" + i + "</option>";
    }
}

function buildBMonth() {
    var month = document.getElementById("month");

    month.innerHTML = "<option value=''>חודש</option>";
    for (var i = 1; i <= 12; i++) {
        month.innerHTML += "<option>" + i + "</option>";
    }
}

function buildBDay() {
    var day = document.getElementById("day");

    day.innerHTML = "<option value=''>יום</option>";
    for (var i = 1; i <= 31; i++) {
        day.innerHTML += "<option>" + i + "</option>";
    }
}

function showPassword() {
    var uPass = document.getElementById("uPass");
    var checkbox = document.getElementById("checkboxID");

    if (checkbox.checked) {
        uPass.type = "text";
    }
    else {
        uPass.type = "password";
    }
}

function validate() {
    var fName = fnameOK();
    var lName = lnameOK();
    var uEmail = emailOK();

    return fName && lName && uEmail;
}

function resetError(controlName, errorName) {
    document.getElementById(controlName).style.borderColor = "";
    document.getElementById(errorName).innerHTML = "";
}

function fnameOK() {
    var fName = document.getElementById("fName");
    var fName_error = document.getElementById("fName_error");

    resetError("fName", "fName_error");

    if (fName.value.length == 0) {
        fName.style.borderColor = "red";
        fName_error.innerHTML = "*שדה חובה";
        return false;
    }
    return true;
}

function lnameOK() {
    var lName = document.getElementById("lName");
    var lName_error = document.getElementById("lName_error");

    resetError("lName", "lName_error");

    if (lName.value.length == 0) {
        lName.style.borderColor = "red";
        lName_error.innerHTML = "*שדה חובה";
        return false;
    }
    return true;
}

function emailOK() {
    var uEmail = document.getElementById("uEmail");
    var email_error = document.getElementById("email_error");

    resetError("uEmail", "email_error");

    if (uEmail.value.length == 0) {
        uEmail.style.borderColor = "red";
        email_error.innerHTML = "*שדה חובה";
        return false;
    }
    return true;
}
