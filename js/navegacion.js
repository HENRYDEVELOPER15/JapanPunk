// Seleccionamos los elementos del HTML.
const menu = document.querySelector('.menu');
const hamburguesa = document.querySelector('.menu-movil');
const desplegable = document.querySelector('.menu-desplegable');
const botonSubmenu = document.querySelector('.menu-disparador');
const submenu = document.querySelector('.submenu');

// Habilitamos los estilos de navegación.
document.documentElement.classList.add('js');

// Función para mostrar u ocultar el submenú.
function mostrarSubmenu(abierto) {
    submenu.hidden = !abierto;
    botonSubmenu.setAttribute('aria-expanded', abierto);
}

// El submenú empieza cerrado.
mostrarSubmenu(false);

// Evento del menú hamburguesa.
hamburguesa.addEventListener('click', function () {
    const abierto = menu.classList.toggle('is-open');
    hamburguesa.setAttribute('aria-expanded', abierto);

    if (!abierto) {
        mostrarSubmenu(false);
    }
});

// Mostrar el submenú al ingresar el cursor.
desplegable.addEventListener('mouseover', function () {
    if (window.matchMedia('(min-width: 1200px) and (hover: hover)').matches) {
        mostrarSubmenu(true);
    }
});

// Ocultar el submenú al retirar el cursor.
desplegable.addEventListener('mouseout', function (evento) {
    if (window.matchMedia('(min-width: 1200px) and (hover: hover)').matches) {
        if (!desplegable.contains(evento.relatedTarget)) {
            mostrarSubmenu(false);
        }
    }
});

// Abrir y cerrar el submenú mediante clic.
botonSubmenu.addEventListener('click', function () {
    mostrarSubmenu(submenu.hidden);
});