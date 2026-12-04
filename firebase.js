
import {
    initializeApp
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";

import {
    getAuth
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";

import {
    initializeFirestore,
    persistentLocalCache,
    persistentMultipleTabManager
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

// CONFIGURACIÓN DE FIREBASE

const firebaseConfig = {

    apiKey: "AIzaSyBqDwLNH7hbxowrn-SJ3za_uwxX9r1OneI",

    authDomain: "coro-angelus.firebaseapp.com",

    projectId: "coro-angelus",

    storageBucket: "coro-angelus.firebasestorage.app",

    messagingSenderId: "978797422020",

    appId: "1:978797422020:web:59411f4623a5520c85f091"

};

// INICIALIZAR FIREBASE

const app = initializeApp(firebaseConfig);

// AUTENTICACIÓN

const auth = getAuth(app);

// BASE DE DATOS CON ALMACENAMIENTO LOCAL

const db = initializeFirestore(app, {

    localCache: persistentLocalCache({

        tabManager: persistentMultipleTabManager()

    })

});

// EXPORTAR SERVICIOS

export { app, auth, db };
