// =====================================
// ACTUALIZAR AÑO
// =====================================

const year = document.getElementById("current-year");

if (year) {
    year.textContent = new Date().getFullYear();
}


// =====================================
// NAVEGACIÓN ENTRE SECCIONES
// =====================================

const navigationLinks = document.querySelectorAll("[data-section]");
const sections = document.querySelectorAll(".page-section");

function mostrarSeccion(id) {

    // Ocultar todas las secciones
    sections.forEach(section => {
        section.classList.remove("active");
    });

    // Mostrar sección seleccionada
    const selectedSection = document.getElementById(id);

    if (selectedSection) {
        selectedSection.classList.add("active");
    }

    // Actualizar menú activo
    navigationLinks.forEach(link => {

        link.classList.toggle(
            "active",
            link.dataset.section === id
        );

    });

    // Volver al inicio de la ventana
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    // Actualizar dirección del navegador
    history.replaceState(null, "", "#" + id);
}


// Detectar clics en el menú
navigationLinks.forEach(link => {

    link.addEventListener("click", function(event) {

        event.preventDefault();

        mostrarSeccion(this.dataset.section);

    });

});


// =====================================
// CARGAR SECCIÓN INICIAL
// =====================================

const seccionInicial = window.location.hash.replace("#", "");

const seccionesPermitidas = [
    "inicio",
    "sobre-mi",
    "unidades",
    "certificados"
];

if (seccionesPermitidas.includes(seccionInicial)) {
    mostrarSeccion(seccionInicial);
} else {
    mostrarSeccion("inicio");
}


// =====================================
// MENSAJE EN CONSOLA
// =====================================

console.log("Portafolio de Juan Pablo cargado correctamente.");