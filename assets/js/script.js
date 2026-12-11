
// ======================================
// BRIGHT FURTURE SCHOOLS WEBSITE JAVASCRIPT
// ======================================


// ======================================
// 1. MOBILE NAVIGATION
// ======================================

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

if (menuToggle && navigation) {

    // Open and close the mobile navigation
    menuToggle.addEventListener("click", function () {

        const isOpen = navigation.classList.toggle("show");

        menuToggle.setAttribute("aria-expanded", String(isOpen));

    });


    // Close the menu after clicking a navigation link
    navigation.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            navigation.classList.remove("show");

            menuToggle.setAttribute("aria-expanded", "false");

        });

    });


    // Close the menu when Escape is pressed
    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            navigation.classList.remove("show");

            menuToggle.setAttribute("aria-expanded", "false");

        }

    });

}


// ======================================
// 2. AUTOMATIC NEWS TICKER
// ======================================

const tickerTrack = document.getElementById("tickerTrack");

if (tickerTrack) {

    // Replace these sample messages with verified school announcements.
    const announcements = [

        "Welcome to Bright Future Schools.",

        "Show forth the light.",

        "Explore the latest news and updates from Bright Future Schools.",

        "Bright Future Schools has awarded scholarships to 14 outstanding pupils",

        "Bright Future Schools has been recognized for its excellence in education.",

        "Bright Future Schools has graduated 327 students from its five secondary schools"

    ];

    let currentNews = 0;

    function showAnnouncement() {

        if (announcements.length === 0) {
            return;
        }

        // Fade out the current announcement
        tickerTrack.style.opacity = "0";

        setTimeout(function () {

            tickerTrack.textContent = announcements[currentNews];

            // Fade in the next announcement
            tickerTrack.style.opacity = "1";

            // Move to the next announcement
            currentNews = (currentNews + 1) % announcements.length;

        }, 400);

    }

    // Display the first announcement immediately
    showAnnouncement();

    // Change announcement every 4.5 seconds
    setInterval(showAnnouncement, 4500);

}


// ======================================
// 3. AUTOMATIC FOOTER YEAR
// ======================================

const yearElement = document.getElementById("year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}


// ======================================
// 4. ADMISSION ENQUIRY FORM
// ======================================

const admissionForm = document.getElementById("admissionForm");

if (admissionForm) {

    admissionForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const parentNameInput = document.getElementById("parentName");

        const message = document.getElementById("formMessage");

        if (!admissionForm.checkValidity()) {

            admissionForm.reportValidity();

            return;

        }

        const parentName = parentNameInput
            ? parentNameInput.value.trim()
            : "Parent";

        if (message) {

            message.textContent =
                "Thank you, " + parentName +
                "! Your enquiry has been recorded for this demonstration. It has not been sent to the school.";

            message.style.color = "#183c32";

        }

        admissionForm.reset();

    });

}


// ======================================
// 5. CONTACT FORM
// ======================================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const contactNameInput = document.getElementById("contactName");

        const feedback = document.getElementById("contactFormMessage");

        if (!contactForm.checkValidity()) {

            contactForm.reportValidity();

            return;

        }

        const contactName = contactNameInput
            ? contactNameInput.value.trim()
            : "Visitor";

        if (feedback) {

            feedback.textContent =
                "Thank you, " + contactName +
                "! Your message has been recorded for this demonstration. It has not been sent to the school.";

            feedback.style.color = "#183c32";

        }

        contactForm.reset();

    });

}


// ======================================
// END OF BDRIGHT FUTURE SCHOOLS JAVASCRIPT
// ======================================
