
/* ==========================================
   AVENTURA DE DERIVADAS
   SISTEMA PRINCIPAL DEL JUEGO
========================================== */

// VARIABLES GENERALES

let nivelActual = 1;
let ejercicioActual = 0;

let puntos = 0;
let vidas = 3;

let nivelesDesbloqueados = 1;

let ejerciciosNivel = [];

const TOTAL_EJERCICIOS = 3;


/* ==========================================
   BANCO DE EJERCICIOS
========================================== */


const bancoEjercicios = {

    // ==================================
    // NIVEL 1: DERIVADAS PARCIALES
    // ==================================

    1: [

        {
            pregunta: "f(x,y,z) = x²y³ + 4xz² - 5yz. Calcula ∂f/∂x",

            correcta: "2xy³ + 4z²",

            opciones: [
                "2xy³ + 4z²",
                "3x²y² - 5z",
                "8xz - 5y",
                "2xy³ + 4xz"
            ],

            arbol: `
                <div class="nodo">f(x,y,z)</div>
                ↓
                <div class="nodo">Derivar respecto a x</div>
                ↓
                <div class="nodo">x²y³ → 2xy³</div>
                <div class="nodo">4xz² → 4z²</div>
                <div class="nodo">-5yz → 0</div>
                ↓
                <div class="nodo">2xy³ + 4z²</div>
            `,

            explicacion: "Derivamos respecto a x. Las variables y y z se consideran constantes."
        },

        {
            pregunta: "f(x,y,z) = 3x³y - 2y²z + 7xz. Calcula ∂f/∂y",

            correcta: "3x³ - 4yz",

            opciones: [
                "3x³ - 4yz",
                "9x²y + 7z",
                "-2y² + 7x",
                "3x² - 4z"
            ],

            arbol: `
                <div class="nodo">f(x,y,z)</div>
                ↓
                <div class="nodo">Derivar respecto a y</div>
                ↓
                <div class="nodo">3x³y → 3x³</div>
                <div class="nodo">-2y²z → -4yz</div>
                <div class="nodo">7xz → 0</div>
                ↓
                <div class="nodo">3x³ - 4yz</div>
            `,

            explicacion: "Al derivar respecto a y, x y z son constantes."
        },

        {
            pregunta: "f(x,y,z) = 5xy²z³ - x²z + 6y. Calcula ∂f/∂z",

            correcta: "15xy²z² - x²",

            opciones: [
                "15xy²z² - x²",
                "5y²z³ - 2xz",
                "10xyz³ + 6",
                "15xy²z³ - x²"
            ],

            arbol: `
                <div class="nodo">f(x,y,z)</div>
                ↓
                <div class="nodo">Derivar respecto a z</div>
                ↓
                <div class="nodo">5xy²z³ → 15xy²z²</div>
                <div class="nodo">-x²z → -x²</div>
                <div class="nodo">6y → 0</div>
                ↓
                <div class="nodo">15xy²z² - x²</div>
            `,

            explicacion: "Aplicamos la regla de la potencia respecto a z."
        },

        {
            pregunta: "f(x,y,z) = x² + 3y² + 2z². Calcula ∂f/∂y",

            correcta: "6y",

            opciones: [
                "6y",
                "2x",
                "4z",
                "2x + 6y + 4z"
            ],

            arbol: `
                <div class="nodo">f(x,y,z)</div>
                ↓
                <div class="nodo">Derivar respecto a y</div>
                ↓
                <div class="nodo">x² → 0</div>
                <div class="nodo">3y² → 6y</div>
                <div class="nodo">2z² → 0</div>
                ↓
                <div class="nodo">6y</div>
            `,

            explicacion: "Solamente derivamos el término que contiene y."
        }

    ],


    // ==================================
    // NIVEL 2: FUNCIONES MULTIVARIABLES
    // ==================================

    2: [

        {
            pregunta: "f(x,y,z) = 2x²y + 3yz² - xz. Calcula ∂f/∂x",

            correcta: "4xy - z",

            opciones: [
                "4xy - z",
                "2x² + 3z²",
                "6yz - x",
                "4xy + z"
            ],

            arbol: `
                <div class="nodo">f(x,y,z)</div>
                ↓
                <div class="nodo">Derivar respecto a x</div>
                ↓
                <div class="nodo">2x²y → 4xy</div>
                <div class="nodo">3yz² → 0</div>
                <div class="nodo">-xz → -z</div>
                ↓
                <div class="nodo">4xy - z</div>
            `,

            explicacion: "Derivamos cada término respecto a x."
        },

        {
            pregunta: "f(x,y,z) = x³y²z + 4y² - 7xz. Calcula ∂f/∂y",

            correcta: "2x³yz + 8y",

            opciones: [
                "2x³yz + 8y",
                "3x²y²z - 7z",
                "x³z + 8y",
                "2x³y² + 4y"
            ],

            arbol: `
                <div class="nodo">f(x,y,z)</div>
                ↓
                <div class="nodo">Derivar respecto a y</div>
                ↓
                <div class="nodo">x³y²z → 2x³yz</div>
                <div class="nodo">4y² → 8y</div>
                <div class="nodo">-7xz → 0</div>
                ↓
                <div class="nodo">2x³yz + 8y</div>
            `,

            explicacion: "Aplicamos la regla de la potencia a los términos que contienen y."
        },

        {
            pregunta: "f(x,y,z) = 4xyz² - 3x²y + z³. Calcula ∂f/∂z",

            correcta: "8xyz + 3z²",

            opciones: [
                "8xyz + 3z²",
                "4yz² - 6xy",
                "4xz + 3z²",
                "8xyz - 3z²"
            ],

            arbol: `
                <div class="nodo">f(x,y,z)</div>
                ↓
                <div class="nodo">Derivar respecto a z</div>
                ↓
                <div class="nodo">4xyz² → 8xyz</div>
                <div class="nodo">-3x²y → 0</div>
                <div class="nodo">z³ → 3z²</div>
                ↓
                <div class="nodo">8xyz + 3z²</div>
            `,

            explicacion: "Las variables x e y se consideran constantes."
        },

        {
            pregunta: "f(x,y,z) = 2xy³z² - 4yz + x. Calcula ∂f/∂y",

            correcta: "6xy²z² - 4z",

            opciones: [
                "6xy²z² - 4z",
                "2y³z² + 1",
                "6xy²z - 4y",
                "6xyz² - 4z"
            ],

            arbol: `
                <div class="nodo">f(x,y,z)</div>
                ↓
                <div class="nodo">Derivar respecto a y</div>
                ↓
                <div class="nodo">2xy³z² → 6xy²z²</div>
                <div class="nodo">-4yz → -4z</div>
                <div class="nodo">x → 0</div>
                ↓
                <div class="nodo">6xy²z² - 4z</div>
            `,

            explicacion: "Derivamos las potencias de y y mantenemos constantes x y z."
        }

    ],


    // ==================================
    // NIVEL 3: REGLA DE LA CADENA
    // ==================================

    3: [

        {
            pregunta: "f(x,y,z) = (x² + y² + z²)³. Calcula ∂f/∂x",

            correcta: "6x(x² + y² + z²)²",

            opciones: [
                "6x(x² + y² + z²)²",
                "3(x² + y² + z²)²",
                "6x(x² + y² + z²)³",
                "2x(x² + y² + z²)"
            ],

            arbol: `
                <div class="nodo">f = u³</div>
                ↓
                <div class="nodo">u = x² + y² + z²</div>
                ↓
                <div class="nodo">uₓ = 2x</div>
                ↓
                <div class="nodo">3u² · 2x</div>
            `,

            explicacion: "Aplicamos la regla de la cadena: 3u² por la derivada interior 2x."
        },

        {
            pregunta: "f(x,y,z) = sen(xy + z). Calcula ∂f/∂y",

            correcta: "x cos(xy + z)",

            opciones: [
                "x cos(xy + z)",
                "cos(xy + z)",
                "y cos(xy + z)",
                "-x sen(xy + z)"
            ],

            arbol: `
                <div class="nodo">f = sen(u)</div>
                ↓
                <div class="nodo">u = xy + z</div>
                ↓
                <div class="nodo">uᵧ = x</div>
                ↓
                <div class="nodo">cos(u) · x</div>
            `,

            explicacion: "La derivada del seno es coseno. La derivada interior respecto a y es x."
        },

        {
            pregunta: "f(x,y,z) = e^(x² + yz). Calcula ∂f/∂z",

            correcta: "y e^(x² + yz)",

            opciones: [
                "y e^(x² + yz)",
                "2x e^(x² + yz)",
                "z e^(x² + yz)",
                "e^(x² + yz)"
            ],

            arbol: `
                <div class="nodo">f = eᵘ</div>
                ↓
                <div class="nodo">u = x² + yz</div>
                ↓
                <div class="nodo">u_z = y</div>
                ↓
                <div class="nodo">eᵘ · y</div>
            `,

            explicacion: "La derivada de la exponencial es la misma exponencial por la derivada interior."
        },

        {
            pregunta: "f(x,y,z) = ln(x + y² + z³). Calcula ∂f/∂y",

            correcta: "2y / (x + y² + z³)",

            opciones: [
                "2y / (x + y² + z³)",
                "1 / (x + y² + z³)",
                "3z² / (x + y² + z³)",
                "2y ln(x + y² + z³)"
            ],

            arbol: `
                <div class="nodo">f = ln(u)</div>
                ↓
                <div class="nodo">u = x + y² + z³</div>
                ↓
                <div class="nodo">uᵧ = 2y</div>
                ↓
                <div class="nodo">uᵧ / u</div>
            `,

            explicacion: "Aplicamos la regla de la cadena del logaritmo natural."
        }

    ],


    // ==================================
    // NIVEL 4: FUNCIONES COMBINADAS
    // ==================================

    4: [

        {
            pregunta: "f(x,y,z) = x²y e^z. Calcula ∂f/∂x",

            correcta: "2xy e^z",

            opciones: [
                "2xy e^z",
                "x²y e^z",
                "2x e^z",
                "x² e^z"
            ],

            arbol: `
                <div class="nodo">f = x² · y · eᶻ</div>
                ↓
                <div class="nodo">Derivar respecto a x</div>
                ↓
                <div class="nodo">2x · y · eᶻ</div>
            `,

            explicacion: "y y e^z son constantes respecto a x."
        },

        {
            pregunta: "f(x,y,z) = xy² sen(z). Calcula ∂f/∂y",

            correcta: "2xy sen(z)",

            opciones: [
                "2xy sen(z)",
                "xy² cos(z)",
                "y² sen(z)",
                "2y sen(z)"
            ],

            arbol: `
                <div class="nodo">f = x · y² · sen(z)</div>
                ↓
                <div class="nodo">Derivar respecto a y</div>
                ↓
                <div class="nodo">x · 2y · sen(z)</div>
            `,

            explicacion: "Derivamos y². Las otras expresiones son constantes respecto a y."
        },

        {
            pregunta: "f(x,y,z) = z² ln(xy). Calcula ∂f/∂x",

            correcta: "z² / x",

            opciones: [
                "z² / x",
                "2z ln(xy)",
                "z² / y",
                "2xz"
            ],

            arbol: `
                <div class="nodo">f = z² · ln(u)</div>
                ↓
                <div class="nodo">u = xy</div>
                ↓
                <div class="nodo">uₓ = y</div>
                ↓
                <div class="nodo">z² · y/(xy)</div>
            `,

            explicacion: "La derivada de ln(xy) respecto a x es y/(xy) = 1/x."
        },

        {
            pregunta: "f(x,y,z) = (x + y)/(z + 1). Calcula ∂f/∂z",

            correcta: "-(x + y)/(z + 1)²",

            opciones: [
                "-(x + y)/(z + 1)²",
                "1/(z + 1)",
                "1/(z + 1)²",
                "(x + y)/(z + 1)"
            ],

            arbol: `
                <div class="nodo">f = (x + y)/(z + 1)</div>
                ↓
                <div class="nodo">Derivar respecto a z</div>
                ↓
                <div class="nodo">x + y = constante</div>
                ↓
                <div class="nodo">-(x + y)/(z + 1)²</div>
            `,

            explicacion: "El numerador es constante y derivamos el denominador usando la potencia negativa."
        }

    ],


    // ==================================
    // NIVEL 5: DESAFÍO MULTIVARIABLE
    // ==================================

    5: [

        {
            pregunta: "f(x,y,z) = x²y³ + e^(xz) + ln(y + z). Calcula ∂f/∂z",

            correcta: "x e^(xz) + 1/(y + z)",

            opciones: [
                "x e^(xz) + 1/(y + z)",
                "2xy³ + e^(xz)",
                "x²y³ + e^(xz)",
                "x e^(xz) + 1/y"
            ],

            arbol: `
                <div class="nodo">f(x,y,z)</div>
                ↓
                <div class="nodo">Derivar respecto a z</div>
                ↙              ↓             ↘
                <div class="nodo">x²y³</div>
                <div class="nodo">e^(xz)</div>
                <div class="nodo">ln(y+z)</div>
                ↓
                <div class="nodo">0 + xe^(xz) + 1/(y+z)</div>
            `,

            explicacion: "Combinamos la regla de la cadena, la exponencial y el logaritmo."
        },

        {
            pregunta: "f(x,y,z) = (x² + yz)⁴. Calcula ∂f/∂y",

            correcta: "4z(x² + yz)³",

            opciones: [
                "4z(x² + yz)³",
                "8x(x² + yz)³",
                "4y(x² + yz)³",
                "4(x² + yz)³"
            ],

            arbol: `
                <div class="nodo">f = u⁴</div>
                ↓
                <div class="nodo">u = x² + yz</div>
                ↓
                <div class="nodo">uᵧ = z</div>
                ↓
                <div class="nodo">4u³ · z</div>
            `,

            explicacion: "Derivamos la función exterior y multiplicamos por la derivada interior z."
        },

        {
            pregunta: "f(x,y,z) = e^(xy + z²) cos(xz). Calcula ∂f/∂z",

            correcta: "e^(xy + z²)[2z cos(xz) - x sen(xz)]",

            opciones: [
                "e^(xy + z²)[2z cos(xz) - x sen(xz)]",
                "e^(xy + z²) cos(xz)",
                "2z e^(xy + z²) cos(xz)",
                "e^(xy + z²)[x cos(xz) + 2z sen(xz)]"
            ],

            arbol: `
                <div class="nodo">f = u · v</div>
                ↙                  ↘
                <div class="nodo">u = e^(xy+z²)</div>
                <div class="nodo">v = cos(xz)</div>
                ↓
                <div class="nodo">u'v + uv'</div>
                ↓
                <div class="nodo">Regla del producto y cadena</div>
            `,

            explicacion: "Aplicamos la regla del producto y la regla de la cadena a ambas funciones."
        },

        {
            pregunta: "f(x,y,z) = (xy + z)² + sen(xz). Calcula ∂f/∂x",

            correcta: "2y(xy + z) + z cos(xz)",

            opciones: [
                "2y(xy + z) + z cos(xz)",
                "2x(xy + z) + z sen(xz)",
                "2(xy + z) + x cos(xz)",
                "2y(xy + z) + x cos(xz)"
            ],

            arbol: `
                <div class="nodo">f(x,y,z)</div>
                ↙                  ↘
                <div class="nodo">(xy+z)²</div>
                <div class="nodo">sen(xz)</div>
                ↓
                <div class="nodo">Derivar respecto a x</div>
                ↓
                <div class="nodo">2y(xy+z) + z cos(xz)</div>
            `,

            explicacion: "Derivamos ambos términos usando la regla de la cadena."
        }

    ]

};

    


