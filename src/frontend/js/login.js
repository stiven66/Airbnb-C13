document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  try {
    const response = await fetch("http://localhost:3000/users/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();
    console.log("Respuesta login:", data); // 👀 revisa en consola

    if (data.success && data.access_token) {
      localStorage.setItem("token", data.access_token);
      console.log("Token guardado:", data.access_token);

      if (data.rol === "ADMIN") {
        window.location.href = "dashboard.admin.html";
      } else {
        window.location.href = "dashboard.user.html";
      }
    } else {
      alert(data.message || "Credenciales inválidas");
    }
  } catch (err) {
    console.error(err);
    alert("Error al conectar con el servidor");
  }
});

document.getElementById("googleLogin").addEventListener("click", () => {
  // Redirige al backend para iniciar login con Google
  window.location.href = "http://localhost:3000/auth/google";
});

// 📥 Capturar token si backend redirige con ?token=XYZ&rol=ROL 
const urlParams = new URLSearchParams(window.location.search); 
const token = urlParams.get("token"); 
const rol = urlParams.get("rol"); 
if (token) { 
  localStorage.setItem("token", token); 
  console.log("Token guardado desde Google:", token); 
  if (rol === "ADMIN") { 
    window.location.href = "dashboard.admin.html"; 
  } else { 
    window.location.href = "dashboard.user.html"; 
  } 
}