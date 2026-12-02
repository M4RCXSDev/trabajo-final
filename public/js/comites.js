
const API = "http://localhost:3000/api/comites";

const formulario = document.getElementById("formComite");
const cuerpoTabla = document.getElementById("cuerpoTabla");
const buscarComite = document.getElementById("buscarComite");

let listaComites = [];

// Listar comités
const listarComites = async () => {
    try {
        const respuesta = await fetch(API);
        listaComites = await respuesta.json();

        mostrarComites(listaComites);

    } catch (error) {
        alert("Error al consultar los comités");
        console.log(error);
    }
};

// Mostrar comités en la tabla
const mostrarComites = (comites) => {
    cuerpoTabla.innerHTML = "";

    comites.forEach(comite => {
        cuerpoTabla.innerHTML += `
            <tr>
                <td>${comite.id_comite}</td>
                <td>${comite.nombre}</td>
                <td>${comite.descripcion || ""}</td>
                <td>${comite.estado}</td>
            </tr>
        `;
    });
};

// Registrar comité
formulario.addEventListener("submit", async (e) => {
    e.preventDefault();

    const datos = {
        nombre: document.getElementById("nombre").value,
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
            alert("Comité registrado correctamente");
            formulario.reset();
            listarComites();
        } else {
            alert(resultado.message || "No se pudo registrar el comité");
        }

    } catch (error) {
        alert("Error al registrar el comité");
        console.log(error);
    }
});

// Buscar comité
buscarComite.addEventListener("input", () => {
    const texto = buscarComite.value.toLowerCase();

    const filtrados = listaComites.filter(comite =>
        comite.nombre.toLowerCase().includes(texto) ||
        (comite.descripcion || "").toLowerCase().includes(texto)
    );

    mostrarComites(filtrados);
});

// Cargar datos al iniciar
listarComites();