/* ==========================================
   CAMBIAR DE PANTALLA
========================================== */

function mostrarPantalla(id) {

    document.querySelectorAll(".pantalla").forEach(pantalla => {
        pantalla.classList.remove("activa");
    });

    document.getElementById(id).classList.add("activa");
}


/* ==========================================
   BOTÓN COMENZAR
========================================== */

document.getElementById("btn-jugar").addEventListener("click", () => {

    mostrarPantalla("pantalla-niveles");

    actualizarNiveles();

});


/* ==========================================
   VOLVER AL INICIO
========================================== */

document.getElementById("btn-volver-inicio").addEventListener("click", () => {

    mostrarPantalla("pantalla-inicio");

});


/* ==========================================
   ACTUALIZAR NIVELES
========================================== */

function actualizarNiveles() {

    document.querySelectorAll(".nivel").forEach(boton => {

        const numero = Number(boton.dataset.nivel);

        boton.disabled = numero > nivelesDesbloqueados;

        if (boton.disabled) {
            boton.textContent = `🔒 Nivel ${numero}: Bloqueado`;
        } else {
            boton.textContent = `⚔️ Nivel ${numero}: ${[
                "Bosque de las potencias",
                "Cueva trigonométrica",
                "Templo exponencial",
                "Laberinto de la cadena",
                "Castillo de las derivadas"
            ][numero - 1]}`;
        }

    });

}


