// WOMEN'S CYCLING
// Funciones principales

// Mostrar fecha actual
function updateDate() {
    const dateElement = document.getElementById("current-date");

    if (!dateElement) return;

    const today = new Date();

    dateElement.textContent = today.toLocaleDateString("es-ES", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });
}

// Iniciar página
document.addEventListener("DOMContentLoaded", function () {
    updateDate();
});
