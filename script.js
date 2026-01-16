const nombre = document.getElementById("nombre");
const correo = document.getElementById("correo");
const password = document.getElementById("password");
const confirmar = document.getElementById("confirmar");
const edad = document.getElementById("edad");
const btnEnviar = document.getElementById("btnEnviar");

function validarFormulario() {
    let valido = true;

    // Nombre
    if (nombre.value.length >= 3) {
        nombre.className = "valido";
        errorNombre.textContent = "";
    } else {
        nombre.className = "invalido";
        errorNombre.textContent = "Mínimo 3 caracteres";
        valido = false;
    }

    // Correo
    const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (regexCorreo.test(correo.value)) {
        correo.className = "valido";
        errorCorreo.textContent = "";
    } else {
        correo.className = "invalido";
        errorCorreo.textContent = "Correo inválido";
        valido = false;
    }

    // Contraseña
    const regexPass = /^(?=.*[0-9])(?=.*[!@#$%^&*]).{8,}$/;
    if (regexPass.test(password.value)) {
        password.className = "valido";
        errorPassword.textContent = "";
    } else {
        password.className = "invalido";
        errorPassword.textContent = "8 caracteres, número y especial";
        valido = false;
    }

    // Confirmar
    if (password.value === confirmar.value && confirmar.value !== "") {
        confirmar.className = "valido";
        errorConfirmar.textContent = "";
    } else {
        confirmar.className = "invalido";
        errorConfirmar.textContent = "No coinciden";
        valido = false;
    }

    // Edad
    if (edad.value >= 18) {
        edad.className = "valido";
        errorEdad.textContent = "";
    } else {
        edad.className = "invalido";
        errorEdad.textContent = "Debe ser mayor de edad";
        valido = false;
    }

    btnEnviar.disabled = !valido;
}

nombre.addEventListener("input", validarFormulario);
correo.addEventListener("input", validarFormulario);
password.addEventListener("input", validarFormulario);
confirmar.addEventListener("input", validarFormulario);
edad.addEventListener("input", validarFormulario);

document.getElementById("formulario").addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Formulario enviado correctamente ✅");
});
