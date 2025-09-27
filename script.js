// --- CONFIGURACIÓN ---
const birthdayMonth = 12; // Mes del cumpleaños (1 para Enero, 12 para Diciembre)
const birthdayDay = 25;  // Día del cumpleaños
// ---------------------

function updateCountdown() {
    const now = new Date();
    const currentYear = now.getFullYear();

    // Creamos la fecha del próximo cumpleaños
    let nextBirthday = new Date(currentYear, birthdayMonth - 1, birthdayDay);
    
    // Si el cumpleaños de este año ya pasó, calculamos el del próximo año
    if (now > nextBirthday) {
        nextBirthday = new Date(currentYear + 1, birthdayMonth - 1, birthdayDay);
    }

    const timeRemaining = nextBirthday - now; // Milisegundos restantes

    // Cálculos para convertir milisegundos
    const days = Math.floor(timeRemaining / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeRemaining % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((timeRemaining % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeRemaining % (1000 * 60)) / 1000);

    const countdownElement = document.getElementById('countdown');

    if (timeRemaining < 0) {
        // En caso de que se actualice después del momento exacto del cumpleaños
        countdownElement.innerHTML = "¡Feliz Cumpleaños! 🎉";
        
        // Esperamos un segundo para reiniciar la cuenta al próximo año.
        setTimeout(updateCountdown, 1000); 
    } else if (days === 0 && hours === 0 && minutes === 0 && seconds === 0) {
        // Justo en el cumpleaños
         countdownElement.innerHTML = "¡Es Hoy! ¡Feliz Cumpleaños! 🎂";
    } else {
        // Mostramos la cuenta regresiva
        countdownElement.innerHTML = 
            `${days} días, ${hours} horas, ${minutes} minutos, ${seconds} segundos`;
    }
}

// Ejecutamos la función inmediatamente y luego cada segundo
updateCountdown();
setInterval(updateCountdown, 1000);