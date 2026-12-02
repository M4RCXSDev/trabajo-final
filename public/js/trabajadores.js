
// Seleccionamos los elementos
const formTrabajador = document.getElementById("formTrabajador");
const cuerpoTabla = document.getElementById("cuerpoTabla");

// Listar trabajadores
function listarTrabajadores() {

    fetch("/api/trabajadores")
        .then(respuesta => respuesta.json())
        .then(trabajadores => {

            cuerpoTabla.innerHTML = "";

            trabajadores.forEach(trabajador => {

                const fila = `
                    <tr>
                        <td>${trabajador.id_trabajador}</td>
                        <td>${trabajador.dni}</td>
                        <td>${trabajador.apellidos}</td>
                        <td>${trabajador.nombres}</td>
                        <td>${trabajador.genero}</td>
                        <td>${trabajador.fecha_nacimiento.substring(0, 10)}</td>
                        <td>${trabajador.tipo_contrato}</td>
                        <td>${trabajador.estado}</td>
                    </tr>
                `;

                cuerpoTabla.innerHTML += fila;
            });
        })
        .catch(error => {
            console.log("Error al listar trabajadores:", error);
        });
}

// Registrar trabajador
formTrabajador.addEventListener("submit", function(event) {

    event.preventDefault();

    const trabajador = {
        dni: document.getElementById("dni").value,
        apellidos: document.getElementById("apellidos").value,
        nombres: document.getElementById("nombres").value,
        genero: document.getElementById("genero").value,
        fecha_nacimiento: document.getElementById("fecha_nacimiento").value,
        tipo_contrato: document.getElementById("tipo_contrato").value
    };

    fetch("/api/trabajadores", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(trabajador)
    })
    .then(respuesta => respuesta.json())
    .then(datos => {

        alert(datos.message);

        formTrabajador.reset();

        listarTrabajadores();
    })
    .catch(error => {
        console.log("Error al registrar trabajador:", error);
        alert("No se pudo registrar el trabajador");
    });
});

// Mostrar trabajadores al abrir la página
listarTrabajadores();

// Buscar trabajadores
const buscarTrabajador = document.getElementById("buscarTrabajador");

buscarTrabajador.addEventListener("input", function() {

    const texto = buscarTrabajador.value.toLowerCase();

    fetch("/api/trabajadores")
        .then(respuesta => respuesta.json())
        .then(trabajadores => {

            const listaFiltrada = trabajadores.filter(trabajador =>
                trabajador.dni.includes(texto) ||
                trabajador.apellidos.toLowerCase().includes(texto) ||
                trabajador.nombres.toLowerCase().includes(texto)
            );

            cuerpoTabla.innerHTML = "";

            listaFiltrada.forEach(trabajador => {

                const fila = `
                    <tr>
                        <td>${trabajador.id_trabajador}</td>
                        <td>${trabajador.dni}</td>
                        <td>${trabajador.apellidos}</td>
                        <td>${trabajador.nombres}</td>
                        <td>${trabajador.genero}</td>
                        <td>${trabajador.fecha_nacimiento.substring(0, 10)}</td>
                        <td>${trabajador.tipo_contrato}</td>
                        <td>${trabajador.estado}</td>
                    </tr>
                `;

                cuerpoTabla.innerHTML += fila;
            });
        });
});
