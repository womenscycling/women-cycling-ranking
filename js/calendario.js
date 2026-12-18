const fechaInicio = new Date(2026, 9, 19);
const fechaFin = new Date(2027, 9, 19);

// Aquí incorporaremos las carreras oficiales de la UCI.
const carreras = [
  {
    fecha: "2026-11-29",
    nombre: "Monaco Beking",
    pais: "Mónaco",
    categoria: "WE"
  },
  {
    fecha: "2027-01-27",
    nombre: "Surf Coast Classic - Women",
    pais: "Australia",
    categoria: "WE"
  },
  {
    fecha: "2027-01-30",
    nombre: "Cadel Evans Great Ocean Road Race - Women",
    pais: "Australia",
    categoria: "WE"
  },
  {
    fecha: "2027-02-03",
    nombre: "UAE Tour Women",
    pais: "Emiratos Árabes Unidos",
    categoria: "WE"
  },
  {
    fecha: "2027-03-07",
    nombre: "Trofeo Oro in Euro - Women's Bike Race",
    pais: "Italia",
    categoria: "WE"
  },
  {
    fecha: "2027-03-20",
    nombre: "Milano Sanremo Women",
    pais: "Italia",
    categoria: "WE"
  },
  {
    fecha: "2027-04-28",
    nombre: "Tour of the Gila Women",
    pais: "Estados Unidos",
    categoria: "WE"
  },
  {
    fecha: "2027-07-05",
    nombre: "Women's Tour of Thailand",
    pais: "Tailandia",
    categoria: "WE"
  },
  {
    fecha: "2027-07-23",
    nombre: "Tour de Pologne Women",
    pais: "Polonia",
    categoria: "WE"
  },
  {
    fecha: "2027-08-11",
    nombre: "Lloyds Tour of Britain Women",
    pais: "Reino Unido",
    categoria: "WE"
  },
  {
    fecha: "2027-08-17",
    nombre: "Egmont Cycling Race Women",
    pais: "Bélgica",
    categoria: "WE"
  },
  {
    fecha: "2027-09-19",
    nombre: "Women's Cycling Grand Prix Region Stuttgart",
    pais: "Alemania",
    categoria: "WE"
  },
  {
    fecha: "2027-09-24",
    nombre: "Vuelta Ciclista Andalucia Elite Women",
    pais: "España",
    categoria: "WE"
  },
  {
    fecha: "2027-10-05",
    nombre: "Tre Valli Varesine Women's Race",
    pais: "Italia",
    categoria: "WE"
  },
  {
    fecha: "2027-10-12",
    nombre: "Eneco Tour Women",
    pais: "Países Bajos",
    categoria: "WE"
  }
];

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
