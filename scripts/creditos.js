document.addEventListener('DOMContentLoaded', () => {
    const tarjetasEquipo = document.querySelectorAll('.tarjeta-equipo');

    tarjetasEquipo.forEach((tarjeta) => {
        tarjeta.addEventListener('click', (e) => {
            if (e.target.closest('a')) return; // Permite abrir los enlaces normalmente
            tarjeta.classList.toggle('volteada');
        });
    });
});