/* ==========================================
   SELECCIONAR NIVEL
========================================== */

document.querySelectorAll(".nivel").forEach(boton => {

    boton.addEventListener("click", () => {

        const numero = Number(boton.dataset.nivel);

        if (numero <= nivelesDesbloqueados) {

            iniciarNivel(numero);

        }

    });

});


/* ==========================================
   MEZCLAR EJERCICIOS ALEATORIAMENTE
========================================== */

function mezclar(array) {

    const copia = [...array];

    for (let i = copia.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [copia[i], copia[j]] = [copia[j], copia[i]];

    }

    return copia;

}


/* ==========================================
   INICIAR NIVEL
========================================== */

function iniciarNivel(numero) {

    nivelActual = numero;

    ejercicioActual = 0;

    puntos = 0;

    vidas = 3;

    // Cada entrada genera ejercicios aleatorios.
    ejerciciosNivel = mezclar(bancoEjercicios[numero])
        .slice(0, TOTAL_EJERCICIOS);

    document.getElementById("titulo-nivel").textContent =
        `Nivel ${numero}`;

    mostrarPantalla("pantalla-juego");

    actualizarInformacion();

    mostrarEjercicio();

}


/* ==========================================
   ACTUALIZAR PUNTOS Y VIDAS
========================================== */

