
const API = "http://localhost:3000/api/propuestas";
const API_CANDIDATOS = "http://localhost:3000/api/candidatos";

const formulario = document.getElementById("formPropuesta");
const cuerpoTabla = document.getElementById("cuerpoTabla");
const buscarPropuesta = document.getElementById("buscarPropuesta");
const selectCandidato = document.getElementById("id_candidato");

let listaPropuestas = [];

// Listar candidatos
const listarCandidatos = async () => {
    try {
        const respuesta = await fetch(API_CANDIDATOS);
        const candidatos = await respuesta.json();

        candidatos.forEach(candidato => {
            selectCandidato.innerHTML += `
                <option value="${candidato.id_candidato}">
                    Lista ${candidato.numero_lista} - 
                    ${candidato.apellidos} ${candidato.nombres}
                </option>
            `;
        });

    } catch (error) {
        alert("Error al cargar los candidatos");
        console.log(error);
    }
};

// Listar propuestas
const listarPropuestas = async () => {
    try {
        const respuesta = await fetch(API);
        listaPropuestas = await respuesta.json();

        mostrarPropuestas(listaPropuestas);

    } catch (error) {
        alert("Error al consultar las propuestas");
        console.log(error);
    }
};

// Mostrar propuestas
const mostrarPropuestas = (propuestas) => {
    cuerpoTabla.innerHTML = "";

    propuestas.forEach(propuesta => {
        cuerpoTabla.innerHTML += `
            <tr>
                <td>${propuesta.id_propuesta}</td>
                <td>${propuesta.apellidos || ""} ${propuesta.nombres || ""}</td>
                <td>${propuesta.numero_lista}</td>
                <td>${propuesta.numero_propuesta}</td>
                <td>${propuesta.descripcion}</td>
            </tr>
        `;
    });
};

// Registrar propuesta
formulario.addEventListener("submit", async (e) => {
    e.preventDefault();

    const datos = {
        id_candidato: Number(selectCandidato.value),
        numero_propuesta: Number(document.getElementById("numero_propuesta").value),
        descripcion: document.getElementById("descripcion").value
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
            alert("Propuesta registrada correctamente");
            formulario.reset();
            listarPropuestas();
        } else {
            alert(resultado.message || "No se pudo registrar la propuesta");
        }

    } catch (error) {
        alert("Error al registrar la propuesta");
        console.log(error);
    }
});

// Buscar propuestas
buscarPropuesta.addEventListener("input", () => {
    const texto = buscarPropuesta.value.toLowerCase();

    const filtradas = listaPropuestas.filter(propuesta => {
        const nombre = `${propuesta.apellidos || ""} ${propuesta.nombres || ""}`.toLowerCase();

        return nombre.includes(texto) ||
            propuesta.descripcion.toLowerCase().includes(texto);
    });

    mostrarPropuestas(filtradas);
});

// Cargar información
listarCandidatos();
listarPropuestas();
