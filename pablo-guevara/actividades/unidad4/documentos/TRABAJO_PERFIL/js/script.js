// 1. CAMBIAR CONTENIDO
let nombre = document.getElementById("nombre");

if (nombre) {
    nombre.textContent = "Juan Pablo Guevara Pinto";
}


// 2. MOSTRAR Y OCULTAR CONTACTO
let boton = document.getElementById("btnContacto");

if (boton) {
    boton.addEventListener("click", function() {

        let contacto = document.getElementById("contacto");

        if (contacto.innerHTML === "") {

            contacto.innerHTML = `
                <div class="dato mt-3 p-4" style="color: #10243a;">

                    <h4 class="text-center mb-4">Mis Datos:</h4>

                    <div class="mb-4">
                        <h5 style="color: #008cba;">TELÉFONO</h5>
                        <a href="tel:+59164537409"
                           style="color: #10243a; font-size: 20px;">
                            +591 64537409
                        </a>
                    </div>

                    <div>
                        <h5 style="color: #008cba;">CORREO ELECTRÓNICO</h5>
                        <a href="mailto:guevarapintojuanpx@gmil.com"
                           style="color: #10243a; font-size: 18px;">
                            guevarapintojuanpx@gmil.com
                        </a>
                    </div>

                </div>
            `;

            boton.textContent = "Ocultar contacto";

        } else {

            contacto.innerHTML = "";
            boton.textContent = "Mostrar contacto";

        }

    });
}

// 3. MODIFICAR ATRIBUTOS
let cambiarFoto = document.getElementById("cambiarFoto");

if (cambiarFoto) {
    cambiarFoto.addEventListener("click", function() {

        let foto = document.getElementById("fotoPerfil");

        foto.setAttribute("alt", "Retrato personal de Juan Pablo Guevara");

        foto.setAttribute("title", "Fotografía de Juan Pablo");

    });
}


// 4. MODIFICAR ESTILOS
let btnResaltar = document.getElementById("btnResaltar");

if (btnResaltar) {
    btnResaltar.onclick = function() {

        let tarjetas = document.querySelectorAll(".card");

        tarjetas.forEach(function(tarjeta) {
            tarjeta.style.backgroundColor = "#d4f4fa";
            tarjeta.style.border = "2px solid #36c5df";
        });

    };
}


// 5. AGREGAR Y QUITAR CLASES
let tarjetas = document.querySelectorAll(".card");

tarjetas.forEach(function(tarjeta) {

    tarjeta.addEventListener("click", function() {
        tarjeta.classList.toggle("resaltado");
    });

});


// 6. CREAR Y ELIMINAR ELEMENTOS
let formulario = document.getElementById("formContacto");

if (formulario) {

    formulario.addEventListener("submit", function(event) {

        event.preventDefault();

        let nombre = document.getElementById("nombreContacto").value;

        let resultado = document.getElementById("resultadoContacto");

        let mensaje = document.createElement("p");

        mensaje.textContent = "Gracias por tu mensaje, " + nombre + ".";

        resultado.innerHTML = "";

        resultado.appendChild(mensaje);

        let eliminar = document.createElement("button");

        eliminar.textContent = "Eliminar mensaje";
        eliminar.className = "btn btn-danger mt-2";

        eliminar.addEventListener("click", function() {
            mensaje.remove();
            eliminar.remove();
        });

        resultado.appendChild(eliminar);

        formulario.reset();

    });

}


// 7. EVENTO onclick
let referencia = document.getElementById("btnReferencia");

if (referencia) {

    referencia.onclick = function() {

        document.getElementById("avisoReferencia").textContent =
            "Gracias por visitar mi portafolio. Estoy en constante aprendizaje y desarrollo de nuevas habilidades en el área de Ingeniería de Sistemas.";

    };

}