function actualizarInformacion() {

    document.getElementById("puntos").textContent =
        `Puntos: ${puntos}`;

    document.getElementById("vidas").textContent =
        `Vidas: ${vidas}`;

    document.getElementById("progreso").textContent =
        `Ejercicio ${ejercicioActual + 1} de ${TOTAL_EJERCICIOS}`;

}


/* ==========================================
   MOSTRAR EJERCICIO
========================================== */

function mostrarEjercicio() {

    if (ejercicioActual >= TOTAL_EJERCICIOS) {

        finalizarNivel();

        return;

    }

    const ejercicio = ejerciciosNivel[ejercicioActual];

    document.getElementById("enunciado").textContent =
        ejercicio.pregunta;

    mostrarArbolComoImagen(ejercicio);

    document.getElementById("retroalimentacion").textContent = "";

    const botones = document.querySelectorAll(".opcion");

    const opcionesMezcladas = mezclar(ejercicio.opciones);

    botones.forEach((boton, indice) => {

        boton.textContent = opcionesMezcladas[indice];

        boton.disabled = false;

        boton.classList.remove("correcta", "incorrecta");

        boton.onclick = () => verificarRespuesta(
            opcionesMezcladas[indice],
            boton
        );

    });

    actualizarInformacion();

}


/* ==========================================
   VERIFICAR RESPUESTA
========================================== */

