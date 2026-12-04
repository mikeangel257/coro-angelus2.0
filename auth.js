
import { auth } from "./firebase.js";

import {
    onAuthStateChanged,
    signInWithEmailAndPassword,
    signOut,
    sendPasswordResetEmail
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";

// ADMINISTRADORES AUTORIZADOS

const administradores = [
    "bknInqThYxXJSjkdkrxL1oq9b3D2",
    "x9hqKZL5HtSvtgDly7oMtyYd0Nm1"
];

// VERIFICAR ADMINISTRADOR

export function esAdministrador(usuario) {
    return usuario !== null &&
        administradores.includes(usuario.uid);
}

// INICIAR SESIÓN

export async function iniciarSesion(correo, password) {

    const credencial = await signInWithEmailAndPassword(
        auth,
        correo.trim(),
        password
    );

    if (!esAdministrador(credencial.user)) {

        await signOut(auth);

        throw new Error("No tienes autorización para acceder.");
    }

    return credencial.user;
}

// PROTEGER PÁGINAS PRIVADAS

export function protegerPagina(callback) {

    document.body.style.visibility = "hidden";

    return onAuthStateChanged(auth, async (usuario) => {

        if (!usuario) {
            window.location.replace("index.html");
            return;
        }

        if (!esAdministrador(usuario)) {
            await signOut(auth);
            window.location.replace("index.html");
            return;
        }

        document.body.style.visibility = "visible";

        if (typeof callback === "function") {
            await callback(usuario);
        }

    });
}

// VERIFICAR SESIÓN EXISTENTE

export function verificarSesion() {

    return onAuthStateChanged(auth, async (usuario) => {

        if (!usuario) return;

        if (esAdministrador(usuario)) {

            window.location.replace("inicio.html");

        } else {

            await signOut(auth);

        }

    });
}

// OBTENER USUARIO ACTUAL

export function obtenerUsuario() {
    return auth.currentUser;
}

// OBTENER NOMBRE

export function obtenerNombre() {

    const usuario = auth.currentUser;

    if (!usuario) return "";

    return usuario.displayName || usuario.email;

}

// OBTENER PERFIL

export function obtenerPerfil() {

    const usuario = auth.currentUser;

    if (!usuario) return null;

    return {
        uid: usuario.uid,
        nombre: usuario.displayName || usuario.email,
        correo: usuario.email,
        rol: "Administrador",
        correoVerificado: usuario.emailVerified
    };

}

// RECUPERAR CONTRASEÑA

export async function recuperarPassword(correo) {

    if (!correo.trim()) {
        throw new Error("Ingresa tu correo electrónico.");
    }

    await sendPasswordResetEmail(auth, correo.trim());

}

// CERRAR SESIÓN

export async function cerrarSesion() {

    await signOut(auth);

    window.location.replace("index.html");

}

// CONFIGURAR BOTÓN DE SALIDA

export function configurarCerrarSesion(
    id = "btnCerrarSesion"
) {

    const boton = document.getElementById(id);

    if (!boton) return;

    boton.addEventListener("click", async () => {

        if (!confirm("¿Deseas cerrar sesión?")) return;

        try {

            await cerrarSesion();

        } catch (error) {

            alert("No se pudo cerrar sesión.");

        }

    });

}
