document.addEventListener('DOMContentLoaded', () => {
  const boton = document.querySelector('button');

  // Sonido de suspenso
  const suspenso = new Audio('https://www.soundjay.com/misc/sounds/suspense-01.mp3');

  // Mensaje + efectos + sonido al hacer clic
  boton.addEventListener('click', () => {
    // Mensaje
    alert('Veo que sí 😏… si quieres me lo confirmas por WhatsApp 📱');

    // Efecto temblor
    boton.style.animation = 'shake 0.5s';
    setTimeout(() => {
      boton.style.animation = ''; // vuelve al estado original
    }, 500);

    // Cambio momentáneo de color
    boton.style.backgroundColor = '#ff0000';
    setTimeout(() => {
      boton.style.backgroundColor = '#8b0000';
    }, 300);

    // Reproducir sonido de suspenso
    suspenso.currentTime = 0;
    suspenso.play();
  });

  // Título parpadeante adicional (opcional, ya controlado por CSS)
  const titulo = document.querySelector('h1');
  setInterval(() => {
    const colores = ['#ff0000', '#000000', '#ff3333'];
    titulo.style.color = colores[Math.floor(Math.random() * colores.length)];
  }, 300);
});