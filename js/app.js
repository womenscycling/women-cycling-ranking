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

// Registrar la aplicación para móviles
function registerServiceWorker() {
    if ("serviceWorker" in navigator) {
        navigator.serviceWorker.register("./service-worker.js")
            .then(() => {
                console.log("Women's Cycling está preparada como app.");
            })
            .catch(error => {
                console.error("Error al activar la app:", error);
            });
    }
}

// Iniciar página
document.addEventListener("DOMContentLoaded", function () {
    updateDate();
    registerServiceWorker();
});
