// Show elements that require JS
document.documentElement.classList.add("js-enabled");

// Hide navbar on scroll
var prevScrollPos = window.scrollY;

// Show button to scroll to top when user scrolls down x amount
let mybutton = document.getElementById("scrolltotop");

window.onscroll = function () {
  var currentScrollPos = window.scrollY;
  // Navbar hide/show functionality
  var menuOpen = document.getElementById("mobile-menu-toggle").checked
    || (window.matchMedia("(hover: none), (max-width: 830px)").matches
      && document.getElementById("settings-menu-toggle").checked);

  // Don't hide navbar if a menu is open
  if (menuOpen) {
    document.getElementById("autohide").style.top = "0";
  }
  // Otherwise, handle normal scroll behavior
  else if (currentScrollPos > prevScrollPos && currentScrollPos > 0) {
    document.getElementById("autohide").style.top = "-55px";
  } else {
    document.getElementById("autohide").style.top = "0";
  }
  prevScrollPos = currentScrollPos;

  // Scroll to top button functionality
  if (document.body.scrollTop > 40 || document.documentElement.scrollTop > 40) {
    mybutton.style.display = "block";
  } else {
    mybutton.style.display = "none";
  }
};

// When the user clicks on the button, scroll to the top of the document
function topFunction() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Copy code to webshop
function webshopCode() {
  navigator.clipboard.writeText('IngåScouter2022');
  alert("Klistra in koden som kopierades på följande sida för att komma åt webshoppen");
}
