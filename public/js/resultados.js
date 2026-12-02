
const API_PROCESOS = "http://localhost:3000/api/procesos";
const API_RESULTADOS = "http://localhost:3000/api/resultados";

const formulario = document.getElementById("formResultados");
const selectProceso = document.getElementById("id_proceso");
const cuerpoTabla = document.getElementById("cuerpoTabla");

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

// Consultar resultados
const consultarResultados = async (idProceso) => {
    try {
        const respuesta = await fetch(`${API_RESULTADOS}/${idProceso}`);
        const resultados = await respuesta.json();

        if (!respuesta.ok) {
            alert(resultados.message || "Error al consultar los resultados");
            return;
        }

        mostrarResultados(resultados);

    } catch (error) {
        alert("Error al consultar los resultados");
        console.log(error);
    }
};

// Mostrar resultados
const mostrarResultados = (resultados) => {
    cuerpoTabla.innerHTML = "";

    if (resultados.length === 0) {
        cuerpoTabla.innerHTML = `
            <tr>
                <td colspan="4" class="text-center">
                    No hay candidatos registrados en este proceso.
                </td>
            </tr>
        `;
        return;
    }

    resultados.forEach(resultado => {
        cuerpoTabla.innerHTML += `
            <tr>
                <td>${resultado.proceso}</td>
                <td>${resultado.nombres} ${resultado.apellidos}</td>
                <td>${resultado.numero_lista}</td>
                <td>${resultado.total_votos}</td>
            </tr>
        `;
    });
};

// Enviar formulario
formulario.addEventListener("submit", (e) => {
    e.preventDefault();

    const idProceso = selectProceso.value;

    consultarResultados(idProceso);
});

// Cargar procesos
listarProcesos();
