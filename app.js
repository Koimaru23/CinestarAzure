import { initializeApp } from "https://www.gstatic.com/firebasejs/12.11.0/firebase-app.js";
import { getFirestore, collection, getDocs } from "https://www.gstatic.com/firebasejs/12.11.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyDVFSjxbiqtujsngHguWxa0sbib6n9xxgM",
    authDomain: "onpefirebase-f55db.firebaseapp.com",
    projectId: "onpefirebase-f55db",
    storageBucket: "onpefirebase-f55db.firebasestorage.app",
    messagingSenderId: "423553665148",
    appId: "1:423553665148:web:f3af8749785cd082e921f9",
    measurementId: "G-EK10270Q32"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

async function cargardeparta() {
    const tabla = document.getElementById("resultados");
    if (!tabla) return;

    const seleccion = ["nacional", "extranjero"];

    let html = `
        <tr class="titulo_tabla">
            <td>DEPARTAMENTO</td>
            <td>TOTAL ASISTENTES</td>
            <td>% TOTAL ASISTENTES</td>
            <td>TOTAL AUSENTES</td>
            <td>% TOTAL AUSENTES</td>
            <td>ELECTORES HÁBILES</td>
        </tr>`;

    for (const nombreSeleccion of seleccion) {
        try {
            const querySnapshot = await getDocs(collection(db, nombreSeleccion));
            querySnapshot.forEach((datos) => {
                const d = datos.data();
                html += `<tr onclick="location.href='./participacion_total.html?id=nacional,'" onmouseover="this.style.cursor = &quot;pointer&quot;; this.style.color = &quot;grey&quot;" onmouseout="this.style.color = &quot;black&quot;" style="cursor: pointer; color: black;">
                        <td>${d.DPD}</td>
                        <td>${d.TA}</td>
                        <td>${d.PTA}%</td>
                        <td>${d.TV}%</td>
                        <td>${d.PTV}%</td>
                        <td>${d.EH}%</td>
                    </tr>`;
            });
        } catch (error) {
            console.error("Error en la coleccion " + nombreSeleccion, error);
        }
    }
    
    tabla.innerHTML = html;
}

cargardeparta();