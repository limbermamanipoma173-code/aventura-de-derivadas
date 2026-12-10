
// ======================================
// 1. CONFIGURACIÓN DE LOS CINCO NIVELES
// ======================================

const niveles = [
    {
        nombre: "Bosque de las Derivadas",
        descripcion: "Reglas básicas y potencias",
        ejercicios: [
            {
                pregunta: "¿Cuál es la derivada de f(x) = x⁵?",
                opciones: ["5x⁴", "4x⁵", "x⁴", "5x⁵"],
                correcta: "5x⁴",
                explicacion: "Aplicamos la regla de la potencia: n·x^(n-1)."
            },
            {
                pregunta: "¿Cuál es la derivada de f(x) = 7x³?",
                opciones: ["21x²", "7x²", "21x³", "3x²"],
                correcta: "21x²",
                explicacion: "Multiplicamos 7 por 3 y reducimos el exponente a 2."
            },
            {
                pregunta: "¿Cuál es la derivada de f(x) = 8?",
                opciones: ["8", "1", "0", "x"],
                correcta: "0",
                explicacion: "La derivada de una constante siempre es cero."
            },
            {
                pregunta: "Deriva f(x) = 3x⁴ - 2x².",
                opciones: ["12x³ - 4x", "12x⁴ - 4x²", "3x³ - 2x", "12x³ - 2x"],
                correcta: "12x³ - 4x",
                explicacion: "Derivamos cada término por separado."
            },
            {
                pregunta: "Deriva f(x) = √x.",
                opciones: ["1/(2√x)", "2√x", "√x", "1/x"],
                correcta: "1/(2√x)",
                explicacion: "Escribimos √x como x^(1/2) y aplicamos la potencia."
            }
        ]
    },

    {
        nombre: "Montañas de las Reglas",
        descripcion: "Producto, cociente y cadena",
        ejercicios: [
            {
                pregunta: "Deriva f(x) = x² · sen(x).",
                opciones: [
                    "2x·sen(x) + x²·cos(x)",
                    "2x·cos(x)",
                    "x²·cos(x)",
                    "2x·sen(x) - x²·cos(x)"
                ],
                correcta: "2x·sen(x) + x²·cos(x)",
                explicacion: "Regla del producto: u'v + uv'."
            },
            {
                pregunta: "Deriva f(x) = (x² + 1)³.",
                opciones: [
                    "6x(x² + 1)²",
                    "3(x² + 1)²",
                    "6(x² + 1)",
                    "3x²(x² + 1)"
                ],
                correcta: "6x(x² + 1)²",
                explicacion: "Aplicamos la regla de la cadena."
            },
            {
                pregunta: "Deriva f(x) = x² / x.",
                opciones: ["1", "2x", "x", "0"],
                correcta: "1",
                explicacion: "Simplificamos x²/x = x, cuya derivada es 1 (para x distinto de cero)."
            },
            {
                pregunta: "Deriva f(x) = (3x + 2)⁵.",
                opciones: [
                    "15(3x + 2)⁴",
                    "5(3x + 2)⁴",
                    "15(3x + 2)⁵",
                    "3(3x + 2)⁴"
                ],
                correcta: "15(3x + 2)⁴",
                explicacion: "Multiplicamos por 5 y por la derivada interior 3."
            },
            {
                pregunta: "Deriva f(x) = x³ · eˣ.",
                opciones: [
                    "eˣ(x³ + 3x²)",
                    "3x²eˣ",
                    "x³eˣ",
                    "eˣ(x³ - 3x²)"
                ],
                correcta: "eˣ(x³ + 3x²)",
                explicacion: "Aplicamos la regla del producto."
            }
        ]
    },

    {
        nombre: "Desierto Trigonométrico",
        descripcion: "Trigonometría, exponenciales y logaritmos",
        ejercicios: [
            {
                pregunta: "Deriva f(x) = sen(x).",
                opciones: ["cos(x)", "-cos(x)", "sen(x)", "-sen(x)"],
                correcta: "cos(x)",
                explicacion: "La derivada del seno es el coseno."
            },
            {
                pregunta: "Deriva f(x) = cos(x).",
                opciones: ["-sen(x)", "sen(x)", "cos(x)", "-cos(x)"],
                correcta: "-sen(x)",
                explicacion: "La derivada del coseno es menos seno."
            },
            {
                pregunta: "Deriva f(x) = e^(3x).",
                opciones: ["3e^(3x)", "e^(3x)", "3x·e^(3x)", "e^(x)"],
                correcta: "3e^(3x)",
                explicacion: "Aplicamos la regla de la cadena."
            },
            {
                pregunta: "Deriva f(x) = ln(x² + 1).",
                opciones: [
                    "2x/(x² + 1)",
                    "1/(x² + 1)",
                    "2x·ln(x² + 1)",
                    "1/x"
                ],
                correcta: "2x/(x² + 1)",
                explicacion: "La derivada de ln(u) es u'/u."
            },
            {
                pregunta: "Deriva f(x) = tan(x).",
                opciones: [
                    "sec²(x)",
                    "cos²(x)",
                    "-sec²(x)",
                    "sen(x)"
                ],
                correcta: "sec²(x)",
                explicacion: "La derivada de la tangente es secante al cuadrado."
            }
        ]
    },

    {
        nombre: "Castillo de las Funciones",
        descripcion: "Derivación implícita y orden superior",
        ejercicios: [
            {
                pregunta: "Si x² + y² = 25, ¿cuánto vale dy/dx?",
                opciones: [
                    "-x/y",
                    "x/y",
                    "-y/x",
                    "2x + 2y"
                ],
                correcta: "-x/y",
                explicacion: "Derivamos implícitamente: 2x + 2y·y' = 0."
            },
            {
                pregunta: "Si f(x) = x⁴, ¿cuál es f''(x)?",
                opciones: [
                    "12x²",
                    "4x³",
                    "12x³",
                    "24x"
                ],
                correcta: "12x²",
                explicacion: "Primero f'=4x³ y luego f''=12x²."
            },
            {
                pregunta: "Deriva implícitamente x·y = 10.",
                opciones: [
                    "-y/x",
                    "y/x",
                    "-x/y",
                    "10"
                ],
                correcta: "-y/x",
                explicacion: "Derivamos: y + x·y' = 0."
            },
            {
                pregunta: "Si f(x) = sen(2x), ¿cuál es f''(x)?",
                opciones: [
                    "-4sen(2x)",
                    "2cos(2x)",
                    "-2sen(2x)",
                    "4cos(2x)"
                ],
                correcta: "-4sen(2x)",
                explicacion: "f'=2cos(2x) y f''=-4sen(2x)."
            },
            {
                pregunta: "Si y = x² + 3x, ¿cuánto vale d²y/dx²?",
                opciones: ["2", "2x + 3", "3", "0"],
                correcta: "2",
                explicacion: "Primera derivada: 2x + 3. Segunda derivada: 2."
            }
        ]
    },

    {
        nombre: "Reino del Cálculo",
        descripcion: "Desafíos universitarios combinados",
        ejercicios: [
            {
                pregunta: "Deriva f(x) = e^(x²).",
                opciones: [
                    "2x·e^(x²)",
                    "e^(2x)",
                    "x·e^(x²)",
                    "2e^(x²)"
                ],
                correcta: "2x·e^(x²)",
                explicacion: "Aplicamos la regla de la cadena."
            },
            {
                pregunta: "Deriva f(x) = ln(sen(x)).",
                opciones: [
                    "cos(x)/sen(x)",
                    "sen(x)/cos(x)",
                    "1/sen(x)",
                    "cos(x)"
                ],
                correcta: "cos(x)/sen(x)",
                explicacion: "Derivamos el argumento y dividimos entre él."
            },
            {
                pregunta: "Deriva f(x) = (x² + 1)·eˣ.",
                opciones: [
                    "eˣ(x² + 2x + 1)",
                    "2x·eˣ",
                    "eˣ(x² + 1)",
                    "eˣ(2x + 1)"
                ],
                correcta: "eˣ(x² + 2x + 1)",
                explicacion: "Aplicamos la regla del producto."
            },
            {
                pregunta: "Deriva f(x) = sen(x² + 3x).",
                opciones: [
                    "(2x + 3)cos(x² + 3x)",
                    "cos(x² + 3x)",
                    "(2x + 3)sen(x² + 3x)",
                    "2x·cos(x)"
                ],
                correcta: "(2x + 3)cos(x² + 3x)",
                explicacion: "Aplicamos la regla de la cadena."
            },
            {
                pregunta: "Deriva f(x) = x²·ln(x).",
                opciones: [
                    "2x·ln(x) + x",
                    "2x·ln(x)",
                    "x²/x",
                    "2x + ln(x)"
                ],
                correcta: "2x·ln(x) + x",
                explicacion: "Aplicamos la regla del producto."
            }
        ]
    }
];


