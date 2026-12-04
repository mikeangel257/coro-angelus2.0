
/* CORO ANGELUS 2.0 */
/* SERVICE WORKER */

const VERSION = "2.0.3";

const PREFIJO =
    "angelus-pwa-" +
    self.registration.scope +
    "-";

const CACHE = PREFIJO + VERSION;

/* ARCHIVOS PRINCIPALES */

const ARCHIVOS = [

    "./",
    "./index.html",
    "./inicio.html",
    "./agenda.html",
    "./clientes.html",
    "./instrumentos.html",
    "./integrantes.html",
    "./contratos.html",
    "./finanzas.html",
    "./perfil.html",
    "./configuracion.html",

    "./styles.css",
    "./firebase.js",
    "./auth.js",
    "./app.js",

    "./manifest.json",
    "./logo.png",
    "./icon-192.png",
    "./icon-512.png",
    "./contrato-angelus.pdf"

];

/* RECURSOS EXTERNOS */

const RECURSOS = [

    "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css",

    "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js",

    "https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css",

    "https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/fonts/bootstrap-icons.woff2",

    "https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/fonts/bootstrap-icons.woff",

    "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js",

    "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js",

    "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js",

    "https://cdn.jsdelivr.net/npm/fullcalendar@6.1.15/index.global.min.js",

    "https://cdn.jsdelivr.net/npm/@fullcalendar/core@6.1.15/locales-all.global.min.js",

    "https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js",

    "https://cdn.jsdelivr.net/npm/chart.js@4.4.7/dist/chart.umd.min.js",

    "https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.min.mjs",

    "https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.worker.min.mjs"

];

/* RECURSOS PERMITIDOS */

const ARCHIVOS_PERMITIDOS = new Set(

    ARCHIVOS.map(archivo =>

        new URL(
            archivo,
            self.registration.scope
        ).pathname

    )

);

const RECURSOS_PERMITIDOS = new Set(
    RECURSOS
);

/* INSTALACIÓN */

self.addEventListener("install", evento => {

    evento.waitUntil(

        (async () => {

            const cache = await caches.open(CACHE);

            await cache.addAll(

                ARCHIVOS.map(archivo =>

                    new Request(

                        new URL(
                            archivo,
                            self.registration.scope
                        ),

                        {
                            cache: "reload"
                        }

                    )

                )

            );

            await Promise.allSettled(

                RECURSOS.map(recurso =>
                    cache.add(recurso)
                )

            );

            console.log(
                "Coro Angelus instalado:",
                VERSION
            );

        })()

    );

});

/* ACTIVACIÓN */

self.addEventListener("activate", evento => {

    evento.waitUntil(

        (async () => {

            const cachesExistentes =
                await caches.keys();

            await Promise.all(

                cachesExistentes

                    .filter(nombre =>

                        nombre.startsWith(PREFIJO) &&
                        nombre !== CACHE

                    )

                    .map(nombre =>
                        caches.delete(nombre)
                    )

            );

            await self.clients.claim();

            console.log(
                "Coro Angelus activado:",
                VERSION
            );

        })()

    );

});

/* IDENTIFICAR ARCHIVOS LOCALES */

function esArchivoLocal(url) {

    return (

        url.origin === self.location.origin &&

        ARCHIVOS_PERMITIDOS.has(url.pathname)

    );

}

/* IDENTIFICAR RECURSOS EXTERNOS */

function esRecursoExterno(url) {

    const direccion =
        url.origin + url.pathname;

    if (RECURSOS_PERMITIDOS.has(direccion)) {

        return true;

    }

    if (

        url.origin === "https://fonts.googleapis.com" &&

        url.pathname === "/css2" &&

        url.searchParams.get("family")
            ?.startsWith("Inter:")

    ) {

        return true;

    }

    if (

        url.origin === "https://fonts.gstatic.com" &&

        url.pathname.startsWith("/s/inter/")

    ) {

        return true;

    }

    return false;

}

/* GUARDAR EN CACHÉ */

async function guardarEnCache(
    solicitud,
    respuesta
) {

    if (!respuesta || !respuesta.ok) {

        return;

    }

    try {

        const cache = await caches.open(CACHE);

        await cache.put(

            solicitud,

            respuesta.clone()

        );

    } catch (error) {

        console.warn(
            "No se pudo guardar el recurso:",
            error
        );

    }

}

/* CONSULTAR CACHÉ */

async function consultarCache(
    solicitud,
    ignorarParametros = false
) {

    const cache = await caches.open(CACHE);

    return await cache.match(

        solicitud,

        {
            ignoreSearch: ignorarParametros
        }

    );

}

/* RESPUESTA SIN INTERNET */

function respuestaSinConexion() {

    return new Response(

        "Recurso no disponible sin conexión.",

        {
            status: 503,

            headers: {

                "Content-Type":
                    "text/plain; charset=UTF-8"

            }

        }

    );

}

