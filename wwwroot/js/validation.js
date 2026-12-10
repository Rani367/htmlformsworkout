window.onload = pageInitilize;

function pageInitilize() {
    yearInitilize();
    monthInitilize();
    dayInitilize();
    mobilePrefInitilize();
}

function yearInitilize() {

    var bYear = document.getElementById("year");

    const minAge = 10;
    const maxYear = new Date().getFullYear() - minAge;
    const minYear = new Date().getFullYear() - 122;

    bYear.innerHTML = "";

    for (var i = maxYear; i >= minYear; i--) {
        var option = document.createElement("option");
        option.value = i;
        option.text = i;
        bYear.appendChild(option);
    }

    var defaultUserAge = 20;
    var defaultYear = defaultUserAge - minAge;
    bYear.selectedIndex = defaultYear;
}

function monthInitilize() {

    var bMonth = document.getElementById("month");

    bMonth.innerHTML = "";

    for (var i = 1; i <= 12; i++) {
        var option = document.createElement("option");
        option.value = i;
        option.text = i;
        bMonth.appendChild(option);
    }
}

function dayInitilize() {

    var bDay = document.getElementById("day");

    bDay.innerHTML = "";

    for (var i = 1; i <= 31; i++) {
        var option = document.createElement("option");
        option.value = i;
        option.text = i;
        bDay.appendChild(option);
    }
}

function mobilePrefInitilize() {

    var prefs = ["050", "052", "053", "054", "055", "058", "059"];
    var mPref = document.getElementById("mPhonePref");

    mPref.innerHTML = "";

    for (var i = 0; i < prefs.length; i++) {
        var option = document.createElement("option");
        option.value = prefs[i];
        option.text = prefs[i];
        mPref.appendChild(option);
    }

    mPref.selectedIndex = 1;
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
    var uPass = upassOK();
    var confirmPass = confirmPassOK();
    var uMobile = mobileOK();

    return fName && lName && uEmail && uPass && confirmPass && uMobile;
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

function upassOK() {
    var uPass = document.getElementById("uPass");
    var password_error = document.getElementById("password_error");

    resetError("uPass", "password_error");

    if (uPass.value.length == 0) {
        uPass.style.borderColor = "red";
        password_error.innerHTML = "*שדה חובה";
        return false;
    }

    if (uPass.value.length < 6) {
        uPass.style.borderColor = "red";
        password_error.innerHTML = "*לפחות 6 תווים";
        return false;
    }

    for (var i = 0; i < uPass.value.length; i++) {
        var c = uPass.value[i];
        if (!(c >= 'a' && c <= 'z') && !(c >= 'A' && c <= 'Z') && !(c >= '0' && c <= '9')) {
            uPass.style.borderColor = "red";
            password_error.innerHTML = "*אותיות באנגלית וספרות בלבד";
            return false;
        }
    }
    return true;
}

function confirmPassOK() {
    var uPass = document.getElementById("uPass");
    var confirmPassword = document.getElementById("confirmPassword");
    var confirmPassword_error = document.getElementById("confirmPassword_error");

    resetError("confirmPassword", "confirmPassword_error");

    if (confirmPassword.value.length == 0) {
        confirmPassword.style.borderColor = "red";
        confirmPassword_error.innerHTML = "*שדה חובה";
        return false;
    }

    if (confirmPassword.value != uPass.value) {
        confirmPassword.style.borderColor = "red";
        confirmPassword_error.innerHTML = "*הסיסמאות לא תואמות";
        return false;
    }
    return true;
}

function mobileOK() {
    var uMobile = document.getElementById("uMobile");
    var phone_error = document.getElementById("phone_error");

    resetError("uMobile", "phone_error");

    if (uMobile.value.length == 0) {
        uMobile.style.borderColor = "red";
        phone_error.innerHTML = "*שדה חובה";
        return false;
    }

    if (uMobile.value.length != 7) {
        uMobile.style.borderColor = "red";
        phone_error.innerHTML = "*7 ספרות בלבד";
        return false;
    }
    return true;
}
