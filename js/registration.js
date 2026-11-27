const STORAGE_KEY = "eventHubRegistrations";
function getRegistrations() {
    var savedData = localStorage.getItem(STORAGE_KEY);
    if (savedData) {
        return JSON.parse(savedData);
    }
    return [];
}
function saveRegistrations(registrations) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(registrations));
}

function populateEventDropdown() {
    var eventSelect = document.getElementById("selectedEvent");
    if (!eventSelect || typeof eventsList === "undefined") {
        return;
    }

    for (let i = 0; i < eventsList.length; i++) {
        let option = document.createElement("option");
        option.value = eventsList[i].name;
        option.textContent = eventsList[i].name + " (" + eventsList[i].date + ")";
        eventSelect.appendChild(option);
    }

    var urlParams = new URLSearchParams(window.location.search);
    var preselectedEvent = urlParams.get("event");
    if (preselectedEvent) {
        eventSelect.value = preselectedEvent;
    }
}
function clearFormMessages() {
    var errors = document.getElementsByClassName("error-msg");
    for (let i = 0; i < errors.length; i++) {
        errors[i].textContent = "";
    }

    var successBox = document.getElementById("registrationSuccess");
    if (successBox) {
        successBox.style.display = "none";
    }
}
function registerParticipant(event) {
    event.preventDefault();
    var errors = document.getElementsByClassName("error-msg");
    for (let i = 0; i < errors.length; i++) {
        errors[i].textContent = "";
    }

    var fullName = document.getElementById("fullName").value.trim();
    var email = document.getElementById("email").value.trim();
    var mobile = document.getElementById("mobile").value.trim();
    var genderRadio = document.querySelector('input[name="gender"]:checked');
    var department = document.getElementById("department").value;
    var yearOfStudy = document.getElementById("yearOfStudy").value;
    var selectedEvent = document.getElementById("selectedEvent").value;
    var checkedInterests = document.querySelectorAll('input[name="interest"]:checked');
    var comments = document.getElementById("comments").value.trim();
    var isValid = true;

    if (fullName === "") {
        document.getElementById("nameError").textContent = "Full name is required.";isValid = false;
    } else if (fullName.length < 3) {
        document.getElementById("nameError").textContent = "Name must contain at least 3 characters.";isValid = false;
    }
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === "") {
        document.getElementById("emailError").textContent = "Email address is required.";isValid = false;
    } else if (!emailPattern.test(email)) {
        document.getElementById("emailError").textContent = "Please enter a valid email address.";isValid = false;
    }
    var mobilePattern = /^\d{10}$/;
    if (mobile === "") {
        document.getElementById("mobileError").textContent = "Mobile number is required.";isValid = false;
    } else if (!mobilePattern.test(mobile)) {
        document.getElementById("mobileError").textContent = "Mobile number must contain exactly 10 digits.";isValid = false;
    }
    if (!genderRadio) {
        document.getElementById("genderError").textContent = "Please select your gender.";isValid = false;
    }
    if (department === "") {
        document.getElementById("deptError").textContent = "Please select your department.";isValid = false;
    }

    if (yearOfStudy === "") {
        document.getElementById("yearError").textContent = "Please select your year of study.";isValid = false;
    }

    if (selectedEvent === "") {
        document.getElementById("eventError").textContent = "Please select an event to register."; isValid = false;
    }

    if (checkedInterests.length === 0) {
        document.getElementById("interestError").textContent = "Please select at least one area of interest.";isValid = false;
    }

    if (!isValid) {
        return false;
    }

    var interestsList = [];
    for (let i = 0; i < checkedInterests.length; i++) {
        interestsList.push(checkedInterests[i].value);
    }

    var registrations = getRegistrations();
    var regId = "REG-" + (1001 + registrations.length);
    var today = new Date();
    var formattedDate = today.toLocaleDateString("en-GB");

    var newRegistration = {
        id: regId,
        name: fullName,
        email: email,
        mobile: mobile,
        gender: genderRadio.value,
        department: department,
        year: yearOfStudy,
        eventName: selectedEvent,
        interests: interestsList.join(", "),
        comments: comments,
        date: formattedDate,
        status: "Confirmed"
    };

    registrations.push(newRegistration);
    saveRegistrations(registrations);
    var successBox = document.getElementById("registrationSuccess");
    var detailsDiv = document.getElementById("submittedDetails");

    detailsDiv.innerHTML =
        "<p><strong>Registration ID:</strong> " + newRegistration.id + "</p>" +
        "<p><strong>Participant Name:</strong> " + newRegistration.name + "</p>" +
        "<p><strong>Email Address:</strong> " + newRegistration.email + "</p>" +
        "<p><strong>Mobile Number:</strong> " + newRegistration.mobile + "</p>" +
        "<p><strong>Gender:</strong> " + newRegistration.gender + "</p>" +
        "<p><strong>Department:</strong> " + newRegistration.department + "</p>" +
        "<p><strong>Year of Study:</strong> " + newRegistration.year + "</p>" +
        "<p><strong>Selected Event:</strong> " + newRegistration.eventName + "</p>" +
        "<p><strong>Areas of Interest:</strong> " + newRegistration.interests + "</p>" +
        "<p><strong>Registration Date:</strong> " + newRegistration.date + "</p>" +
        "<p><strong>Status:</strong> " + newRegistration.status + "</p>";

    successBox.style.display = "block";
    document.getElementById("registrationForm").reset();
    displayRegistrations();

    return false;
}

function displayRegistrations() {
    var tableBody = document.getElementById("registrationsBody");
    var tableElement = document.getElementById("registrationsTable");
    var noRegMsg = document.getElementById("noRegistrations");

    if (!tableBody) {
        return;
    }

    var registrations = getRegistrations();
    tableBody.innerHTML = "";

    if (registrations.length === 0) {
        tableElement.style.display = "none";
        noRegMsg.style.display = "block";
        return;
    }

    tableElement.style.display = "table";
    noRegMsg.style.display = "none";

    for (let i = 0; i < registrations.length; i++) {
        let reg = registrations[i];
        let statusClass = (reg.status === "Confirmed") ? "status-confirmed" : "status-cancelled";
        let cancelDisabled = (reg.status === "Cancelled") ? "disabled" : "";

        let rowHTML =
            "<tr>" +
                "<td>" + reg.id + "</td>" +
                "<td>" + reg.name + "</td>" +
                "<td>" + reg.email + "</td>" +
                "<td>" + reg.eventName + "</td>" +
                "<td>" + reg.date + "</td>" +
                '<td class="' + statusClass + '">' + reg.status + "</td>" +
                "<td>" +
                    '<button type="button" class="btn btn-small" onclick="viewDetails(\'' + reg.eventName + '\')">View Event</button> ' +
                    '<button type="button" class="btn btn-danger btn-small" onclick="cancelRegistration(\'' + reg.id + '\')" ' + cancelDisabled + ">Cancel</button>" +
                "</td>" +
            "</tr>";

        tableBody.innerHTML += rowHTML;
    }
}

function cancelRegistration(regId) {
    var confirmCancel = confirm("Are you sure you want to cancel registration " + regId + "?");
    if (!confirmCancel) {
        return;
    }

    var registrations = getRegistrations();
    for (let i = 0; i < registrations.length; i++) {
        if (registrations[i].id === regId) {
            registrations[i].status = "Cancelled";
            break;
        }
    }

    saveRegistrations(registrations);
    displayRegistrations();
}

document.addEventListener("DOMContentLoaded", function() {
    populateEventDropdown();
    displayRegistrations();
});