/* PANTALLA SIN CONEXIÓN */

function paginaSinConexion() {

    return new Response(

        `<!DOCTYPE html>
        <html lang="es-MX">

        <head>

            <meta charset="UTF-8">

            <meta name="viewport"
                  content="width=device-width,
                  initial-scale=1.0">

            <meta name="theme-color"
                  content="#06152D">

            <title>Coro Angelus</title>

            <style>

                * {
                    box-sizing: border-box;
                }

                body {
                    margin: 0;
                    min-height: 100vh;
                    min-height: 100dvh;
                    display: grid;
                    place-items: center;
                    background: #06152D;
                    color: white;
                    font-family: Arial, sans-serif;
                    padding: 25px;
                    text-align: center;
                }

                main {
                    width: 100%;
                    max-width: 400px;
                    padding: 30px 22px;
                    border-radius: 22px;
                    background: #102C50;
                }

                h1 {
                    color: #D4AF37;
                }

                p {
                    line-height: 1.7;
                    color: #EAD5A5;
                }

                button {
                    width: 100%;
                    border: none;
                    border-radius: 12px;
                    background: #D4AF37;
                    color: #06152D;
                    padding: 16px;
                    font-size: 16px;
                    font-weight: bold;
                    cursor: pointer;
                }

            </style>

        </head>

        <body>

            <main>

                <h1>Coro Angelus</h1>

                <h2>Sin conexión</h2>

                <p>
                    Esta página todavía no está
                    disponible sin internet.
                    Conéctate a una red e intenta
                    nuevamente.
                </p>

                <button onclick="location.reload()">
                    Reintentar
                </button>

            </main>

        </body>

        </html>`,

        {

            status: 503,

            headers: {

                "Content-Type":
                    "text/html; charset=UTF-8"

            }

        }

    );

}

/* ESTRATEGIA: INTERNET PRIMERO */

async function redPrimero(solicitud) {

    try {

        const respuesta = await fetch(

            solicitud,

            {
                cache: "no-cache"
            }

        );

        if (respuesta.ok) {

            await guardarEnCache(
                solicitud,
                respuesta
            );

            return respuesta;

        }

        if (respuesta.status < 500) {

            return respuesta;

        }

        throw new Error(
            "Servidor no disponible."
        );

    } catch (error) {

        const guardado = await consultarCache(

            solicitud,

            true

        );

        if (guardado) {

            return guardado;

        }

        if (solicitud.mode === "navigate") {

            return paginaSinConexion();

        }

        return respuestaSinConexion();

    }

}

/* ESTRATEGIA: CACHÉ PRIMERO */

async function cachePrimero(solicitud) {

    const guardado = await consultarCache(
        solicitud
    );

    if (guardado) {

        return guardado;

    }

    try {

        const respuesta = await fetch(
            solicitud
        );

        if (respuesta.ok) {

            await guardarEnCache(
                solicitud,
                respuesta
            );

        }

        return respuesta;

    } catch (error) {

        return respuestaSinConexion();

    }

}

/* INTERCEPTAR SOLICITUDES */

self.addEventListener("fetch", evento => {

    const solicitud = evento.request;

    if (solicitud.method !== "GET") {

        return;

    }

    /* NO INTERCEPTAR SOLICITUDES PRIVADAS */

    if (

        solicitud.headers.has("Authorization") ||

        solicitud.headers.has("Range")

    ) {

        return;

    }

    const url = new URL(solicitud.url);

    if (

        url.protocol !== "https:" &&

        url.protocol !== "http:"

    ) {

        return;

    }

    const local = esArchivoLocal(url);

    const externo = esRecursoExterno(url);

    if (!local && !externo) {

        return;

    }

    /* PÁGINAS HTML */

    if (

        local &&

        (

            solicitud.mode === "navigate" ||

            url.pathname.endsWith(".html")

        )

    ) {

        evento.respondWith(

            redPrimero(solicitud)

        );

        return;

    }

    /* ARCHIVOS ACTUALIZABLES */

    if (

        local &&

        /\.(js|css|json|pdf)$/i.test(
            url.pathname
        )

    ) {

        evento.respondWith(

            redPrimero(solicitud)

        );

        return;

    }

    /* IMÁGENES, LIBRERÍAS Y FUENTES */

    evento.respondWith(

        cachePrimero(solicitud)

    );

});

/* ACTUALIZACIONES DE LA APLICACIÓN */

self.addEventListener("message", evento => {

    const mensaje = evento.data;

    if (

        mensaje === "ACTUALIZAR_APP" ||

        mensaje?.tipo === "ACTUALIZAR_APP" ||

        mensaje?.type === "SKIP_WAITING"

    ) {

        evento.waitUntil(

            self.skipWaiting()

        );

    }

});
