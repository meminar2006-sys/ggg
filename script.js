const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let words = [];
let count = 35; // عدد الكلمات (تنجم تنقص/تزّيد)
let speed = 0.008;

// ❤️ معادلة القلب
function heart(t) {
  let x = 16 * Math.pow(Math.sin(t), 3);
  let y = 13 * Math.cos(t) - 5 * Math.cos(2 * t)
        - 2 * Math.cos(3 * t) - Math.cos(4 * t);
  return { x, y };
}

// 🔥 توزيع منظم (ما فماش overlap)
for (let i = 0; i < count; i++) {
  words.push({
    t: (i / count) * Math.PI * 2,
    offset: i * 0.5
  });
}

function animate(time = 0) {

  // 🖤 خلفية نضيفة
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  words.forEach((w, i) => {

    // حركة
    w.t += speed;

    let pos = heart(w.t);

    let x = canvas.width / 2 + pos.x * 18;
    let y = canvas.height / 2 - pos.y * 18;

    // 🌊 wave في الحجم
    let size = 16 + Math.sin(time * 0.002 + w.offset) * 4;
    ctx.font = size + "px Arial";

    // ✨ glow
    ctx.fillStyle = "#ff4d6d";
    ctx.shadowColor = "#ff4d6d";
    ctx.shadowBlur = 10;

    ctx.fillText("I love you", x, y);
  });

  requestAnimationFrame(animate);
}

animate();

// 🔁 resize responsive
window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});