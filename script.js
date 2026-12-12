
function openTab(tabName, button) {

    // Hide all tab sections
    const sections = document.querySelectorAll(".tab-content");

    sections.forEach(section => {
        section.classList.remove("active");
    });

    // Remove active styling from buttons
    const buttons = document.querySelectorAll(".tab-btn");

    buttons.forEach(btn => {
        btn.classList.remove("active");
    });

    // Display selected section
    document.getElementById(tabName).classList.add("active");

    // Highlight selected button
    button.classList.add("active");
}
