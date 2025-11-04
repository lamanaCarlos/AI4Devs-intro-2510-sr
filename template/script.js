// script.js
// Lógica para invertir texto y actualizar la interfaz

// Esperamos a que el DOM esté cargado antes de manipular los elementos
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("reverseForm");
  const input = document.getElementById("textInput");
  const output = document.getElementById("output");
  const status = document.getElementById("status");
  const button = document.getElementById("reverseBtn");

  // Función pura: invierte una cadena respetando puntos de código Unicode
  const reverseString = (str) => Array.from(str).reverse().join("");

  // Actualiza la UI con el texto invertido
  const showReversed = (text) => {
    output.textContent = reverseString(text);
    status.textContent = `Texto invertido (${text.length} caracteres)`;
  };

  // Manejador del formulario: previene comportamiento por defecto y procesa
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const value = input.value;

    // Validación simple: si está vacío avisamos y limpiamos output
    if (value.length === 0) {
      output.textContent = "";
      status.textContent = "Introduce algún texto antes de invertir.";
      button.disabled = false;
      return;
    }

    // Deshabilitar botón brevemente para evitar dobles pulsaciones (mejora UX)
    button.disabled = true;
    status.textContent = "Procesando...";

    // Procesamos en una micro-tarea (intención de buena práctica)
    Promise.resolve()
      .then(() => {
        showReversed(value);
      })
      .finally(() => {
        button.disabled = false;
      });
  });

  // Mejora UX: limpiar el status cuando el usuario escribe
  input.addEventListener("input", () => {
    if (input.value.length === 0) {
      status.textContent = "";
      output.textContent = "";
    } else {
      status.textContent = `Preparado para invertir (${input.value.length} caracteres)`;
    }
  });

  // Accesibilidad: colocar foco inicial en el input
  input.focus();
});
