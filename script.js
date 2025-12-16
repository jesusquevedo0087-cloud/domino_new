document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('signup-form');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');

    form.addEventListener('submit', function(event) {
        event.preventDefault(); // Detiene el envío real del formulario

        // Validaciones mínimas de front-end
        let isValid = true;
        let message = '';

        if (!emailInput.value.includes('@') || !emailInput.value.includes('.')) {
            isValid = false;
            message = 'Por favor, introduce un correo electrónico válido.';
        } else if (passwordInput.value.length < 8) {
            isValid = false;
            message = 'La contraseña debe tener al menos 8 caracteres.';
        }

        if (isValid) {
            // --- SIMULACIÓN DE REGISTRO EXITOSO ---
            // Aquí iría el código para enviar los datos a un servidor (futuro)
            
            // Simulación de éxito sin BD
            alert(`🎉 ¡Registro exitoso! 🎉\n\nBienvenido, ${emailInput.value}.\nTu bono ha sido activado.\n(Datos no guardados, es una simulación.)`);
            
            // Limpiar el formulario
            form.reset();
            
        } else {
            // Muestra el mensaje de error
            alert(`Error de Registro: ${message}`);
        }
    });
    
    // JS para manejar animaciones en scroll (opcional para juniors)
    // Esto asegura que las animaciones se vean bien
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1 // 10% del elemento visible
    });

    // Observa los elementos que usarán una animación simple de fade-in
    document.querySelectorAll('.animate-fade-in').forEach(element => {
        element.style.opacity = 0; // Ocultar inicialmente
        observer.observe(element);
    });
});