

document.addEventListener('DOMContentLoaded', function() {
    // 1. Obtener referencias a los elementos
    const profileBtn = document.getElementById('perfil');
    const profileMenu = document.getElementById('funciones');

    // 2. Función para alternar la visibilidad del menú al hacer clic en el botón
    profileBtn.addEventListener('click', function() {
        // La función toggle() de classList añade la clase si no existe, y la quita si existe.
    profileMenu.classList.toggle('hidden');
    });

    // 3. Opcional: Ocultar el menú cuando el usuario hace clic fuera de él
    document.addEventListener('click', function(event) {
        // Verificar si el clic NO fue dentro del botón Y NO fue dentro del menú
        if (!profileMenu.contains(event.target) && !profileBtn.contains(event.target)) {
            // Si el menú NO tiene la clase 'hidden', significa que está visible, así que la añadimos para ocultarlo
            if (!profileMenu.classList.contains('hidden')) {
                profileMenu.classList.add('hidden');
            }
        }

    });
});