function verificarRespuesta(respuesta, botonSeleccionado) {

    const ejercicio = ejerciciosNivel[ejercicioActual];

    const botones = document.querySelectorAll(".opcion");

    const retroalimentacion =
        document.getElementById("retroalimentacion");

    // Evitar responder más de una vez.
    if (botones[0].disabled) return;

    botones.forEach(boton => {

        boton.disabled = true;

        if (boton.textContent === ejercicio.correcta) {

            boton.classList.add("correcta");

        }

    });

    if (respuesta === ejercicio.correcta) {

        puntos += 100;

        retroalimentacion.textContent =
            "¡CORRECTO! +100 puntos. " + ejercicio.explicacion;

        retroalimentacion.style.color = "#3ce59c";

    } else {

        vidas--;

        botonSeleccionado.classList.add("incorrecta");

        retroalimentacion.textContent =
            "Respuesta incorrecta. " + ejercicio.explicacion;

        retroalimentacion.style.color = "#ff6578";

    }

    actualizarInformacion();

    // Esperar antes del siguiente ejercicio.
    setTimeout(() => {

        if (vidas <= 0) {

            mostrarResultados(false);

        } else {

            ejercicioActual++;

            mostrarEjercicio();

        }

    }, 2500);

}


/* ==========================================
   FINALIZAR NIVEL
========================================== */

