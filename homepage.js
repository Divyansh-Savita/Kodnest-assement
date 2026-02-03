const body = document.body;
    const intention = document.getElementById("intention");
    const intensity = document.getElementById("intensity");

    intention.addEventListener("mouseenter", () => {
        body.classList.add("intention-active");
        body.classList.remove("intensity-active");
    });

    intensity.addEventListener("mouseenter", () => {
        body.classList.add("intensity-active");
        body.classList.remove("intention-active");
    });

    body.addEventListener("mouseleave", () => {
        body.classList.remove("intention-active", "intensity-active");
    });
    intensity.addEventListener("click", () => {
    window.location.href = "intensity.html";
});

    intention.addEventListener("click", () => {
    window.location.href = "intention.html";
});