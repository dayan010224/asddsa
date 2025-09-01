function checkPassword() {
  const correctPassword = "amour"; // ← Change this
  const input = document.getElementById("password-input").value;
  const errorMsg = document.getElementById("error-msg");

  if (input === correctPassword) {
    document.getElementById("login-screen").style.display = "none";
    document.getElementById("main-content").classList.remove("hidden");
  } else {
    errorMsg.classList.remove("hidden");
  }
}

// Floating hearts and heartbeat animation
function createFloatingHearts() {
  const container = document.getElementById('floating-hearts');
  const count = 12;

  for (let i = 0; i < count; i++) {
    const heart = document.createElement('div');
    heart.innerHTML = '<i class="fas fa-heart text-pink-300 opacity-70"></i>';
    heart.className = 'absolute text-xl animate-float';

    const left = Math.random() * 100;
    const top = Math.random() * 100;
    const duration = 10 + Math.random() * 10;
    const delay = Math.random() * 5;

    heart.style.left = `${left}%`;
    heart.style.top = `${top}%`;
    heart.style.animation = `float ${duration}s ease-in-out ${delay}s infinite`;

    container.appendChild(heart);
  }
}

function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

document.addEventListener('DOMContentLoaded', function () {
  if (document.getElementById('floating-hearts')) {
    createFloatingHearts();
  }

  const heart = document.querySelector('.heart-beat');
  if (heart) {
    setInterval(() => {
      heart.style.transform = 'scale(1.2)';
      setTimeout(() => {
        heart.style.transform = 'scale(1)';
      }, 300);
    }, 2000);
  }
});
