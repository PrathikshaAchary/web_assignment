// script.js

// Run when document is ready
$(document).ready(function () {
    // Simple fade-in effect for all cards
    $(".card").hide().fadeIn(700);

    // Add a small hover effect on buttons using jQuery
    $(".btn").on("mouseenter", function () {
        $(this).css("transform", "translateY(-1px)");
    }).on("mouseleave", function () {
        $(this).css("transform", "translateY(0)");
    });

    // Set a time-based greeting text on Home page (if element exists)
    const greetingEl = document.getElementById("greeting-text");
    if (greetingEl) {
        const hour = new Date().getHours();
        let greeting;
        if (hour < 12) {
            greeting = "Good Morning! Welcome to my profile website.";
        } else if (hour < 18) {
            greeting = "Good Afternoon! Welcome to my profile website.";
        } else {
            greeting = "Good Evening! Welcome to my profile website.";
        }
        greetingEl.textContent = greeting;
    }
});