// ======================================
// 2. VARIABLES DEL JUEGO
// ======================================

let nivelActual = 0;
let ejerciciosActuales = [];
let preguntaActual = 0;
let puntos = 0;
let vidas = 3;
let desbloqueado = Number(localStorage.getItem("nivelDesbloqueado")) || 1;

const CANTIDAD_PREGUNTAS = 3;


// ======================================
// 3. FUNCIONES GENERALES
// ======================================

function mostrarPantalla(id) {
    document.querySelectorAll(".pantalla").forEach(p => {
        p.classList.remove("activa");
    });

    document.getElementById(id).classList.add("activa");
}

function mostrarMapa() {
    actualizarMapa();
    mostrarPantalla("mapa");
}

function volverMenu() {
    mostrarPantalla("menu");
}


// ======================================
// 4. MOSTRAR LOS CINCO NIVELES
// ======================================

function actualizarMapa() {
    const contenedor = document.getElementById("niveles");

    contenedor.innerHTML = "";

    niveles.forEach((nivel, indice) => {

        const numero = indice + 1;
        const bloqueado = numero > desbloqueado;

        const tarjeta = document.createElement("div");

        tarjeta.className = "nivel";

        if (bloqueado) {
            tarjeta.classList.add("bloqueado");
        }

        tarjeta.innerHTML = `
            <h3>🌍 NIVEL ${numero}</h3>
            <p>${nivel.nombre}</p>
            <small>${bloqueado ? "🔒 Bloqueado" : "🔓 Disponible"}</small>
        `;

        if (!bloqueado) {
            tarjeta.onclick = () => iniciarNivel(indice);
        }

        contenedor.appendChild(tarjeta);
    });
}


