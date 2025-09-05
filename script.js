// Validación básica del formulario
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault(); // Evita que se recargue la página

  const nombre = document.getElementById('nombre').value.trim();
  const email = document.getElementById('email').value.trim();
  const mensaje = document.getElementById('mensaje').value.trim();
  const formMensaje = document.getElementById('formMensaje');

  if (nombre === '' || email === '' || mensaje === '') {
    formMensaje.textContent = 'Por favor, completa todos los campos.';
    formMensaje.style.color = 'red';
  } else {
    formMensaje.textContent = '¡Mensaje enviado correctamente!';
    formMensaje.style.color = 'green';

    // Aquí podrías enviar el formulario a un servidor si quisieras

    // Limpiar el formulario
    document.getElementById('contactForm').reset();
  }
});
