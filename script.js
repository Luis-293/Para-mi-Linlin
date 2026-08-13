/* ========================= */
/* CONTADOR */
/* ========================= */

const fechaInicio = new Date(
    "2026-05-13T00:00:00"
);


function actualizarContador() {

    const ahora = new Date();

    const diferencia =
        ahora - fechaInicio;


    const dias =
        Math.floor(
            diferencia /
            (1000 * 60 * 60 * 24)
        );


    const horas =
        Math.floor(
            (diferencia /
            (1000 * 60 * 60)) % 24
        );


    const minutos =
        Math.floor(
            (diferencia /
            (1000 * 60)) % 60
        );


    const segundos =
        Math.floor(
            (diferencia /
            1000) % 60
        );


    document.getElementById("dias")
        .textContent = dias;


    document.getElementById("horas")
        .textContent = horas;


    document.getElementById("minutos")
        .textContent = minutos;


    document.getElementById("segundos")
        .textContent = segundos;
}


/* Actualizar inmediatamente */

actualizarContador();


/* Actualizar cada segundo */

setInterval(
    actualizarContador,
    1000
);


/* ========================= */
/* CAMBIAR DE PANTALLA */
/* ========================= */

function mostrarSeccion(id) {

    document.getElementById("inicio").style.display = "none";

    document.getElementById("recuerdos").style.display = "none";

    document.getElementById("extranes").style.display = "none";

    document.getElementById("carta").style.display = "none";

    document.getElementById(id).style.display = "flex";
}
function mostrarMensaje() {

    const mensajes = [
        "Aunque no esté contigo en este momento, siempre estás en mis pensamientos. ❤️",
        "Cierra los ojos, sonríe y recuerda que hay alguien que te ama muchísimo.",
        "Ojalá pudiera darte un abrazo ahora mismo. Mientras tanto, guarda y abraza este mensaje. ❤️",
        "No importa qué tan lejos estemos, siempre habrá un pedacito de mí contigo. 💗",
        "Tambien te extraño amor. Y cada segundo que pasa es uno menos para poder verte. ❤️",
        "Hay encuentros que parecen escritos antes de suceder. 💗",
        "Si la vida es un instante, quiero vivirlo contigo. ❤️",
        'El tiempo pasa, pero algunos momentos se quedan; tú eres uno de ellos. ❤️',
    ];

    const mensaje =
        mensajes[Math.floor(Math.random() * mensajes.length)];

    document.getElementById("mensajeExtra").textContent = mensaje;
}
function abrirCarta() {

    const carta =
        document.querySelector(".carta-contenedor");

    carta.classList.add("carta-abierta");
}