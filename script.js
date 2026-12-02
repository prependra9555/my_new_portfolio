
// Welcome message
console.log("Welcome to Prependra's Portfolio!");

// Current year in footer
const footer = document.querySelector("footer p");

footer.innerHTML =
    `© ${new Date().getFullYear()} Prependra Yadav | All Rights Reserved`;
