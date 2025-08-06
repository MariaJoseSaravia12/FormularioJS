// Contador de caracteres y límite
const descripcion = document.getElementById("descripcion");
const contador = document.getElementById("contador");

// Mensaje de aviso maximo
let avisoMaximo = document.getElementById("aviso-maximo");
if (!avisoMaximo) {
  avisoMaximo = document.createElement("div");
  avisoMaximo.id = "aviso-maximo";
  avisoMaximo.style.color = "red";
  avisoMaximo.style.fontSize = "0.9rem";
  avisoMaximo.style.display = "none";
  descripcion.parentNode.appendChild(avisoMaximo);
}

descripcion.addEventListener("input", () => {
  const longitud = descripcion.value.length;

  if (longitud > 300) {
    descripcion.value = descripcion.value.slice(0, 300);
  }

  const actual = descripcion.value.length;
  contador.textContent = actual;

  // Cambiar color del contador y mostrar aviso
  if (actual >= 300) {
    contador.classList.remove("text-primary");
    contador.classList.add("text-danger");
    avisoMaximo.textContent = "Has alcanzado el máximo de 300 caracteres.";
    avisoMaximo.style.display = "block";
  } else {
    contador.classList.remove("text-danger");
    contador.classList.add("text-primary");
    avisoMaximo.style.display = "none";
  }
});

// Foco en el primer campo al cargar
window.onload = () => {
  document.getElementById("nombre").focus();
};

const formulario = document.getElementById("formulario");
const graciasMensaje = document.getElementById("graciasMensaje");

// Validación del formulario
function validarFormulario() {
  let valido = true;

  const campos = [
    { id: "nombre", tipo: "texto", min: 3, soloLetras: true },
    { id: "apellido", tipo: "texto", min: 3, soloLetras: true },
    { id: "telefono", tipo: "texto", esTelefono: true }, // no obligatorio
    { id: "email", tipo: "email" },
    { id: "contacto-tipo", tipo: "select" },
    { id: "asunto", tipo: "texto", min: 3 },
    { id: "descripcion", tipo: "textarea", min: 10 },
  ];

  campos.forEach(({ id, tipo, min, soloLetras, esTelefono }) => {
    const campo = document.getElementById(id);
    const mensajeError = campo.nextElementSibling;

    // Limpiar estados anteriores
    campo.classList.remove("campo-invalido");
    mensajeError.style.display = "none";

    let invalido = false;
    let mensaje = "";
    const valor = campo.value.trim();

    // Validaciones para texto o textarea
    if (tipo === "texto" || tipo === "textarea") {
      if (!valor && (id !== "telefono")) {
        // Solo aplica si el campo es obligatorio (todos menos teléfono)
        invalido = true;
        mensaje = "Este campo es obligatorio.";
      } else if (min && valor.length < min && valor !== "") {
        invalido = true;
        mensaje = `Debe tener al menos ${min} caracteres.`;
      } else if (soloLetras && !/^[a-zA-ZÁÉÍÓÚáéíóúÑñ\s]+$/.test(valor)) {
        invalido = true;
        mensaje = "Solo se permiten letras y espacios.";
      } else if (esTelefono && valor !== "" && !/^\d{6,15}$/.test(valor)) {
        invalido = true;
        mensaje = "El teléfono debe contener solo números y tener entre 6 y 15 dígitos.";
      }
    }

    // Validación para email
    if (tipo === "email") {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!valor) {
        invalido = true;
        mensaje = "El email es obligatorio.";
      } else if (!emailRegex.test(valor)) {
        invalido = true;
        mensaje = "El email no es válido.";
      }
    }

    // Validación para select
    if (tipo === "select" && !valor) {
      invalido = true;
      mensaje = "Debe seleccionar una opción.";
    }

    if (invalido) {
      campo.classList.add("campo-invalido");
      mensajeError.textContent = mensaje;
      mensajeError.style.display = "block";
      valido = false;
    }
  });

  return valido;
}

//Envio de formulario + Ajax
formulario.addEventListener("submit", (event) => {
  event.preventDefault();

  if (validarFormulario()) {
    const formData = new FormData(formulario);

    fetch("mensaje.php", {
      method: "POST",
      body: formData,
    })
      .then((response) => {
        if (!response.ok) throw new Error("Error al enviar el formulario");
        return response.text();
      })
      .then((mensaje) => {
        graciasMensaje.innerHTML = `
          <span style="font-size: 2rem;">🎉</span> ${mensaje}`;
        graciasMensaje.style.display = "block";

        formulario.reset();
        contador.textContent = "0";
        contador.classList.remove("text-danger");
        contador.classList.add("text-primary");

        const avisoMaximo = document.getElementById("aviso-maximo");
         if (avisoMaximo) {
         avisoMaximo.style.display = "none";
         }
        const campos = formulario.querySelectorAll("input, select, textarea");
        campos.forEach((c) => c.classList.remove("campo-invalido"));

        const errores = formulario.querySelectorAll(".invalid-feedback");
        errores.forEach((e) => (e.style.display = "none"));

        setTimeout(() => {
          graciasMensaje.style.display = "none";
        }, 5000);
      })
      .catch((error) => {
        console.error("Error al enviar:", error);
      });
  }
});
