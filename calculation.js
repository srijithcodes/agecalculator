function calculateAge() {
    let dob = document.getElementById("dob").value;

    if (dob === "") {
        document.getElementById("result").innerText = "Please select your date of birth.";
        return;
    }

    let birthYear = new Date(dob).getFullYear();
    let currentYear = new Date().getFullYear();

    let age = currentYear - birthYear;

    document.getElementById("result").innerText =
        "Your age is " + age + " years.";
}
