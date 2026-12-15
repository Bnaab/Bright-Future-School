
// ======================================
// BRIGHT FUTURE SCHOOLS WEBSITE JAVASCRIPT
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

    admissionForm.addEventListener("submit", async function (event) {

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

        // Prevent multiple submissions
        const submitButton = admissionForm.querySelector('[type="submit"]');

        if (submitButton && submitButton.disabled) {
            return;
        }

        if (submitButton) {
            submitButton.disabled = true;
        }

        if (message) {
            message.textContent = "Sending your enquiry...";
            message.style.color = "#183c32";
        }

        try {

            const response = await fetch(
                "https://api.web3forms.com/submit",
                {
                    method: "POST",
                    body: new FormData(admissionForm)
                }
            );

            const data = await response.json();

            if (!response.ok || !data.success) {

                throw new Error(data.message || "Unable to send enquiry.");

            }

            if (message) {

                message.textContent =
                    "Thank you, " + parentName +
                    "! Your admission enquiry has been sent successfully.";

                message.style.color = "#183c32";

            }

            admissionForm.reset();

        } catch (error) {

            console.error("Admission Form Error:", error);

            if (message) {

                message.textContent =
                    "Sorry, your enquiry could not be sent. Please try again.";

                message.style.color = "red";

            }

        } finally {

            if (submitButton) {
                submitButton.disabled = false;
            }

        }

    });

}


// ======================================
// 5. CONTACT FORM WITH WEB3FORMS
// ======================================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const contactNameInput = document.getElementById("contactName");

        const feedback = document.getElementById("contactFormMessage");

        if (!contactForm.checkValidity()) {

            contactForm.reportValidity();

            return;

        }

        // Prevent multiple submissions
        const submitButton = contactForm.querySelector('[type="submit"]');

        if (submitButton && submitButton.disabled) {
            return;
        }

        if (submitButton) {
            submitButton.disabled = true;
        }

        const contactName = contactNameInput
            ? contactNameInput.value.trim()
            : "Visitor";

        if (feedback) {

            feedback.textContent = "Sending your message...";

            feedback.style.color = "#183c32";

        }

        try {

            const response = await fetch(
                "https://api.web3forms.com/submit",
                {
                    method: "POST",
                    body: new FormData(contactForm)
                }
            );

            const data = await response.json();

            if (!response.ok || !data.success) {

                throw new Error(data.message || "Unable to send message.");

            }

            if (feedback) {

                feedback.textContent =
                    "Thank you, " + contactName +
                    "! Your message has been sent successfully.";

                feedback.style.color = "#183c32";

            }

            contactForm.reset();

        } catch (error) {

            console.error("Contact Form Error:", error);

            if (feedback) {

                feedback.textContent =
                    "Sorry, your message could not be sent. Please try again.";

                feedback.style.color = "red";

            }

        } finally {

            if (submitButton) {
                submitButton.disabled = false;
            }

        }

    });

}


// ======================================
// END OF BRIGHT FUTURE SCHOOLS JAVASCRIPT
// ======================================
