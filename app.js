
import { cerrarSesion } from "./auth.js";

// FORMATO DE MONEDA

export function moneda(cantidad) {
    return new Intl.NumberFormat("es-MX", {
        style: "currency",
        currency: "MXN"
    }).format(Number(cantidad) || 0);
}

// FECHA ACTUAL DE MÉXICO

export function fechaActual() {

    const partes = new Intl.DateTimeFormat("en-CA", {
        timeZone: "America/Mexico_City",
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    }).formatToParts(new Date());

    const datos = Object.fromEntries(
        partes.map(p => [p.type, p.value])
    );

    return `${datos.year}-${datos.month}-${datos.day}`;
}

// FORMATO DE FECHA

export function formatoFecha(fecha) {

    if (!fecha) return "Sin fecha";

    const valor = new Date(fecha + "T12:00:00");

    if (isNaN(valor.getTime())) return fecha;

    return valor.toLocaleDateString("es-MX", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });

}

// FORMATO DE HORA

export function formatoHora(hora) {

    if (!hora) return "Sin horario";

    const [h, m] = hora.split(":").map(Number);

    return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h >= 12 ? "p. m." : "a. m."}`;

}

// NORMALIZAR TEXTO

export function normalizar(texto = "") {

    return String(texto)
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();

}

// ALERTAS

let temporizador;

export function mostrarAlerta(
    mensaje,
    tipo = "info"
) {

    document.getElementById("alertaApp")?.remove();

    clearTimeout(temporizador);

    const alerta = document.createElement("div");

    alerta.id = "alertaApp";
    alerta.className = "alerta-app";
    alerta.setAttribute("role", "status");

    const colores = {
        exito: "#198754",
        error: "#B02A37",
        advertencia: "#856404",
        info: "#06152D"
    };

    alerta.style.background = colores[tipo] || colores.info;

    alerta.textContent = mensaje;

    document.body.appendChild(alerta);

    temporizador = setTimeout(() => {
        alerta.remove();
    }, 4000);

}

// MODO OSCURO

export function aplicarTema() {

    const oscuro =
        localStorage.getItem("angelus-tema") === "oscuro";

    document.body.classList.toggle(
        "modo-oscuro",
        oscuro
    );

    document.documentElement.setAttribute(
        "data-bs-theme",
        oscuro ? "dark" : "light"
    );

}

export function cambiarTema() {

    const oscuro =
        document.body.classList.contains("modo-oscuro");

    localStorage.setItem(
        "angelus-tema",
        oscuro ? "claro" : "oscuro"
    );

    aplicarTema();

}

// CONEXIÓN A INTERNET

export function tieneConexion() {
    return navigator.onLine;
}

export function actualizarConexion() {

    const indicador =
        document.getElementById("estadoConexion");

    if (!indicador) return;

    const conectado = tieneConexion();

    indicador.textContent = conectado
        ? "Conexión disponible"
        : "Sin conexión";

    indicador.style.color = conectado
        ? "#55D69E"
        : "#FFC107";

}

window.addEventListener("online", () => {

    actualizarConexion();

    mostrarAlerta(
        "Conexión recuperada. Verificando sincronización.",
        "exito"
    );

});

window.addEventListener("offline", () => {

    actualizarConexion();

    mostrarAlerta(
        "Sin internet. Algunas funciones estarán limitadas.",
        "advertencia"
    );

});

// ENCABEZADO GENERAL

export function crearEncabezado(titulo = "") {

    const contenedor =
        document.getElementById("encabezado");

    if (!contenedor) return;

    contenedor.innerHTML = `
        <header class="app-header">

            <div class="header-contenido">

                <a href="inicio.html">
                    <img src="logo.png"
                         class="header-logo"
                         alt="Coro Angelus">
                </a>

                <div class="text-center">

                    <p class="header-titulo"
                       id="tituloEncabezado"></p>

                    <small id="estadoConexion"
                           style="font-size:10px">
                    </small>

                </div>

                <div class="header-acciones">

                    <button class="header-boton"
                            id="btnTema"
                            aria-label="Cambiar tema">
                        <i class="bi bi-circle-half"></i>
                    </button>

                    <a href="perfil.html"
                       class="header-boton"
                       aria-label="Mi perfil">
                        <i class="bi bi-person-circle"></i>
                    </a>

                </div>

            </div>

        </header>
    `;

    document.getElementById(
        "tituloEncabezado"
    ).textContent = titulo;

    document.getElementById("btnTema")
        .addEventListener("click", cambiarTema);

    actualizarConexion();

}

// NAVEGACIÓN INFERIOR

export function crearNavegacion() {

    const contenedor =
        document.getElementById("navegacion");

    if (!contenedor) return;

    const pagina =
        location.pathname.split("/").pop();

    contenedor.innerHTML = `

        <nav class="nav-inferior">

            <div class="nav-contenido">

                <a href="inicio.html"
                   class="nav-item-app
                   ${pagina === "inicio.html" ? "activo" : ""}">

                    <i class="bi bi-house-door"></i>
                    Inicio

                </a>

                <a href="agenda.html"
                   class="nav-item-app
                   ${pagina === "agenda.html" ? "activo" : ""}">

                    <i class="bi bi-calendar3"></i>
                    Agenda

                </a>

                <a href="agenda.html?nuevo=1"
                   class="nav-item-app">

                    <span class="nav-central">
                        <i class="bi bi-plus-lg"></i>
                    </span>

                    Registrar

                </a>

                <a href="finanzas.html"
                   class="nav-item-app
                   ${pagina === "finanzas.html" ? "activo" : ""}">

                    <i class="bi bi-wallet2"></i>
                    Finanzas

                </a>

                <button class="nav-item-app"
                        data-bs-toggle="offcanvas"
                        data-bs-target="#menuAngelus">

                    <i class="bi bi-grid"></i>
                    Más

                </button>

            </div>

        </nav>

    `;

    crearMenu();

}

// MENÚ DE MÓDULOS

function crearMenu() {

    document.getElementById("menuAngelus")?.remove();

    const menu = document.createElement("div");

    menu.className = "offcanvas offcanvas-end";
    menu.id = "menuAngelus";
    menu.tabIndex = -1;

    menu.innerHTML = `

        <div class="offcanvas-header">

            <h5 class="offcanvas-title">
                Coro Angelus
            </h5>

            <button class="btn-close"
                    data-bs-dismiss="offcanvas"
                    aria-label="Cerrar menú">
            </button>

        </div>

        <div class="offcanvas-body">

            <div class="menu-modulos">

                <a href="clientes.html" class="modulo">
                    <i class="bi bi-people"></i>
                    <h5>Clientes</h5>
                </a>

                <a href="instrumentos.html" class="modulo">
                    <i class="bi bi-music-note-beamed"></i>
                    <h5>Instrumentos</h5>
                </a>

                <a href="integrantes.html" class="modulo">
                    <i class="bi bi-person-vcard"></i>
                    <h5>Integrantes</h5>
                </a>

                <a href="contratos.html" class="modulo">
                    <i class="bi bi-file-earmark-pdf"></i>
                    <h5>Contratos</h5>
                </a>

                <a href="perfil.html" class="modulo">
                    <i class="bi bi-pen"></i>
                    <h5>Perfil y firma</h5>
                </a>

                <a href="configuracion.html" class="modulo">
                    <i class="bi bi-gear"></i>
                    <h5>Configuración</h5>
                </a>

            </div>

            <hr>

            <button class="btn-peligro w-100"
                    id="salirAngelus">

                <i class="bi bi-box-arrow-right"></i>
                Cerrar sesión

            </button>

        </div>

    `;

    document.body.appendChild(menu);

    document.getElementById("salirAngelus")
        .addEventListener("click", async () => {

            if (!confirm("¿Deseas cerrar sesión?")) return;

            try {

                await cerrarSesion();

            } catch (error) {

                mostrarAlerta(
                    "No se pudo cerrar sesión.",
                    "error"
                );

            }

        });

}

// INSTALACIÓN PWA

let instalacionPendiente = null;

window.addEventListener("beforeinstallprompt", evento => {

    evento.preventDefault();

    instalacionPendiente = evento;

    const boton = document.getElementById("btnInstalar");

    if (boton) boton.hidden = false;

});

export async function instalarApp() {

    if (!instalacionPendiente) {

        mostrarAlerta(
            "Utiliza la opción Agregar a pantalla de inicio de tu navegador."
        );

        return;

    }

    await instalacionPendiente.prompt();

    await instalacionPendiente.userChoice;

    instalacionPendiente = null;

    const boton = document.getElementById("btnInstalar");

    if (boton) boton.hidden = true;

}

window.addEventListener("appinstalled", () => {

    instalacionPendiente = null;

    const boton = document.getElementById("btnInstalar");

    if (boton) boton.hidden = true;

    mostrarAlerta(
        "Coro Angelus instalado correctamente.",
        "exito"
    );

});

// SERVICE WORKER

export async function registrarServiceWorker() {

    if (!("serviceWorker" in navigator)) return;

    try {

        await navigator.serviceWorker.register("./sw.js");

    } catch (error) {

        console.error(
            "Error al registrar Service Worker:",
            error
        );

    }

}

// INICIALIZACIÓN GENERAL

export function iniciarApp(titulo = "") {

    aplicarTema();

    crearEncabezado(titulo);

    crearNavegacion();

    actualizarConexion();

    registrarServiceWorker();

    const boton = document.getElementById("btnInstalar");

    if (boton) {

        boton.hidden = !instalacionPendiente;

        boton.onclick = instalarApp;

    }

}
