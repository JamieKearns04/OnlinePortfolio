
// =========================================
// 1. RESULTS SWITCHER
// =========================================

function showResults(year) {
    document.getElementById("year1Results").classList.add("d-none");
    document.getElementById("year2Results").classList.add("d-none");
    document.getElementById("year3Results").classList.add("d-none");

    document.getElementById("year1Button").classList.remove("active");
    document.getElementById("year2Button").classList.remove("active");
    document.getElementById("year3Button").classList.remove("active");

    document.getElementById(`year${year}Results`).classList.remove("d-none");
    document.getElementById(`year${year}Button`).classList.add("active");
}


// =========================================
// 2. AUTOMATIC FOOTER YEAR
// =========================================

document.addEventListener("DOMContentLoaded", function () {

    const yearElement = document.getElementById("currentYear");

    if (yearElement) {

        yearElement.textContent = new Date().getFullYear();

    }

});