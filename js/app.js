const equipos = {
    E01: { nombre: "Computador de escritorio", tarifa: 30000 },
    E02: { nombre: "Portátil", tarifa: 35000 },
    E03: { nombre: "Impresora", tarifa: 25000 },
    E04: { nombre: "Equipo de red", tarifa: 40000 },
    E05: { nombre: "Servidor", tarifa: 60000 }
};

const solicitudes = [];

function obtenerPrioridad(nivel) {
    if (nivel === 1 || nivel === 2) {
        return "Baja";
    } else if (nivel === 3) {
        return "Media";
    } else {
        return "Alta";
    }
}

function calcularCosto(tipo, horas, prioridad) {
    let costo = equipos[tipo].tarifa * horas;

    if (prioridad === "Alta") {
        costo = costo * 1.15;
    }

    return costo;
}

function formatoPesos(valor) {
    return valor.toLocaleString("es-CO", {
        style: "currency",
        currency: "COP",
        maximumFractionDigits: 0
    });
}

const formulario = document.getElementById("formularioSolicitud");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const codigo = document.getElementById("codigo").value.trim();
    const nombre = document.getElementById("nombreEquipo").value.trim();
    const tipo = document.getElementById("tipoEquipo").value;
    const horas = Number(document.getElementById("horas").value);
    const nivel = Number(document.getElementById("nivel").value);
    const mensaje = document.getElementById("mensaje");

    if (codigo === "" || nombre === "" || tipo === "" ||
        isNaN(horas) || horas <= 0 || horas % 1 !== 0) {
        mensaje.textContent = "Completa los campos. Las horas deben ser un número entero mayor que cero.";
        return;
    }

    if (isNaN(nivel) || nivel < 1 || nivel > 5 || nivel % 1 !== 0) {
        mensaje.textContent = "El nivel de impacto debe ser un número entero entre 1 y 5.";
        return;
    }

    const duplicada = solicitudes.find(function(solicitud) {
        return solicitud.codigo.toLowerCase() === codigo.toLowerCase();
    });

    if (duplicada) {
        mensaje.textContent = "Ese código ya está registrado.";
        mensaje.style.color = "red";
        return;
    }

    const prioridad = obtenerPrioridad(nivel);
    const costo = calcularCosto(tipo, horas, prioridad);

    const solicitud = {
        codigo: codigo,
        nombre: nombre,
        tipo: tipo,
        horas: horas,
        nivel: nivel,
        prioridad: prioridad,
        costo: costo
    };

    solicitudes.push(solicitud);

    mensaje.textContent = "Solicitud registrada correctamente.";
    mensaje.style.color = "green";

    formulario.reset();

    mostrarSolicitudes();
    mostrarEquipos();
    actualizarResumen();
});

function mostrarSolicitudes() {
    const tabla = document.getElementById("tablaSolicitudes");
    const filtro = document.getElementById("filtroPrioridad").value;

    tabla.innerHTML = "";

    let registrosFiltrados = solicitudes;

    if (filtro !== "todas") {
        registrosFiltrados = solicitudes.filter(function(solicitud) {
            return solicitud.prioridad === filtro;
        });
    }

    for (let i = 0; i < registrosFiltrados.length; i++) {
        const solicitud = registrosFiltrados[i];
        const fila = document.createElement("tr");

        fila.innerHTML = `
            <td>${solicitud.codigo}</td>
            <td>${solicitud.nombre}</td>
            <td>${equipos[solicitud.tipo].nombre}</td>
            <td>${solicitud.horas}</td>
            <td>${solicitud.prioridad}</td>
            <td>${formatoPesos(solicitud.costo)}</td>
        `;

        tabla.appendChild(fila);
    }
}

document.getElementById("filtroPrioridad").addEventListener("change", function() {
    mostrarSolicitudes();
});

document.getElementById("btnBuscar").addEventListener("click", function() {
    const codigo = document.getElementById("buscarCodigo").value.trim();
    const resultado = document.getElementById("resultadoBusqueda");

    if (codigo === "") {
        resultado.textContent = "Escribe un código para buscar.";
        return;
    }

    const encontrada = solicitudes.find(function(solicitud) {
        return solicitud.codigo.toLowerCase() === codigo.toLowerCase();
    });

    if (!encontrada) {
        resultado.textContent = "No se encontró esa solicitud.";
        return;
    }

    resultado.textContent = `Encontrada: ${encontrada.codigo} | Equipo: ${encontrada.nombre} | Tipo: ${equipos[encontrada.tipo].nombre} | Horas: ${encontrada.horas} | Nivel: ${encontrada.nivel} | Prioridad: ${encontrada.prioridad} | Costo: ${formatoPesos(encontrada.costo)}`;
});

function mostrarEquipos() {
    const lista = document.getElementById("listaEquipos");
    lista.innerHTML = "";

    const nombresEquipos = solicitudes.map(function(solicitud) {
        return solicitud.nombre;
    });

    if (nombresEquipos.length === 0) {
        return;
    }

    const ul = document.createElement("ul");

    for (let i = 0; i < nombresEquipos.length; i++) {
        const li = document.createElement("li");

        li.textContent = nombresEquipos[i];

        ul.appendChild(li);
    }

    lista.appendChild(ul);
}

function actualizarResumen() {
    let altas = 0;
    let horas = 0;
    let costo = 0;

    for (let i = 0; i < solicitudes.length; i++) {
        if (solicitudes[i].prioridad === "Alta") {
            altas++;
        }

        horas = horas + solicitudes[i].horas;
        costo = costo + solicitudes[i].costo;
    }

    document.getElementById("totalSolicitudes").textContent = solicitudes.length;
    document.getElementById("solicitudesAltas").textContent = altas;
    document.getElementById("totalHoras").textContent = horas;
    document.getElementById("costoTotal").textContent = formatoPesos(costo);
}

document.getElementById("btnLimpiar").addEventListener("click", function() {
    solicitudes.length = 0;

    mostrarSolicitudes();
    mostrarEquipos();
    actualizarResumen();

    document.getElementById("buscarCodigo").value = "";
    document.getElementById("filtroPrioridad").value = "todas";
    document.getElementById("resultadoBusqueda").textContent = "";
    document.getElementById("mensaje").textContent = "Se eliminaron todos los registros.";
    document.getElementById("mensaje").style.color = "green";
});
