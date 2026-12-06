// Función reutilizable para todos los carruseles.
function crearCarrusel(carrusel) {

    const pista = carrusel.querySelector('.carrusel-pista');
    const anterior = carrusel.querySelector('[data-prev]');
    const siguiente = carrusel.querySelector('[data-next]');
    const controles = carrusel.querySelector('.carrusel-controles');

    // Activamos el carrusel y mostramos los botones.
    carrusel.classList.add('is-ready');
    controles.hidden = false;
    carrusel.querySelector('[data-dots]').hidden = true;

    // Evita movimientos simultáneos.
    let moviendo = false;

    function mover(direccion) {

        if (moviendo) return;
        moviendo = true;

        // Calculamos la distancia de una tarjeta.
        const distancia = pista.children[1].offsetLeft
                        - pista.children[0].offsetLeft;

        // Si retrocedemos, ponemos la última tarjeta al inicio.
        if (direccion === -1) {
            pista.classList.add('no-transition');
            pista.prepend(pista.lastElementChild);
            pista.style.transform = `translateX(-${distancia}px)`;
        }

        // Aplicamos la posición inicial.
        pista.getBoundingClientRect();

        // Activamos la animación de desplazamiento.
        pista.classList.remove('no-transition');

        pista.style.transform = direccion === 1
            ? `translateX(-${distancia}px)`
            : 'translateX(0)';

        // Reorganizamos las tarjetas al terminar la animación.
        setTimeout(function () {

            pista.classList.add('no-transition');

            if (direccion === 1) {
                pista.append(pista.firstElementChild);
            }

            pista.style.transform = 'translateX(0)';
            moviendo = false;

        }, 400);
    }

    // Botón anterior.
    anterior.addEventListener('click', function () {
        mover(-1);
    });

    // Botón siguiente.
    siguiente.addEventListener('click', function () {
        mover(1);
    });
}

// Ejecutamos la función para todos los carruseles.
document.querySelectorAll('[data-carousel]')
    .forEach(crearCarrusel);