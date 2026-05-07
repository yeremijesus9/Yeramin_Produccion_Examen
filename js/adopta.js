const adoptacontroller = {
    init: function() {
        this.validarprivacidad();
    },

    // habilitar boton solo si se acepta la privacidad
    validarprivacidad: function() {
        const check = document.getElementById('privacidad');
        const btn = document.getElementById('btn-enviar');

        if (check && btn) {
            check.addEventListener('change', () => {
                btn.disabled = !check.checked;
            });
        }
    }
};

document.addEventListener('DOMContentLoaded', () => adoptacontroller.init());
