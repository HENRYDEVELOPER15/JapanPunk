
function initTourismFilters() {

    // Selecciona el idioma del mensaje de resultados.
    const text = (es, en) => document.documentElement.lang === 'en' ? en : es;

    // Busca el grupo de filtros. Si no existe, termina la función.
    const group = document.querySelector('[data-filters]');
    if (!group) return;

    // Selecciona los botones, destinos y contador de resultados.
    const buttons = [...group.querySelectorAll('[data-filter]')];
    const items = [...document.querySelectorAll('.galeria [data-category]')];
    const status = document.querySelector('[data-filter-status]');

    // Detecta el clic en cada botón.
    buttons.forEach(button => button.addEventListener('click', () => {

        // Obtiene la categoría seleccionada.
        const filter = button.dataset.filter;

        // Marca el botón seleccionado como activo.
        buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));

        // Oculta los destinos que no coinciden con la categoría.
        // La opción all muestra todos los destinos.
        items.forEach(item => {
            item.hidden = filter !== 'all' && !item.dataset.category.split(' ').includes(filter);
        });

        // Actualiza la cantidad de destinos visibles.
        status.textContent = `${items.filter(item => !item.hidden).length} ${text('destinos visibles', 'visible destinations')}`;
    }));
}

// Ejecuta la función de filtros.
initTourismFilters();