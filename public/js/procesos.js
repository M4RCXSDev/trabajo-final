
const API = "http://localhost:3000/api/procesos";
const API_COMITES = "http://localhost:3000/api/comites";

const formulario = document.getElementById("formProceso");
const cuerpoTabla = document.getElementById("cuerpoTabla");
const buscarProceso = document.getElementById("buscarProceso");
const selectComite = document.getElementById("id_comite");

let listaProcesos = [];

// Listar comités en el formulario
const listarComites = async () => {
    try {
        const respuesta = await fetch(API_COMITES);
        const comites = await respuesta.json();

        selectComite.innerHTML = '<option value="">Seleccione un comité</option>';

        comites.forEach(comite => {
            if (comite.estado === "ACTIVO") {
                selectComite.innerHTML += `
                    <option value="${comite.id_comite}">
                        ${comite.nombre}
                    </option>
                `;
            }
        });

    } catch (error) {
        alert("Error al cargar los comités");
        console.log(error);
    }
};

// Listar procesos
const listarProcesos = async () => {
    try {
        const respuesta = await fetch(API);
        listaProcesos = await respuesta.json();

        mostrarProcesos(listaProcesos);

    } catch (error) {
        alert("Error al consultar los procesos");
        console.log(error);
    }
};

// Mostrar procesos
const mostrarProcesos = (procesos) => {
    cuerpoTabla.innerHTML = "";

    procesos.forEach(proceso => {
        cuerpoTabla.innerHTML += `
            <tr>
                <td>${proceso.id_proceso}</td>
                <td>${proceso.comite || proceso.nombre_comite || proceso.id_comite}</td>
                <td>${proceso.nombre}</td>
                <td>${proceso.objetivo}</td>
                <td>${proceso.periodo}</td>
                <td>${String(proceso.fecha_eleccion).substring(0, 10)}</td>
                <td>${proceso.hora_inicio}</td>
                <td>${proceso.hora_fin}</td>
                <td>${proceso.estado}</td>
            </tr>
        `;
    });
};

// Registrar proceso
formulario.addEventListener("submit", async (e) => {
    e.preventDefault();

    const datos = {
        id_comite: document.getElementById("id_comite").value,
        nombre: document.getElementById("nombre").value,
        objetivo: document.getElementById("objetivo").value,
        periodo: document.getElementById("periodo").value,
        fecha_eleccion: document.getElementById("fecha_eleccion").value,
        hora_inicio: document.getElementById("hora_inicio").value,
        hora_fin: document.getElementById("hora_fin").value,
        estado: document.getElementById("estado").value
    };

    if (datos.hora_inicio >= datos.hora_fin) {
        alert("La hora de inicio debe ser menor que la hora de fin");
        return;
    }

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
            alert("Proceso registrado correctamente");
            formulario.reset();
            listarProcesos();
        } else {
            alert(resultado.message || "No se pudo registrar el proceso");
        }

    } catch (error) {
        alert("Error al registrar el proceso");
        console.log(error);
    }
});

// Buscar procesos
buscarProceso.addEventListener("input", () => {
    const texto = buscarProceso.value.toLowerCase();

    const filtrados = listaProcesos.filter(proceso =>
        proceso.nombre.toLowerCase().includes(texto) ||
        proceso.periodo.toLowerCase().includes(texto)
    );

    mostrarProcesos(filtrados);
});

// Cargar datos
listarComites();
listarProcesos();
