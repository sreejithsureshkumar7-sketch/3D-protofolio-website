// Tilt effect kept from the original; gentler angle, fine pointers only,
// and disabled when the user prefers reduced motion.
const tiltCard = document.getElementById("tiltCard");
const finePointer = window.matchMedia("(pointer: fine)").matches;
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (tiltCard && finePointer && !reducedMotion) {
  tiltCard.addEventListener("mousemove", (e) => {
    const rect = tiltCard.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -6;
    const rotateY = ((x - centerX) / centerX) * 6;
    tiltCard.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  tiltCard.addEventListener("mouseleave", () => {
    tiltCard.style.transform = "perspective(800px) rotateX(0deg) rotateY(0deg)";
  });
}

function sendMessage(event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const senderEmail = document.getElementById("senderEmail").value.trim();
  const message = document.getElementById("message").value.trim();
  const status = document.getElementById("formStatus");

  if (!name || !senderEmail || !message) {
    if (status) status.textContent = "Please fill in all fields. · எல்லா புலங்களையும் நிரப்பவும்.";
    return;
  }

  if (status) status.textContent = "Opening your email app… · மின்னஞ்சல் செயலி திறக்கிறது…";

  const subject = encodeURIComponent("Portfolio Contact from " + name);
  const body = encodeURIComponent(
    "Name: " + name + "\n" +
    "Email: " + senderEmail + "\n\n" +
    "Message:\n" + message
  );

  window.location.href = "mailto:sreejithsureshkumar7@gmail.com?subject=" + subject + "&body=" + body;
}
