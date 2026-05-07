const logincontroller = {
    usercorrecto: "admin",
    passcorrecto: "1234",

    init: function() {
        const formulario = document.getElementById('form-login');
        if (formulario) {
            formulario.addEventListener('submit', (e) => {
                e.preventDefault();
                this.validar();
            });
        }
    },

    // validacion de usuario y pass
    validar: function() {
        const user = document.getElementById('usuario').value;
        const pass = document.getElementById('password').value;

        if (user === this.usercorrecto && pass === this.passcorrecto) {
            alert("acceso correcto. ¡bienvenido!");
            window.location.href = "../index.html";
        } else {
            alert("usuario o contrasena incorrectos.");
        }
    }
};

document.addEventListener('DOMContentLoaded', () => logincontroller.init());
