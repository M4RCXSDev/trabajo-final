
const API = "http://localhost:3000/api/votaciones";
const API_PROCESOS = "http://localhost:3000/api/procesos";
const API_CANDIDATOS = "http://localhost:3000/api/candidatos";

const formulario = document.getElementById("formVotacion");
const selectProceso = document.getElementById("id_proceso");
const selectCandidato = document.getElementById("id_candidato");

// Listar procesos
const listarProcesos = async () => {
    try {
        const respuesta = await fetch(API_PROCESOS);
        const procesos = await respuesta.json();

        procesos.forEach(proceso => {
            selectProceso.innerHTML += `
                <option value="${proceso.id_proceso}">
                    ${proceso.nombre} - ${proceso.estado}
                </option>
            `;
        });

    } catch (error) {
        alert("Error al cargar los procesos");
        console.log(error);
    }
};

// Listar candidatos según el proceso
const listarCandidatos = async () => {
    selectCandidato.innerHTML = `
        <option value="">Seleccione un candidato</option>
    `;

    if (!selectProceso.value) {
        return;
    }

    try {
        const respuesta = await fetch(API_CANDIDATOS);
        const candidatos = await respuesta.json();

        candidatos.forEach(candidato => {
            if (Number(candidato.id_proceso) === Number(selectProceso.value)) {
                selectCandidato.innerHTML += `
                    <option value="${candidato.id_candidato}">
                        Lista ${candidato.numero_lista} -
                        ${candidato.apellidos || ""} ${candidato.nombres || ""}
                    </option>
                `;
            }
        });

    } catch (error) {
        alert("Error al cargar los candidatos");
        console.log(error);
    }
};

// Cambiar candidatos al seleccionar proceso
selectProceso.addEventListener("change", listarCandidatos);

// Registrar voto
formulario.addEventListener("submit", async (e) => {
    e.preventDefault();

    const datos = {
        dni: document.getElementById("dni").value,
        id_proceso: Number(selectProceso.value),
        id_candidato: Number(selectCandidato.value)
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
            alert("Voto registrado correctamente");
            formulario.reset();
            selectCandidato.innerHTML = `
                <option value="">Seleccione un candidato</option>
            `;
        } else {
            alert(resultado.message || "No se pudo registrar el voto");
        }

    } catch (error) {
        alert("Error al registrar el voto");
        console.log(error);
    }
});

// Cargar procesos
listarProcesos();
