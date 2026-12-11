let redirecting = false;

window.addEventListener("scroll", function () {
    const scrollPosition = window.scrollY + window.innerHeight;
    const pageHeight = document.documentElement.scrollHeight;

    if (scrollPosition >= pageHeight + 150 && !redirecting) {
        window.location.href = "pages/portfolio.html";
    }
});