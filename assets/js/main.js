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

const consentBox = document.getElementById("cookieConsent");

window.addEventListener("DOMContentLoaded", function() {
    if (!localStorage.getItem("cookieConsent")) {
        consentBox.style.display = "block";
    }
});

function acceptCookies() {
    localStorage.setItem("cookieConsent", "accepted");
    consentBox.style.display = "none";
}

function rejectCookies() {
    localStorage.setItem("cookieConsent", "rejected");
    consentBox.style.display = "none";
}




/*============= Cookies ====================*/


// SHOW POPUP
document.addEventListener("DOMContentLoaded", function() {

    let consent = localStorage.getItem("cookieConsent");

    if (!consent) {
        document.getElementById("cookiePopup").style.display = "block";
    }

});

// ACCEPT COOKIES
function acceptCookies() {

    localStorage.setItem("cookieConsent", "accepted");

    document.getElementById("cookiePopup").style.display = "none";

}

// REJECT OPTIONAL COOKIES
function rejectCookies() {

    localStorage.setItem("cookieConsent", "rejected");

    document.getElementById("cookiePopup").style.display = "none";

}