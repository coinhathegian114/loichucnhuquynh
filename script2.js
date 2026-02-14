// ===== TEXT HIỆU ỨNG GÕ CHỮ =====
const messages = [
  "Có những điều mìn giữ trong lòng rất lâu rồi, hôm nay tui muốn nói với bạn một số thứ nè.",
  "Cảm ơn chị đã xuất hiện trong cuộc đời tui, theo cách mà tui cũng không ngờ là đang quen biết một người cute như chị.",
  "Biết rằng tui vẫn chưa đủ tin tưởng hay thân thiết để chị chia sẻ những câu chuyện, những căng thẳng stress mà chị đang chịu. Nhưng mà như này là đã vượt kỳ vọng của tui rồi.",
  "Nhiều lần tui đã có những hành động nó không hay rồi, sau mỗi lúc như vậy tui cũng dần mất đi sự tự tin để chủ động mở lời tin nhắn với chị. Mặc dù chị nói nhiều lần là không sao, tuy nhiên thì tui mong chị ác hơn là hiền ạ (Hiền chịu thiệt thòi nhiều lắm)",
  "Chắc là hơi thừa bởi vì có thể tôi không phải là người duy nhất nói mấy câu như trên với chị, vẫn nói để cho nó vip",
]
const textEl = document.getElementById("text");
const replayBtn = document.getElementById("replay");

let msgIndex = 0;
let charIndex = 0;

function typeEffect() {
  if (msgIndex < messages.length) {
    if (charIndex < messages[msgIndex].length) {
      textEl.innerHTML += messages[msgIndex].charAt(charIndex);
charIndex++;

// Auto cuộn theo chữ
const card = document.querySelector(".card");
card.scrollTop = card.scrollHeight;

setTimeout(typeEffect, 40);

    } else {
      textEl.innerHTML += "<br><br>";
      msgIndex++;
      charIndex = 0;
      setTimeout(typeEffect, 800);
    }
  }
}

function resetText() {
  textEl.innerHTML = "";
  msgIndex = 0;
  charIndex = 0;
  typeEffect();
}

replayBtn.addEventListener("click", resetText);

typeEffect();


// ===== PARTICLES BACKGROUND =====

const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

for (let i = 0; i < 80; i++) {
  particles.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    radius: Math.random() * 2,
    dx: (Math.random() - 0.5) * 0.5,
    dy: (Math.random() - 0.5) * 0.5
  });
}

function drawParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "rgba(173,216,230,0.7)";
  particles.forEach(p => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
    ctx.fill();
  });
  updateParticles();
}

function updateParticles() {
  particles.forEach(p => {
    p.x += p.dx;
    p.y += p.dy;

    if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
  });
}

function animate() {
  drawParticles();
  requestAnimationFrame(animate);
}

animate();

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});
const nextBtn = document.getElementById("nextPage");

nextBtn.addEventListener("click", () => {
  document.body.style.opacity = "0";
  document.body.style.transition = "1s";
  
  setTimeout(() => {
    window.location.href = "index.html";
  }, 1000);
});
const cursor = document.getElementById("cursorLight");

document.addEventListener("mousemove", (e) => {
  cursor.style.left = e.clientX + "px";
  cursor.style.top = e.clientY + "px";
});
const popup = document.getElementById("introPopup");
const startBtn = document.getElementById("startBtn");

startBtn.addEventListener("click", () => {
  popup.style.opacity = "0";
  popup.style.transition = "0.5s";
  
  setTimeout(() => {
    popup.style.display = "none";
  }, 500);
});
