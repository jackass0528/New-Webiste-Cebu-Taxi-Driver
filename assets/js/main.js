/*=============== SHOW MENU ===============*/
const showMenu = (toggleId, navId) =>{
   const toggle = document.getElementById(toggleId),
         nav = document.getElementById(navId)

   toggle.addEventListener('click', () =>{
       // Add show-menu class to nav menu
       nav.classList.toggle('show-menu')

       // Add show-icon to show and hide the menu icon
       toggle.classList.toggle('show-icon')
   })
}

showMenu('nav-toggle','nav-menu')


/*=============== Back to Top ===============*/

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        backToTop.style.display = "flex";
    } else {
        backToTop.style.display = "none";
    }
});

backToTop.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

/*============= Booking Form ====================*/

// Open Popup
function openBooking() {
    document.getElementById("bookingPopup").style.display = "flex";
}

// Close Popup
function closeBooking() {
    document.getElementById("bookingPopup").style.display = "none";
}

// Close when clicking outside
document.getElementById("bookingPopup").addEventListener("click", function(e) {
    if (e.target === this) {
        closeBooking();
    }
});

// Submit to WhatsApp
document.getElementById("bookingForm").addEventListener("submit", function(e) {

    e.preventDefault();

    // CHANGE THIS TO YOUR WHATSAPP NUMBER
    const whatsappNumber = "639272992639";

    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;
    const tour = document.getElementById("tour").value;
    const date = document.getElementById("date").value;
    const guests = document.getElementById("guests").value;
    const message = document.getElementById("message").value;

    const whatsappMessage =
        "NEW TOUR BOOKING\n\n" +
        "Name: " + name + "\n" +
        "Contact: " + phone + "\n" +
        "Tour Package: " + tour + "\n" +
        "Tour Date: " + date + "\n" +
        "Number of Guests: " + guests + "\n" +
        "Message: " + message;

    const url = "https://wa.me/" + whatsappNumber +
        "?text=" + encodeURIComponent(whatsappMessage);

    window.open(url, "_blank");

});



/*============= Chat Box Social media ====================*/

function openMessenger() {
    document.getElementById("messengerPopup")
        .classList.toggle("show");
}



// Check saved cookie consent
window.onload = function() {

    if (!localStorage.getItem("cookieConsent")) {
        document.getElementById("cookieBox").style.display = "block";
    }

};

// Accept All Cookies
function acceptCookies() {

    localStorage.setItem("cookieConsent", JSON.stringify({
        essential: true,
        analytics: true,
        marketing: true
    }));

    closeCookieBox();
}

// Reject Optional Cookies
function rejectCookies() {

    localStorage.setItem("cookieConsent", JSON.stringify({
        essential: true,
        analytics: false,
        marketing: false
    }));

    closeCookieBox();
}

// Show Customize Settings
function showSettings() {

    document.getElementById("cookieSettings").style.display = "block";

}

// Save Custom Preferences
function saveSettings() {

    let analytics = document.getElementById("analyticsCookie").checked;
    let marketing = document.getElementById("marketingCookie").checked;

    localStorage.setItem("cookieConsent", JSON.stringify({
        essential: true,
        analytics: analytics,
        marketing: marketing
    }));

    closeCookieBox();
}

// Close Popup
function closeCookieBox() {

    document.getElementById("cookieBox").style.display = "none";

}

// Set a cookie that expires in 30 days across the whole site
const maxAgeSeconds = 60 * 60 * 24 * 30;
document.cookie = `theme=dark; Max-Age=${maxAgeSeconds}; path=/; SameSite=Lax; Secure`;