// ======================================
// 5. MEZCLAR LOS EJERCICIOS ALEATORIAMENTE
// ======================================

function mezclar(array) {
    const copia = [...array];

    for (let i = copia.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [copia[i], copia[j]] = [copia[j], copia[i]];
    }

    return copia;
}

function iniciarNivel(indice) {

    nivelActual = indice;

    puntos = 0;
    vidas = 3;
    preguntaActual = 0;

    // Elegir tres ejercicios aleatorios
    ejerciciosActuales = mezclar(
        niveles[nivelActual].ejercicios
    ).slice(0, CANTIDAD_PREGUNTAS);

    document.getElementById("nombreNivel").textContent =
        "Nivel " + (nivelActual + 1) + ": " +
        niveles[nivelActual].nombre;

    mostrarPantalla("juego");

    mostrarPregunta();
}


// ======================================
// 6. MOSTRAR CADA PREGUNTA
// ======================================

function mostrarPregunta() {

    if (vidas <= 0) {
        finalizarNivel(false);
        return;
    }

    const ejercicio = ejerciciosActuales[preguntaActual];

    document.getElementById("numeroPregunta").textContent =
        `Pregunta ${preguntaActual + 1} de ${CANTIDAD_PREGUNTAS}`;

    document.getElementById("enunciado").textContent =
        ejercicio.pregunta;

    document.getElementById("puntuacion").textContent =
        "Puntos: " + puntos;

    document.getElementById("vidas").textContent =
        "Vidas: " + vidas;

    document.getElementById("mensaje").textContent = "";

    document.getElementById("siguiente").hidden = true;

    document.getElementById("barraProgreso").style.width =
        (preguntaActual / CANTIDAD_PREGUNTAS * 100) + "%";

    const contenedor = document.getElementById("opciones");

    contenedor.innerHTML = "";

    mezclar(ejercicio.opciones).forEach(opcion => {

        const boton = document.createElement("button");

        boton.textContent = opcion;

        boton.onclick = () => comprobarRespuesta(opcion, boton);

        contenedor.appendChild(boton);
    });
}


