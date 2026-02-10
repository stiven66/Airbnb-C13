document.addEventListener("DOMContentLoaded", () => {
  const token = localStorage.getItem("token");
  const reservasContainer = document.getElementById("reservas-container");
  const meta = document.getElementById("reservas-meta");
  const notify = document.getElementById("notify");

  async function cargarReservas(from, to) {
    let url = "http://localhost:3000/reservas/todas";
    if (from || to) {
      const params = new URLSearchParams();
      if (from) params.append("from", from);
      if (to) params.append("to", to);
      url += "?" + params.toString();
    }

    const res = await fetch(url, {
      headers: { "Authorization": `Bearer ${token}` }
    });

    if (!res.ok) {
      reservasContainer.innerHTML = "<p>Error al cargar reservas</p>";
      return;
    }

    const reservas = await res.json();

    if (reservas.length > 0) {
        const ultima = reservas[reservas.length - 1];
        meta.textContent = "Última actualización: " + ultima.fechaInicio;
    } else {
        meta.textContent = "Última actualización: —";
    }


    if (reservas.length > 0) {
      const ultima = reservas[reservas.length - 1]; // última reserva en la lista
      notify.style.display = "block";
      notify.innerHTML = ` Nueva reserva recibida:<br>
      Usuario: ${ultima.usuario?.nombre} (${ultima.usuario?.email})<br>
      Tipo: ${ultima.tipo}<br>
      Desde: ${ultima.fechaInicio} - Hasta: ${ultima.fechaFin} `;
    } else {
      notify.style.display = "none";
    }

    reservasContainer.innerHTML = reservas.map(r => `
        <div class="reserva-item">
            <p><strong>Usuario:</strong> ${r.usuario?.nombre} (${r.usuario?.email})</p>
            <p><strong>Tipo:</strong> ${r.tipo}</p>
            <p><strong>Desde:</strong> ${r.fechaInicio}</p>
            <p><strong>Hasta:</strong> ${r.fechaFin}</p>
            <button class="delete-btn" data-id="${r.id}">Eliminar</button>
            <button class="whatsapp-btn" data-phone="${r.usuario?.telefono || ''}">
                <i class="fab fa-whatsapp"></i>
            </button>
        </div>
    `).join("");

    // Botones eliminar
    document.querySelectorAll(".delete-btn").forEach(btn => {
    btn.addEventListener("click", async (e) => {
        const id = e.target.dataset.id;
        const res = await fetch(`http://localhost:3000/reservas/${id}`, {
            method: "DELETE",
            headers: { "Authorization": `Bearer ${token}` }
        });
        if (res.ok) {
            alert("Reserva eliminada correctamente");
            cargarReservas(); // refresca lista
        } else {
            alert("Error al eliminar la reserva");
        }
    });
    });

    // Botones WhatsApp
    document.querySelectorAll(".whatsapp-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
        let phone = e.currentTarget.dataset.phone;
        if (!phone) {
            alert("Este usuario no tiene teléfono registrado");
            return;
        }

        // 🔹 Si el número no empieza con 57, lo agregamos 
        if (!phone.startsWith("57")) { 
            phone = "57" + phone; 
        }
        // Abre WhatsApp Web con el número
        window.open(`https://wa.me/${phone}`, "_blank");
    });
    });
  }

  // Botón filtrar
  document.getElementById("filter-btn").addEventListener("click", () => {
    const from = document.getElementById("from").value;
    const to = document.getElementById("to").value;
    cargarReservas(from, to);
  });

  // Botón actualizar
  document.getElementById("refresh-btn").addEventListener("click", () => {
    cargarReservas();
  });

  // Cargar al inicio
  cargarReservas();
});
