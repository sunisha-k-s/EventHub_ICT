const eventsList = [
    {
        id: 1,
        name: "Web Development Workshop",
        category: "Technical Workshop",
        date: "10 December 2026",
        time: "10:00 AM - 4:00 PM",
        venue: "Computer Lab",
        fee: "₹200",
        organizer: "Department of Computer Science",
        image: "images/workshop.jpg",
        description: "Learn HTML, CSS and JavaScript through practical hands-on sessions and build your own responsive web pages."
    },
    {
        id: 2,
        name: "Artificial Intelligence Seminar",
        category: "Seminar",
        date: "12 December 2026",
        time: "11:00 AM - 1:30 PM",
        venue: "College Auditorium",
        fee: "Free",
        organizer: "AI & Data Science Club",
        image: "images/seminar.jpg",
        description: "Explore the latest developments in Artificial Intelligence, machine learning trends, and real-world applications."
    },
    {
        id: 3,
        name: "Coding Challenge",
        category: "Coding Competition",
        date: "15 December 2026",
        time: "9:30 AM - 3:00 PM",
        venue: "Programming Lab",
        fee: "₹100",
        organizer: "Institution Coding Society",
        image: "images/competition.jpg",
        description: "Test your programming skills, compete with peers, and solve algorithmic coding problems under time limits."
    },
    {
        id: 4,
        name: "College Arts Fest",
        category: "Cultural Event",
        date: "18 December 2026",
        time: "2:00 PM - 7:00 PM",
        venue: "College Ground",
        fee: "₹150",
        organizer: "Student Cultural Committee",
        image: "images/seminar.jpg",
        description: "Enjoy music, dance, drama, and vibrant cultural performances organized by student clubs."
    },
    {
        id: 5,
        name: "Career Guidance Programme",
        category: "Career Development",
        date: "20 December 2026",
        time: "10:30 AM - 1:00 PM",
        venue: "Seminar Hall",
        fee: "Free",
        organizer: "Training and Placement Cell",
        image: "images/workshop.jpg",
        description: "Learn about career opportunities, resume writing, and interview preparation from industry experts."
    }
];

function displayEvents(eventsToShow) {
var container = document.getElementById("eventContainer");
if (!container) {
    return;
}

container.innerHTML = "";

for (let i = 0; i < eventsToShow.length; i++) {
    let ev = eventsToShow[i];
    let registerUrl = "registrations.html?event=" + encodeURIComponent(ev.name);

    let cardHTML =
        '<div class="event-card">' +
        '<div>' +
        '<img src="' + ev.image + '" alt="' + ev.name + '">' +
        '<h3>' + ev.name + '</h3>' +
        '<p class="category">' + ev.category + '</p>' +
        '<p><strong>Date:</strong> ' + ev.date + '</p>' +
        '<p><strong>Venue:</strong> ' + ev.venue + '</p>' +
        '<p><strong>Fee:</strong> ' + ev.fee + '</p>' +
        '<p class="event-desc">' + ev.description + '</p>' +
        '</div>' +
        '<div class="card-buttons">' +
        '<button type="button" class="btn" onclick="viewDetails(\'' + ev.name + '\')">View Details</button>' +
        '<a href="' + registerUrl + '" class="btn">Register Now</a>' +
        '</div>' +
        '</div>';

        container.innerHTML += cardHTML;
    }
}

function updateFilteredEvents() {
var searchInput = document.getElementById("searchInput");
var categorySelect = document.getElementById("categoryFilter");
var noEventsMsg = document.getElementById("noEvents");

if (!searchInput || !categorySelect) {
    return;
}

var keyword = searchInput.value.toLowerCase().trim();
var selectedCategory = categorySelect.value;
var matchedEvents = [];

for (let i = 0; i < eventsList.length; i++) {
let ev = eventsList[i];
let matchesName = ev.name.toLowerCase().indexOf(keyword) !== -1;
let matchesCategory = (selectedCategory === "All") || (ev.category === selectedCategory);
    if (matchesName && matchesCategory) {
            matchedEvents.push(ev);
        }
    }

displayEvents(matchedEvents);
    if (noEventsMsg) {
        if (matchedEvents.length === 0) {
            noEventsMsg.style.display = "block";
        } else {
            noEventsMsg.style.display = "none";
        }
    }
}


function searchEvents() {
    updateFilteredEvents();
}
function filterEvents() {
    updateFilteredEvents();
}
function viewDetails(eventName) {
    var selected = null;
    for (let i = 0; i < eventsList.length; i++) {
        if (eventsList[i].name === eventName) {
            selected = eventsList[i];
            break;
        }
    }

    if (!selected) {
        return;
    }

    document.getElementById("modalTitle").textContent = selected.name;
    document.getElementById("modalCategory").innerText = selected.category;
    document.getElementById("modalDate").textContent = selected.date;
    document.getElementById("modalTime").textContent = selected.time;
    document.getElementById("modalVenue").textContent = selected.venue;
    document.getElementById("modalOrganizer").textContent = selected.organizer;
    document.getElementById("modalFee").textContent = selected.fee;
    document.getElementById("modalDescription").textContent = selected.description;

    var registerLink = document.getElementById("modalRegisterLink");
    if (registerLink) {
        registerLink.href = "registrations.html?event=" + encodeURIComponent(selected.name);
    }

    var modal = document.getElementById("eventModal");
    if (modal) {
        modal.style.display = "flex";
    }
}

function closeModal() {
    var modal = document.getElementById("eventModal");
    if (modal) {
        modal.style.display = "none";
    }
}
window.onclick = function(event) {
    var modal = document.getElementById("eventModal");
    if (modal && event.target === modal) {
        modal.style.display = "none";
    }
};
document.addEventListener("DOMContentLoaded", function() {
    var section = document.querySelector(".upcoming-events");
    if (!section) {
        return;
    }
    var pageType = section.getAttribute("data-page");
    if (pageType === "home") {
        displayEvents(eventsList.slice(0, 3));
    } else if (pageType === "events") {
        displayEvents(eventsList);
    }
});
