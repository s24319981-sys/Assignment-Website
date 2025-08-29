// Wait until DOM loads
document.addEventListener("DOMContentLoaded", () => {

    // Demo Button Alert
    const demoBtn = document.getElementById("demoBtn");
    if (demoBtn) {
        demoBtn.addEventListener("click", () => {
            demoBtn.innerText = "Clicked!";
            demoBtn.classList.add("btn-success");
            demoBtn.classList.remove("btn-custom");
            alert("Hello! You successfully triggered JavaScript interactivity!");
        });
    }


    // Add fade-in effect when cards enter viewport
    const cards = document.querySelectorAll(".card");
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("fade-in-card");
            }
        });
    }, { threshold: 0.2 });

    cards.forEach(card => observer.observe(card));
});
