document.addEventListener("DOMContentLoaded", async () => {
  const token = localStorage.getItem("token");

  // Cargar reservas del usuario
  const res = await fetch("http://localhost:3000/reservas/mis-reservas", {
    headers: { "Authorization": `Bearer ${token}` }
  });

  const reservas = await res.json();
  console.log("Respuesta reservas:", reservas); // 👀 revisa qué devuelve el backend

  const container = document.getElementById("reservas-container");

  // ✅ Validar que reservas sea un array antes de usar map
  if (!Array.isArray(reservas)) {
    container.innerHTML = "<p>No se pudieron cargar las reservas. Verifica tu sesión.</p>";
    return;
  }

  container.innerHTML = reservas.map(r => `
    <div>
      <p>Tipo: ${r.tipo}</p>
      <p>Desde: ${r.fechaInicio}</p>
      <p>Hasta: ${r.fechaFin}</p>
    </div>
  `).join("");

  // Crear nueva reserva
  document.getElementById("create-reservation-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const tipo = document.getElementById("roomType").value;
    const fechaInicio = document.getElementById("startDate").value;
    const fechaFin = document.getElementById("endDate").value;

    const res = await fetch("http://localhost:3000/reservas/crear", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify({ tipo, fechaInicio, fechaFin })
    });

    const data = await res.json();
    document.getElementById("message").textContent = data.success
      ? "Reserva creada con éxito"
      : data.message;
  });
});
