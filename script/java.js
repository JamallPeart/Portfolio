// Select DOM elements
const requestCopyEmailBtn = document.querySelector(".request-copy-email-btn");
const lightDarkBtn = document.querySelector(".light-dark-btn");
const nav = document.querySelector("nav");
// Header Scroll
//Add scroll handleing for scroll effective
const handleHeaderOnScroll = () => { 
    if (!nav) return;

    if (window.scrollY > 10) { 
        nav.classList.add("is-scrolled");
    } else { 
        nav.classList.remove("is-scrolled");
    }
};
// Light/Dark Mode Toggle
lightDarkBtn.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");
});
// Copy Email to Clipboard
if (requestCopyEmailBtn) {
    requestCopyEmailBtn.addEventListener("click", () => {
        navigator.clipboard.writeText("tyorion15@gmail.com");
        alert("Email copied to clipboard!");
    });
}

window.addEventListener("scroll", handleHeaderOnScroll, { passive: true });
handleHeaderOnScroll();
