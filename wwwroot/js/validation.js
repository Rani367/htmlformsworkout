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

// כל פעם שמשנים חודש (או שנה) בונים מחדש את רשימת הימים
function updateDays() {
    var day = document.getElementById("day");
    var month = document.getElementById("month");
    var year = document.getElementById("year");
    var oldDay = day.value;
    var numOfDays = 31;

    switch (month.value) {
        case '4':
        case '6':
        case '9':
        case '11':
            numOfDays = 30;
            break;

        case '2':
            if (year.value == "" || isLeapYear(parseInt(year.value))) {
                numOfDays = 29;
            }
            else {
                numOfDays = 28;
            }
            break;
    }

    day.innerHTML = "<option value=''>יום</option>";
    for (var i = 1; i <= numOfDays; i++) {
        day.innerHTML += "<option>" + i + "</option>";
    }

    // אם היום שנבחר קודם עדיין קיים בחודש - משאירים אותו
    if (oldDay != "" && parseInt(oldDay) <= numOfDays) {
        day.value = oldDay;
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
    var uPass = upassOK();
    var confirmPass = confirmPassOK();
    var uMobile = mobileOK();
    var bDate = bDateOK();

    return fName && lName && uEmail && uPass && confirmPass && uMobile && bDate;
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

function bDateOK() {
    var bDate_day = document.getElementById("day");
    var bDate_month = document.getElementById("month");
    var bDate_year = document.getElementById("year");
    var bDay_Error = document.getElementById("day_error");

    resetError("day", "day_error");

    if (bDate_day.value == "" || bDate_month.value == "" || bDate_year.value == "") {
        bDate_day.style.borderColor = "red";
        bDay_Error.innerHTML = "*שדה חובה";
        return false;
    }

    switch (bDate_month.value) {
        case '4':
        case '6':
        case '9':
        case '11':
            if (parseInt(bDate_day.value) == 31) {
                bDate_day.style.borderColor = "red";
                bDay_Error.innerHTML = "*בחודש זה יש 30 ימים";
                return false;
            }
            break;

        case '2': //שנה מעוברת
            if (isLeapYear(parseInt(bDate_year.value))) {
                if (parseInt(bDate_day.value) > 29) {
                    bDate_day.style.borderColor = "red";
                    bDay_Error.innerHTML = "*בחודש זה יש 29 ימים";
                    return false;
                }
            }
            else if (parseInt(bDate_day.value) > 28) {
                bDate_day.style.borderColor = "red";
                bDay_Error.innerHTML = "*בחודש זה יש 28 ימים";
                return false;
            }
            break;
    }
    return true;
}

function isLeapYear(uYear) {
    if (((uYear % 4 == 0) && (uYear % 100 != 0)) || (uYear % 400 == 0)) {
        return true; //השנה מעוברת
    }
    return false;
}
