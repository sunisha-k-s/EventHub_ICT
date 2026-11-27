function updateDashboard() {
var totalEventsEl = document.getElementById("totalEvents");
var totalRegistrationsEl = document.getElementById("totalRegistrations");
var technicalEventsEl = document.getElementById("technicalEvents");
var culturalEventsEl = document.getElementById("culturalEvents");
var cancelledRegistrationsEl = document.getElementById("cancelledRegistrations");

if (!totalEventsEl) {
     return;
 }

var totalEvents = 0;
var technicalEvents = 0;
var culturalEvents = 0;

if (typeof eventsList !== "undefined") {
    totalEvents = eventsList.length;

    for (let i = 0; i < eventsList.length; i++) {
        let category = eventsList[i].category;
        if (category === "Technical Workshop" || category === "Coding Competition") {
            technicalEvents++;
        } else if (category === "Cultural Event") {
            culturalEvents++;
        }
    }
}

var savedData = localStorage.getItem("eventHubRegistrations");
var registrations = savedData ? JSON.parse(savedData) : [];

var totalRegistrations = registrations.length;
var cancelledRegistrations = 0;

for (let i = 0; i < registrations.length; i++) {
    if (registrations[i].status === "Cancelled") {
        cancelledRegistrations++;
    }
}

    totalEventsEl.textContent = totalEvents;
    totalRegistrationsEl.textContent = totalRegistrations;
    technicalEventsEl.textContent = technicalEvents;
    culturalEventsEl.textContent = culturalEvents;
    cancelledRegistrationsEl.textContent = cancelledRegistrations;
}

document.addEventListener("DOMContentLoaded", function() {
    updateDashboard();
});
