const indexcontroller = {
    init: function() {
        this.mostrarfecha();
    },

    // fecha en el footer
    mostrarfecha: function() {
        const caja = document.getElementById('fecha-actual');
        if (caja) {
            const opciones = { weekday: 'long', day: 'numeric', month: 'long' };
            caja.textContent = new Date().toLocaleDateString('es-ES', opciones).toLowerCase();
        }
    }
};

document.addEventListener('DOMContentLoaded', () => indexcontroller.init());
