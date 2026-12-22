
// ===== MASCOT EYE TRACKING =====

const mascotEyes = document.querySelectorAll("#mascot .eye span");

document.addEventListener("mousemove", (event) => {

    mascotEyes.forEach((pupil) => {

        const eye = pupil.parentElement;
        const rect = eye.getBoundingClientRect();

        // Find the centre of each eye
        const eyeX = rect.left + rect.width / 2;
        const eyeY = rect.top + rect.height / 2;

        // Direction towards the mouse
        const dx = event.clientX - eyeX;
        const dy = event.clientY - eyeY;

        const angle = Math.atan2(dy, dx);

        // Limit pupil movement
        const distance = Math.min(
            Math.hypot(dx, dy) / 25,
            3.5
        );

        const moveX = Math.cos(angle) * distance;
        const moveY = Math.sin(angle) * distance;

        pupil.style.transform =
            `translate(${moveX}px, ${moveY}px)`;
    });

});

// ===== MASCOT EMOTIONS =====

const mascot = document.getElementById("mascot");

const reactions = [
    { button: "playBtn", emotion: "nervous" },
    { button: "levelsBtn", emotion: "confused" },
    { button: "settingsBtn", emotion: "annoyed" }
];

reactions.forEach(({ button, emotion }) => {
    const element = document.getElementById(button);

    element.addEventListener("mouseenter", () => {
        mascot.classList.remove(
            "nervous",
            "confused",
            "annoyed"
        );

        mascot.classList.add(emotion);
    });

    element.addEventListener("mouseleave", () => {
        mascot.classList.remove(emotion);
    });
});
