const loginDiv = document.getElementById("login")
const privateDiv = document.getElementById("private")
const btnLogin = document.getElementById("btnLogin")
const btnLogout = document.getElementById("logout")
const btnClear = document.getElementById("clearStorage")
const msg = document.getElementById("msg")

// Revisar si ya está logueado al cargar la página
if (localStorage.getItem("logged") === "true") {
  mostrarPrivado()
}

// Evento: Ingresar
btnLogin.addEventListener("click", () => {
  const u = document.getElementById("user").value
  const p = document.getElementById("pass").value

  if (u && p) {
    localStorage.setItem("logged", "true")
    localStorage.setItem("username", u)
    mostrarPrivado()
  } else {
    alert("Debes ingresar usuario y contraseña")
  }
})

// Evento: Limpiar todo el localStorage
btnClear.addEventListener("click", () => {
  localStorage.clear()
  mostrarLogin()
})

function mostrarPrivado() {
  loginDiv.style.display = "none"
  privateDiv.style.display = "block"
  msg.textContent = "Bienvenido, " + (localStorage.getItem("username") || "usuario")
}

function mostrarLogin() {
  loginDiv.style.display = "block"
  privateDiv.style.display = "none"
}



