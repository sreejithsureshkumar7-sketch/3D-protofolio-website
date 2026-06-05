const tiltCard = document.getElementById("tiltCard");

tiltCard.addEventListener("mousemove", (e) => {
  const rect = tiltCard.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  const centerX = rect.width / 2;
  const centerY = rect.height / 2;

  const rotateX = ((y - centerY) / centerY) * -12;
  const rotateY = ((x - centerX) / centerX) * 12;

  tiltCard.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
});

tiltCard.addEventListener("mouseleave", () => {
  tiltCard.style.transform = "rotateX(0deg) rotateY(0deg)";
});

document.querySelectorAll(".project-card").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const rotateY = ((x / rect.width) - 0.5) * 18;
    card.style.transform = `rotateY(${rotateY}deg) translateY(-10px)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "rotateY(0deg) translateY(0)";
  });
});

function sendMessage(event) {
  event.preventDefault();

  const name = document.getElementById("name").value;
  const senderEmail = document.getElementById("senderEmail").value;
  const message = document.getElementById("message").value;

  const subject = encodeURIComponent("Portfolio Contact from " + name);
  const body = encodeURIComponent(
    "Name: " + name + "\n" +
    "Email: " + senderEmail + "\n\n" +
    "Message:\n" + message
  );

  window.location.href = "mailto:sreejithsureshkumar7@gmail.com?subject=" + subject + "&body=" + body;
}
