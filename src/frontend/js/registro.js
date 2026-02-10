document.querySelector("form").addEventListener("submit", async (e) => {
  e.preventDefault();

  const nombre = document.getElementById("name").value;
  const email = document.getElementById("emailr").value;
  const password = document.getElementById("passwordr").value;
  const confirmPassword = document.getElementById("confirm-passwordr").value;
  const telefono = document.getElementById("telefono").value;

  const mensajeDiv = document.getElementById("mensaje");
  mensajeDiv.textContent = "Procesando registro..."; // mensaje temporal
  
  try {
    const response = await fetch("http://localhost:3000/users/registro", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nombre, email, password, confirmPassword, telefono }),
    });

    const data = await response.json();

    // Mostrar mensaje dinámico
    mensajeDiv.textContent = data.mensaje;

    // Opcional: estilos según éxito o error
    if (data.mensaje.includes("éxito")) {
      mensajeDiv.style.color = "green";
    } else {
      mensajeDiv.style.color = "red";
    }
  } catch (error) {
    mensajeDiv.textContent = "Error de conexión con el servidor.";
    mensajeDiv.style.color = "red";
  }
});