function finalizarNivel() {

    if (nivelActual < 5) {

        nivelesDesbloqueados = Math.max(
            nivelesDesbloqueados,
            nivelActual + 1
        );

    }

    mostrarResultados(true);

}


/* ==========================================
   MOSTRAR RESULTADOS
========================================== */

function mostrarResultados(completado) {

    mostrarPantalla("pantalla-resultados");

    const mensaje = document.getElementById("resultado-final");

    if (completado) {

        mensaje.innerHTML = `
            ¡NIVEL COMPLETADO!<br>
            Nivel: ${nivelActual}<br>
            Puntos obtenidos: ${puntos}<br>
            Vidas restantes: ${vidas}<br>
            ${nivelActual === 5
                ? "¡FELICIDADES! Has completado toda la aventura."
                : "¡Has desbloqueado el siguiente nivel!"}
        `;

    } else {

        mensaje.innerHTML = `
            ¡FIN DE LA PARTIDA!<br>
            Nivel: ${nivelActual}<br>
            Puntos obtenidos: ${puntos}<br>
            Puedes intentarlo nuevamente.
        `;

    }

}


/* ==========================================
   SALIR DEL NIVEL
========================================== */

document.getElementById("btn-salir-nivel").addEventListener("click", () => {

    const confirmar = confirm(
        "¿Seguro que deseas salir del nivel?"
    );

    if (confirmar) {

        mostrarPantalla("pantalla-niveles");

        actualizarNiveles();

    }

});


/* ==========================================
   VOLVER A JUGAR
========================================== */

document.getElementById("btn-reintentar").addEventListener("click", () => {

    iniciarNivel(nivelActual);

});


/* ==========================================
   VOLVER AL MAPA
========================================== */

document.getElementById("btn-mapa").addEventListener("click", () => {

    mostrarPantalla("pantalla-niveles");

    actualizarNiveles();

});


/* ==========================================
   INICIALIZAR JUEGO
========================================== */

actualizarNiveles();

console.log("AVENTURA DE DERIVADAS iniciada correctamente.");



/* ==========================================
   GENERADOR DE ARBOLES RAMIFICADOS
========================================== */

