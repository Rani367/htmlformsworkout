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

    for (var i = 1; i <= 12; i++) {
        var option = document.createElement("option");
        option.value = i;
        option.text = i;
        bMonth.appendChild(option);
    }

    bMonth.selectedIndex = 2;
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
    var fName = fNameOK();
    var lName = lNameOK();
    var uEmail = uEmailOK();

    return fName && lName && uEmail;
}

function resetError(id) {
    document.getElementById(id).style.borderColor = "";
    document.getElementById(id + "_error").innerHTML = "";
}

function showError(id, msg) {
    document.getElementById(id).style.borderColor = "red";
    document.getElementById(id + "_error").innerHTML = msg;
}

function fNameOK() {

    var fname = document.getElementById("fName");

    resetError("fName");
    if (fname.value.length == 0) {
        showError("fName", "חסר שם פרטי!");
        return false;
    }

    return true;
}

function lNameOK() {

    var lname = document.getElementById("lName");

    resetError("lName");
    if (lname.value.length == 0) {
        showError("lName", "חסר שם משפחה!");
        return false;
    }

    return true;
}

function uEmailOK() {

    var uemail = document.getElementById("uEmail");

    resetError("uEmail");
    if (uemail.value.length == 0) {
        showError("uEmail", "חסר אימייל!");
        return false;
    }

    return true;
}
