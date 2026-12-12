
let redirecting = false;

window.addEventListener("scroll", function () {

    const scrollPosition = window.scrollY + window.innerHeight;
    const pageHeight = document.documentElement.scrollHeight;

    if (scrollPosition >= pageHeight - 10 && !redirecting) {

        redirecting = true;

        // Start fade out
        document.body.classList.add("fade-out");

        // Navigate to portfolio after animation
        setTimeout(() => {
            window.location.href = "pages/portfolio.html";
        }, 600);
    }
});