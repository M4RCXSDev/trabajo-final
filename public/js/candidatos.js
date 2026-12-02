
const API = "http://localhost:3000/api/candidatos";
const API_PROCESOS = "http://localhost:3000/api/procesos";
const API_TRABAJADORES = "http://localhost:3000/api/trabajadores";

const formulario = document.getElementById("formCandidato");
const cuerpoTabla = document.getElementById("cuerpoTabla");
const buscarCandidato = document.getElementById("buscarCandidato");

const selectProceso = document.getElementById("id_proceso");
const selectTrabajador = document.getElementById("id_trabajador");

let listaCandidatos = [];

// Listar procesos
const listarProcesos = async () => {
    try {
        const respuesta = await fetch(API_PROCESOS);
        const procesos = await respuesta.json();

        procesos.forEach(proceso => {
            selectProceso.innerHTML += `
                <option value="${proceso.id_proceso}">
                    ${proceso.nombre}
                </option>
            `;
        });

    } catch (error) {
        alert("Error al cargar los procesos");
        console.log(error);
    }
};

// Listar trabajadores activos
const listarTrabajadores = async () => {
    try {
        const respuesta = await fetch(API_TRABAJADORES);
        const trabajadores = await respuesta.json();

        trabajadores.forEach(trabajador => {
            if (trabajador.estado === "ACTIVO") {
                selectTrabajador.innerHTML += `
                    <option value="${trabajador.id_trabajador}">
                        ${trabajador.apellidos} ${trabajador.nombres} - ${trabajador.dni}
                    </option>
                `;
            }
        });

    } catch (error) {
        alert("Error al cargar los trabajadores");
        console.log(error);
    }
};

// Listar candidatos
const listarCandidatos = async () => {
    try {
        const respuesta = await fetch(API);
        listaCandidatos = await respuesta.json();

        mostrarCandidatos(listaCandidatos);

    } catch (error) {
        alert("Error al consultar los candidatos");
        console.log(error);
    }
};

// Mostrar candidatos
const mostrarCandidatos = (candidatos) => {
    cuerpoTabla.innerHTML = "";

    candidatos.forEach(candidato => {
        cuerpoTabla.innerHTML += `
            <tr>
                <td>${candidato.id_candidato}</td>
                <td>${candidato.proceso || candidato.nombre_proceso || candidato.id_proceso}</td>
                <td>${candidato.apellidos || ""} ${candidato.nombres || ""}</td>
                <td>${candidato.numero_lista}</td>
                <td>${candidato.slogan}</td>
            </tr>
        `;
    });
};

// Registrar candidato
formulario.addEventListener("submit", async (e) => {
    e.preventDefault();

    const idProceso = Number(selectProceso.value);

    const cantidadCandidatos = listaCandidatos.filter(candidato =>
        Number(candidato.id_proceso) === idProceso
    ).length;

    if (cantidadCandidatos >= 5) {
        alert("Este proceso ya tiene el máximo de 5 candidatos");
        return;
    }

    const datos = {
        id_proceso: idProceso,
        id_trabajador: Number(selectTrabajador.value),
        numero_lista: Number(document.getElementById("numero_lista").value),
        slogan: document.getElementById("slogan").value
    };

    try {
        const respuesta = await fetch(API, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(datos)
        });

        const resultado = await respuesta.json();

        if (respuesta.ok) {
            alert("Candidato registrado correctamente");
            formulario.reset();
            listarCandidatos();
        } else {
            alert(resultado.message || "No se pudo registrar el candidato");
        }

    } catch (error) {
        alert("Error al registrar el candidato");
        console.log(error);
    }
});

// Buscar candidatos
buscarCandidato.addEventListener("input", () => {
    const texto = buscarCandidato.value.toLowerCase();

    const filtrados = listaCandidatos.filter(candidato => {
        const nombre = `${candidato.apellidos || ""} ${candidato.nombres || ""}`.toLowerCase();
        const proceso = (candidato.proceso || candidato.nombre_proceso || "").toLowerCase();

        return nombre.includes(texto) ||
            proceso.includes(texto) ||
            String(candidato.numero_lista).includes(texto);
    });

    mostrarCandidatos(filtrados);
});

// Cargar información
listarProcesos();
listarTrabajadores();
listarCandidatos();