// ======================================
// 7. COMPROBAR RESPUESTAS
// ======================================

function comprobarRespuesta(respuesta, boton) {

    const ejercicio = ejerciciosActuales[preguntaActual];

    const botones = document.querySelectorAll("#opciones button");

    botones.forEach(b => b.disabled = true);

    if (respuesta === ejercicio.correcta) {

        puntos += 100;

        boton.classList.add("correcta");

        document.getElementById("mensaje").textContent =
            "¡CORRECTO! +100 puntos. " + ejercicio.explicacion;

    } else {

        vidas--;

        boton.classList.add("incorrecta");

        document.getElementById("mensaje").textContent =
            "Respuesta incorrecta. La correcta es: " +
            ejercicio.correcta + ". " + ejercicio.explicacion;

        botones.forEach(b => {
            if (b.textContent === ejercicio.correcta) {
                b.classList.add("correcta");
            }
        });
    }

    document.getElementById("puntuacion").textContent =
        "Puntos: " + puntos;

    document.getElementById("vidas").textContent =
        "Vidas: " + vidas;

    document.getElementById("siguiente").hidden = false;

    document.getElementById("siguiente").textContent =
        preguntaActual === CANTIDAD_PREGUNTAS - 1
            ? "FINALIZAR NIVEL"
            : "SIGUIENTE";
}


// ======================================
// 8. SIGUIENTE PREGUNTA
// ======================================

function siguientePregunta() {

    if (vidas <= 0) {
        finalizarNivel(false);
        return;
    }

    preguntaActual++;

    if (preguntaActual >= CANTIDAD_PREGUNTAS) {
        finalizarNivel(true);
    } else {
        mostrarPregunta();
    }
}


// ======================================
// 9. FINALIZAR NIVEL
// ======================================

function finalizarNivel(completado) {

    if (completado) {

        // Desbloquear siguiente nivel
        if (nivelActual + 2 > desbloqueado) {

            desbloqueado = Math.min(nivelActual + 2, 5);

            localStorage.setItem(
                "nivelDesbloqueado",
                desbloqueado
            );
        }

        document.getElementById("tituloResultado").textContent =
            "🏆 ¡NIVEL COMPLETADO!";

        document.getElementById("detalleResultado").textContent =
            "Has conseguido " + puntos +
            " puntos. ¡Tu aventura continúa!";

    } else {

        document.getElementById("tituloResultado").textContent =
            "¡INTÉNTALO DE NUEVO!";

        document.getElementById("detalleResultado").textContent =
            "Te has quedado sin vidas. Puntuación: " + puntos;
    }

    document.getElementById("barraProgreso").style.width = "100%";

    mostrarPantalla("resultado");
}


// ======================================
// 10. SALIR DEL NIVEL
// ======================================

function salirNivel() {

    const confirmar = confirm(
        "¿Estás seguro de que quieres salir del nivel?"
    );

    if (confirmar) {
        mostrarMapa();
    }
}


// ======================================
// 11. VOLVER A JUGAR
// ======================================

function repetirNivel() {

    iniciarNivel(nivelActual);
}


// ======================================
// 12. INICIAR EL JUEGO
// ======================================

actualizarMapa();
