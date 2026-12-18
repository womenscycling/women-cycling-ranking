const fechaInicio = new Date(2026, 9, 19);
const fechaFin = new Date(2027, 9, 19);

// Aquí incorporaremos las carreras oficiales de la UCI.
const carreras = [];

const calendario = document.getElementById("calendar");

function mostrarCalendario() {
  calendario.innerHTML = "";

  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);

  let mes = new Date(
    fechaInicio.getFullYear(),
    fechaInicio.getMonth(),
    1
  );

  while (mes <= fechaFin) {
    const anio = mes.getFullYear();
    const numeroMes = mes.getMonth();

    const tituloMes = mes.toLocaleDateString("es-ES", {
      month: "long",
      year: "numeric"
    });

    const seccion = document.createElement("section");
    seccion.className = "calendar-month";

    const titulo = document.createElement("h3");
    titulo.textContent = tituloMes.toUpperCase();
    seccion.appendChild(titulo);

    const carrerasMes = carreras.filter(carrera => {
      const fecha = new Date(carrera.fecha + "T00:00:00");

      return (
        fecha.getFullYear() === anio &&
        fecha.getMonth() === numeroMes &&
        fecha >= fechaInicio &&
        fecha <= fechaFin
      );
    });

    carrerasMes.sort((a, b) =>
      a.fecha.localeCompare(b.fecha)
    );

    if (carrerasMes.length === 0) {
      const mensaje = document.createElement("p");
      mensaje.className = "calendar-empty";
      mensaje.textContent = "Carreras pendientes de incorporar.";
      seccion.appendChild(mensaje);
    }

    carrerasMes.forEach(carrera => {
      const fecha = new Date(carrera.fecha + "T00:00:00");
      const finalizada = fecha < hoy;

      const tarjeta = document.createElement("div");
      tarjeta.className = "calendar-race";

      tarjeta.innerHTML = `
        <div class="race-date">
          ${fecha.toLocaleDateString("es-ES", {
            day: "2-digit",
            month: "short"
          })}
        </div>
        <div class="race-info">
          <strong>${carrera.nombre}</strong>
          <span>${carrera.pais || ""} · ${carrera.categoria || ""}</span>
        </div>
        <span class="race-status ${finalizada ? "finished" : "upcoming"}">
          ${finalizada ? "FINALIZADA" : "PRÓXIMA"}
        </span>
      `;

      seccion.appendChild(tarjeta);
    });

    calendario.appendChild(seccion);

    mes.setMonth(mes.getMonth() + 1);
  }
}

mostrarCalendario();
