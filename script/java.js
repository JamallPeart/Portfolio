// Select DOM elements
const typeAnimationElement = document.querySelector(".type-animation");
const scrollRevealElements = document.querySelectorAll(".scroll-reveal");
const requestCopyEmailBtn = document.querySelector(".request-copy-email-btn");
const lightDarkBtn = document.querySelector(".light-dark-btn");
const nav = document.querySelector("nav");
const clipboardNotification = document.createElement("div");


// Type Animation
if (typeAnimationElement) {
    const text = typeAnimationElement.textContent;
    typeAnimationElement.textContent = "";
    let index = 0;
    const type = () => {
        if (index < text.length) {
            typeAnimationElement.textContent += text.charAt(index);
            index++;
            setTimeout(type, 100);
        }
    };
    type();
}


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


// Scroll Reveal
const handleScrollReveal = () => {
    scrollRevealElements.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
            el.classList.add("show");
        } else {
            el.classList.remove("show");
        }
    });
};
window.addEventListener("scroll", handleScrollReveal, { passive: true });


// Light/Dark Mode Toggle
lightDarkBtn.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");


//Save Information
localStorage.setItem("theme", document.body.classList.contains("light-mode") ? "light" : "dark");
});

//Remove Information
// localStorage.removeItem("theme"); // Uncomment this line to remove the saved theme from localStorage


//Retrieve Information
const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "light") {
        document.body.classList.add("light-mode");
    }
    if (savedTheme === "dark") {
        document.body.classList.remove("light-mode");
    }


// Copy Email to Clipboard
if (requestCopyEmailBtn) {
    requestCopyEmailBtn.addEventListener("click", () => {
        navigator.clipboard.writeText("tyorion15@gmail.com")
        .then(() => {
            clipboardNotification.classList.add("show");
            setTimeout(() => {
                clipboardNotification.classList.remove("show");
            }, 2000);
        })
        .catch(() => {
            console.error("Failed to copy email to clipboard.");
        });
        // clipboardNotification.classList.add("show");
        // setTimeout(() => {
        //     clipboardNotification.classList.remove("show");
        // }, 2000);
    });
}


// Clipboard Notification
clipboardNotification.className = "clipboard-notification";
clipboardNotification.textContent = "Email copied to clipboard!";
document.body.appendChild(clipboardNotification);

//Contact Me
const contactForm = document.querySelector("#Contact form");
if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        alert("Thank you for your message!");
        contactForm.reset();
    });
}

window.addEventListener("scroll", handleHeaderOnScroll, { passive: true });

handleHeaderOnScroll();
handleScrollReveal();
