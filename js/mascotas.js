const gallerycontroller = {
    mascotas: {
        'img-leo': [
            '../img/mascotas/leo_inico.jpg',
            '../img/mascotas/leo (1).jpg',
            '../img/mascotas/leo (2).jpg'
        ],
        'img-homero': [
            '../img/mascotas/homero_inicio.png',
            '../img/mascotas/homero (1).png',
            '../img/mascotas/homero (2).png'
        ]
    },

    init: function() {
        this.setupclickevents();
    },

    setupclickevents: function() {
        const images = document.querySelectorAll('.img-cambio');
        images.forEach(img => {
            let i = 0;
            const fotos = this.mascotas[img.id];

            if (fotos) {
                // cambia a la siguiente imagen al hacer clic
                img.addEventListener('click', () => {
                    i = (i + 1) % fotos.length;
                    img.src = fotos[i];
                });
            }
        });
    }
};

document.addEventListener('DOMContentLoaded', () => gallerycontroller.init());
