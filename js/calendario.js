// ==========================================
// WOMEN'S CYCLING - CALENDARIO UCI
// Datos obtenidos de Google Sheets
// ==========================================

const URL_GOOGLE_SHEETS =
"https://docs.google.com/spreadsheets/d/e/2PACX-1vTz-eSCR_XmyBYjmEpsNiath6eEvB9sYDMug1rzCvVbg-LAWj_dLx93CLT79BC6V3SF9z39Hw07WNiM/pub?gid=0&single=true&output=csv";

const fechaInicio = new Date(2026, 9, 19);
const fechaFin = new Date(2027, 9, 19);

const calendario = document.getElementById("calendar");

// Leer CSV respetando comas y comillas
function leerCSV(texto) {
    const filas = [];
    let fila = [];
    let valor = "";
    let comillas = false;

    for (let i = 0; i < texto.length; i++) {
        const caracter = texto[i];

        if (caracter === '"') {
            if (comillas && texto[i + 1] === '"') {
                valor += '"';
                i++;
            } else {
                comillas = !comillas;
            }
        } else if (caracter === "," && !comillas) {
            fila.push(valor.trim());
            valor = "";
        } else if (
            (caracter === "\n" || caracter === "\r") &&
            !comillas
        ) {
            if (caracter === "\r" && texto[i + 1] === "\n") i++;

            fila.push(valor.trim());

            if (fila.some(celda => celda !== "")) {
                filas.push(fila);
            }

            fila = [];
            valor = "";
        } else {
            valor += caracter;
        }
    }

    if (valor !== "" || fila.length > 0) {
        fila.push(valor.trim());
        filas.push(fila);
    }

    return filas;
}

// Convertir fechas de Google Sheets
function convertirFecha(valor) {
    if (!valor) return null;

    const partes = valor.trim().split(/[/-]/);

    if (partes.length === 3) {
        // Formato año/mes/día
        if (partes[0].length === 4) {
            return new Date(
                Number(partes[0]),
                Number(partes[1]) - 1,
                Number(partes[2])
            );
        }

        // Formato mes/día/año
        return new Date(
            Number(partes[2]),
            Number(partes[0]) - 1,
            Number(partes[1])
        );
    }

    return null;
}

function normalizar(texto) {
    return texto
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim()
        .toLowerCase();
}

// Obtener carreras
async function cargarCarreras() {
    calendario.innerHTML = "<p>Cargando carreras de la UCI...</p>";

    try {
        const respuesta = await fetch(URL_GOOGLE_SHEETS);

        if (!respuesta.ok) {
            throw new Error("No se pudo acceder a Google Sheets.");
        }

        const texto = await respuesta.text();
        console.log(texto);
        const filas = leerCSV(texto);

        if (filas.length < 2) {
            throw new Error("La hoja no contiene carreras.");
        }

        const encabezados = filas[0].map(normalizar);

        const columna = nombre => encabezados.indexOf(normalizar(nombre));

        const iInicio = columna("Fecha inicio");
        const iFin = columna("Fecha fin");
        const iNombre = columna("Nombre de la carrera");
        const iPais = columna("País");
        const iCategoria = columna("Categoría");
        const iDisciplina = columna("Disciplina");

        if ([iInicio, iFin, iNombre, iPais, iCategoria]
            .some(i => i === -1)) {
            throw new Error("Revisa los encabezados de Google Sheets.");
        }

        const carreras = filas.slice(1).map(fila => ({
            fecha: convertirFecha(fila[iInicio]),
            fechaFin: convertirFecha(fila[iFin]) ||
                      convertirFecha(fila[iInicio]),
            nombre: fila[iNombre] || "",
            pais: fila[iPais] || "",
            categoria: fila[iCategoria] || "",
            disciplina: iDisciplina >= 0 ? fila[iDisciplina] || "" : ""
        })).filter(carrera =>
            carrera.fecha &&
            carrera.fechaFin &&
            carrera.nombre &&
            carrera.fecha <= carrera.fechaFin
        );

        mostrarCalendario(carreras);

    } catch (error) {
        console.error(error);
        calendario.innerHTML =
            "<p class='calendar-empty'>No se ha podido cargar el calendario. Comprueba la conexión con Google Sheets.</p>";
    }
}

// Mostrar calendario
function mostrarCalendario(carreras) {
    calendario.innerHTML = "";

    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);

    const carrerasPeriodo = carreras.filter(carrera =>
        carrera.fecha <= fechaFin &&
        carrera.fechaFin >= fechaInicio
    );

    if (carrerasPeriodo.length === 0) {
        calendario.innerHTML =
            "<p class='calendar-empty'>No hay carreras en este periodo.</p>";
        return;
    }

    let mes = new Date(
        fechaInicio.getFullYear(),
        fechaInicio.getMonth(),
        1
    );

    while (mes <= fechaFin) {
        const anio = mes.getFullYear();
        const numeroMes = mes.getMonth();

        const seccion = document.createElement("section");
        seccion.className = "calendar-month";

        const titulo = document.createElement("h3");
        titulo.textContent = mes.toLocaleDateString("es-ES", {
            month: "long",
            year: "numeric"
        }).toUpperCase();

        seccion.appendChild(titulo);

        const carrerasMes = carrerasPeriodo
            .filter(carrera =>
                carrera.fecha.getFullYear() === anio &&
                carrera.fecha.getMonth() === numeroMes
            )
            .sort((a, b) => a.fecha - b.fecha);

        if (carrerasMes.length === 0) {
            const mensaje = document.createElement("p");
            mensaje.className = "calendar-empty";
            mensaje.textContent = "Sin carreras registradas.";
            seccion.appendChild(mensaje);
        }

        carrerasMes.forEach(carrera => {
            const tarjeta = document.createElement("div");
            tarjeta.className = "calendar-race";

            let estado = "upcoming";
            let textoEstado = "PRÓXIMA";

            if (carrera.fechaFin < hoy) {
                estado = "finished";
                textoEstado = "FINALIZADA";
            } else if (carrera.fecha <= hoy) {
                estado = "ongoing";
                textoEstado = "EN CURSO";
            }

            const fechaTexto = fecha =>
    fecha.toLocaleDateString("es-ES", {
        day: "2-digit"
    });

            const rango = carrera.fecha.getTime() ===
                          carrera.fechaFin.getTime()
                ? fechaTexto(carrera.fecha)
                : fechaTexto(carrera.fecha) +
                  " - " + fechaTexto(carrera.fechaFin);

            const fecha = document.createElement("div");
            fecha.className = "race-date";
            fecha.textContent = rango;

            const info = document.createElement("div");
            info.className = "race-info";

            const nombre = document.createElement("strong");
            nombre.textContent = carrera.nombre;

           const pais = document.createElement("span");
pais.textContent = carrera.pais;

const categoria = document.createElement("span");
categoria.className = "race-category";
categoria.textContent = carrera.categoria;

info.appendChild(nombre);

const detalles = document.createElement("span");
detalles.textContent = [carrera.pais, carrera.categoria]
    .filter(Boolean)
    .join("   ");

info.appendChild(detalles);

            const estadoElemento = document.createElement("span");
            estadoElemento.className = "race-status " + estado;
            estadoElemento.textContent = textoEstado;

            tarjeta.appendChild(fecha);
            tarjeta.appendChild(info);
            tarjeta.appendChild(estadoElemento);

            seccion.appendChild(tarjeta);
        });

        calendario.appendChild(seccion);

        mes.setMonth(mes.getMonth() + 1);
    }
}

cargarCarreras();