function mostrarArbolComoImagen(ejercicio) {

    const temporal = document.createElement("div");
    temporal.innerHTML = ejercicio.arbol;

    // Obtener los nodos del ejercicio
    const nodos = [...temporal.querySelectorAll(".nodo")]
        .map(nodo => nodo.textContent.trim())
        .filter(texto => texto.length > 0);

    if (nodos.length < 3) {
        document.getElementById("contenedor-arbol").textContent =
            "No hay suficientes datos para generar el árbol.";
        return;
    }

    // Separar los nodos
    const titulo = nodos[0];
    const operacion = nodos[1];
    const resultado = nodos[nodos.length - 1];
    const ramas = nodos.slice(2, -1);

    const ancho = 800;
    const alto = 440;

    // Distribuir las ramas horizontalmente
    const cantidad = ramas.length;
    const espacio = 700 / cantidad;

    const centros = ramas.map((_, i) =>
        50 + espacio * (i + 0.5)
    );

    const anchoNodo = Math.min(220, espacio - 18);

    // Escapar caracteres especiales
    function escaparXML(texto) {
        return texto.replace(/[&<>"']/g, caracter => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&apos;"
        })[caracter]);
    }

    // Crear un nodo SVG
    function crearNodo(x, y, w, h, texto, color, tamano = 18) {

        return `
            <rect
                x="${x - w / 2}"
                y="${y}"
                width="${w}"
                height="${h}"
                rx="14"
                fill="${color}"
                stroke="#f5c542"
                stroke-width="2"
            />

            <text
                x="${x}"
                y="${y + h / 2 + 6}"
                text-anchor="middle"
                font-size="${tamano}"
                font-weight="bold"
                fill="white"
                font-family="Arial"
            >
                ${escaparXML(texto)}
            </text>
        `;
    }

    let svg = `
    <svg xmlns="http://www.w3.org/2000/svg"
         width="${ancho}"
         height="${alto}"
         viewBox="0 0 ${ancho} ${alto}">

        <rect width="100%" height="100%"
              rx="25" fill="#15243b"/>

        <text x="400" y="27"
              text-anchor="middle"
              font-size="19"
              fill="#f5c542"
              font-family="Arial">
            ÁRBOL DE DEPENDENCIA
        </text>

        <!-- Nodo principal -->
        ${crearNodo(400, 45, 680, 65, titulo, "#245B91")}

        <!-- Nodo de operación -->
        ${crearNodo(400, 135, 380, 60, operacion, "#245B91")}

        <!-- Línea central de ramificación -->
        <path d="M400 195 V220 H${centros[0]} V245"
              stroke="#f5c542"
              stroke-width="3"
              fill="none"/>
    `;

    // Conexiones de cada rama
    if (cantidad > 1) {

        svg += `
            <path d="M${centros[0]} 220 H${centros[cantidad - 1]}"
                  stroke="#f5c542"
                  stroke-width="3"
                  fill="none"/>
        `;

        centros.forEach(x => {
            svg += `
                <path d="M${x} 220 V245"
                      stroke="#f5c542"
                      stroke-width="3"
                      fill="none"/>

                <polygon
                    points="${x-7},238 ${x+7},238 ${x},247"
                    fill="#f5c542"
                />
            `;
        });

    } else {
        svg += `
            <path d="M400 220 V245"
                  stroke="#f5c542"
                  stroke-width="3"
                  fill="none"/>
        `;
    }

    // Dibujar cada rama
    ramas.forEach((texto, i) => {

        const x = centros[i];

        svg += crearNodo(
            x,
            250,
            anchoNodo,
            65,
            texto,
            "#287D70",
            16
        );

    });

    // Unir las ramas con el resultado
    svg += `
        <path d="M${centros[0]} 315 V345
                 H${centros[cantidad - 1]} V345
                 M400 345 V365"
              stroke="#f5c542"
              stroke-width="3"
              fill="none"/>

        <polygon
            points="393,358 407,358 400,368"
            fill="#f5c542"
        />
    `;

    // Resultado final
    svg += crearNodo(
        400,
        370,
        380,
        55,
        resultado,
        "#245B91",
        19
    );

    svg += "</svg>";

    // Convertir SVG en imagen
    const imagen = document.createElement("img");

    imagen.src = "data:image/svg+xml;charset=utf-8," +
        encodeURIComponent(svg);

    imagen.alt = "Árbol de dependencia ramificado";

    imagen.className = "imagen-arbol";

    document.getElementById("contenedor-arbol")
        .replaceChildren(imagen);
}




