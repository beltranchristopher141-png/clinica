// ===================== Navegación entre secciones =====================
const links = document.querySelectorAll(".navbar a[data-section]");
const sections = document.querySelectorAll("section");

links.forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const sectionId = link.dataset.section;

    // Quita clase activa
    links.forEach(l => l.classList.remove("active"));
    sections.forEach(sec => sec.classList.remove("active"));

    // Activa enlace y sección
    link.classList.add("active");
    const target = document.getElementById(sectionId);
    if (target) target.classList.add("active");
  });
});

// ===================== Formulario de cita =====================
const formCita = document.getElementById("formCita");
const msgCita = document.getElementById("msgCita");

if (formCita) {
  formCita.addEventListener("submit", e => {
    e.preventDefault();
    msgCita.textContent = "✅ Tu cita ha sido registrada (simulado).";
    formCita.reset();
  });
}

// ===================== Botones de catálogo (demo) =====================
document.querySelectorAll('.btn-comprar, .btn-promo').forEach(btn => {
  btn.addEventListener('click', () => alert('Gracias por tu interés, pronto te contactaremos.'));
});

// ===================== Búsqueda y filtrado de catálogos =====================
document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.getElementById('searchInput');
  const searchBtn   = document.getElementById('searchBtn');
  const resultsBox  = document.getElementById('searchResults');

  // Tarjetas a filtrar
  const cardSelector = '.catalog-card, .promo-card, .service-card, .tip-card';

  function filterCards() {
    const term = searchInput.value.toLowerCase().trim();

    // Filtrar tarjetas
    document.querySelectorAll(cardSelector).forEach(card => {
      const text = card.innerText.toLowerCase();
      card.style.display = text.includes(term) ? '' : 'none';
    });

    // Ocultar secciones vacías
    sections.forEach(section => {
      const visible = Array.from(section.querySelectorAll(cardSelector))
                           .some(c => c.style.display !== 'none');
      section.style.display = visible ? '' : 'none';
    });

    // Resultados rápidos (sugerencias)
    if (resultsBox) {
      resultsBox.innerHTML = '';
      if (term) {
        document.querySelectorAll(cardSelector).forEach(card => {
          if (card.innerText.toLowerCase().includes(term)) {
            const p = document.createElement('p');
            p.textContent = card.innerText.trim().slice(0, 60);
            p.addEventListener('click', () => {
              searchInput.value = p.textContent;
              filterCards();
              resultsBox.style.display = 'none';
            });
            resultsBox.appendChild(p);
          }
        });
        resultsBox.style.display = resultsBox.children.length ? 'block' : 'none';
      } else {
        resultsBox.style.display = 'none';
      }
    }
  }

  if (searchBtn) searchBtn.addEventListener('click', filterCards);
  searchInput.addEventListener('input', filterCards);
});

// ===================== Chat Virtual =====================
const chatBtn = document.getElementById("chat-btn");
const chatBox = document.getElementById("chat-box");
const sendBtn = document.getElementById("send-btn");
const userInput = document.getElementById("user-input");
const chatMessages = document.getElementById("chat-messages");

chatBtn.addEventListener("click", () => {
  chatBox.style.display = chatBox.style.display === "none" ? "flex" : "none";
});

sendBtn.addEventListener("click", sendMessage);
userInput.addEventListener("keypress", function(e) {
  if (e.key === "Enter") sendMessage();
});

function sendMessage() {
  const message = userInput.value.trim();
  if (message === "") return;

  addMessage(message, "user");
  userInput.value = "";

  setTimeout(() => {
    botResponse(message);
  }, 600);
}

function addMessage(text, sender) {
  const msg = document.createElement("div");
  msg.classList.add("message", sender);
  msg.innerText = text;
  chatMessages.appendChild(msg);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function botResponse(userMsg) {
  let response = "Lo siento, no entendí tu consulta.";
  
  if (userMsg.toLowerCase().includes("hola")) {
    response = "¡Hola! Soy tu asesora virtual. ¿En qué puedo ayudarte?";
  } else if (userMsg.toLowerCase().includes("precio")) {
    response = "Nuestros precios dependen del producto. ¿Quieres que te muestre la lista?";
  } else if (userMsg.toLowerCase().includes("contacto")) {
    response = "Puedes contactarnos al WhatsApp: +503 0000-0000 📲";
  }

  addMessage(response, "bot");
}

document.addEventListener("DOMContentLoaded", function () {
  const slider = document.getElementById("slider");
  const dots = document.querySelectorAll(".carousel-dot");
  const totalSlides = dots.length;
  let currentIndex = 0;

  function updateCarousel() {
    slider.style.transform = `translateX(-${currentIndex * 100}%)`;
    dots.forEach((dot, index) => {
      dot.classList.toggle("active", index === currentIndex);
    });
  }

  // Cambiar slide automáticamente cada 5 segundos
  setInterval(() => {
    currentIndex = (currentIndex + 1) % totalSlides;
    updateCarousel();
  }, 5000);

  // Navegación manual al hacer clic en los puntos
  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      currentIndex = index;
      updateCarousel();
    });
  });
});

// Botón hamburguesa
const menuToggle = document.getElementById('menu-toggle');
const navbar = document.getElementById('navbar');

menuToggle.addEventListener('click', () => {
  navbar.classList.toggle('active'); // Muestra/oculta menú
});

  // Seleccionamos el h2 por su id
  document.getElementById("siteName").addEventListener("click", function(event) {
    event.preventDefault(); // Evita el salto por el <a href="#">
    location.reload(); // Recarga toda la página
  });
