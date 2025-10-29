
// Importar Firebase desde CDN
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.5.0/firebase-app.js";
import { getDatabase, ref, push } from "https://www.gstatic.com/firebasejs/10.5.0/firebase-database.js";

// Configuración del proyecto
const firebaseConfig = {
  apiKey: "AIzaSyCIXbNofbqq9FZeJrocA9lXcHXMhaM3FFA",
  authDomain: "calidadsoftware-c6acf.firebaseapp.com",
  projectId: "calidadsoftware-c6acf",
  storageBucket: "calidadsoftware-c6acf.firebasestorage.app",
  messagingSenderId: "804296140859",
  appId: "1:804296140859:web:12d78a8cbb628ea4cd141e"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);


document.getElementById("evaluacionForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const nombreApp = e.target.nombreApp.value;
  const funcionalidad = parseFloat(e.target.funcionalidad.value);
  const usabilidad = parseFloat(e.target.usabilidad.value);
  const fiabilidad = parseFloat(e.target.fiabilidad.value);
  const mantenibilidad = parseFloat(e.target.mantenibilidad.value);
  const eficiencia = parseFloat(e.target.eficiencia.value);

  const promedio =
    (funcionalidad + usabilidad + fiabilidad + mantenibilidad + eficiencia) / 5;

      const evaluacion = {
    nombreApp,
    funcionalidad,
    usabilidad,
    fiabilidad,
    mantenibilidad,
    eficiencia,
    promedio: promedio.toFixed(2),
    fecha: new Date().toISOString()
  };

  // Guardar en Firebase
  push(ref(db, "evaluaciones"), evaluacion);

    //esta parte muestra el resultado del fomrulario
  let mensaje = "";
  if (promedio >= 4.5) {
    mensaje = "Excelente calidad";
  } else if (promedio >= 3.5) {
    mensaje = "Buena calidad";
  } else if (promedio >= 2.5) {
    mensaje = "Calidad aceptable";
  } else {
    mensaje = "Calidad baja";
  }

  document.getElementById("resultadoEvaluacion").innerHTML = `
    <h3>Resultado de evaluación para "${nombreApp}"</h3>
    <p>Calificación final: <strong>${promedio.toFixed(2)} / 5</strong></p>
    <p>Interpretación: ${mensaje}</p>
  `;
});

import { onValue } from "https://www.gstatic.com/firebasejs/10.5.0/firebase-database.js";

function mostrarEvaluaciones() {
  const tablaDiv = document.getElementById("tablaEvaluaciones");
  const evaluacionesRef = ref(db, "evaluaciones");

  onValue(evaluacionesRef, (snapshot) => {
    const data = snapshot.val();
    if (!data) {
      tablaDiv.innerHTML = "<p>No hay evaluaciones registradas aún.</p>";
      return;
    }

    let tablaHTML = `
      <table border="1" cellpadding="6" cellspacing="0">
        <thead>
          <tr>
            <th>Aplicativo</th>
            <th>Funcionalidad</th>
            <th>Usabilidad</th>
            <th>Fiabilidad</th>
            <th>Mantenibilidad</th>
            <th>Eficiencia</th>
            <th>Promedio</th>
            <th>Fecha</th>
          </tr>
        </thead>
        <tbody>
    `;

   Object.values(data).forEach((registro) => {
  tablaHTML += `
    <tr>
      <td>${registro.nombreApp || "—"}</td>
      <td>${registro.funcionalidad ?? "—"}</td>
      <td>${registro.usabilidad ?? "—"}</td>
      <td>${registro.fiabilidad ?? "—"}</td>
      <td>${registro.mantenibilidad ?? "—"}</td>
      <td>${registro.eficiencia ?? "—"}</td>
      <td><strong>${registro.promedio ?? "—"}</strong></td>
      <td>${registro.fecha ? new Date(registro.fecha).toLocaleString() : "—"}</td>
    </tr>
  `;
});

    tablaHTML += "</tbody></table>";
    tablaDiv.innerHTML = tablaHTML;
  });
}

// Llamar la función al cargar la página
mostrarEvaluaciones();

