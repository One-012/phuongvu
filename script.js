// Hiệu ứng pháo giấy
const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let confettis = Array.from({ length: 200 }).map(() => ({
  x: Math.random() * canvas.width,
  y: Math.random() * canvas.height,
  r: Math.random() * 5 + 2,
  d: Math.random() * 10,
  color: `hsl(${Math.random() * 360}, 100%, 70%)`
}));

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  confettis.forEach(c => {
    ctx.beginPath();
    ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
    ctx.fillStyle = c.color;
    ctx.fill();
  });
  update();
  requestAnimationFrame(draw);
}

function update() {
  confettis.forEach(c => {
    c.y += 0.5;
    if (c.y > canvas.height) c.y = 0;
  });
}

draw();
