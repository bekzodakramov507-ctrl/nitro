var c = document.getElementById("c"), g = c.getContext("2d");
var info = document.getElementById("info");
var keys = {left:false, right:false, nitro:false};
var x, cars, score, gas, road, timer, running = false;

function reset() {
  x = 130; cars = []; score = 0; gas = 100; road = 0; timer = 0;
}
function car(px, py, color) {
  g.fillStyle = "#000";
  g.fillRect(px - 4, py + 8, 48, 16);
  g.fillRect(px - 4, py + 46, 48, 16);
  g.fillStyle = color;
  g.fillRect(px, py, 40, 70);
  g.fillStyle = "#9df";
  g.fillRect(px + 6, py + 18, 28, 16);
}
function draw() {
  g.clearRect(0, 0, 300, 480);
  g.fillStyle = "#fff";
  for (var y = -60; y < 480; y += 60) {
    g.fillRect(98, y + road, 4, 30);
    g.fillRect(198, y + road, 4, 30);
  }
  for (var i = 0; i < cars.length; i++) car(cars[i].x, cars[i].y, "#3c6");
  car(x, 390, keys.nitro && gas > 0 ? "#0ef" : "#f36");
}
function loop() {
  if (!running) return;
  var boost = keys.nitro && gas > 0;
  var speed = boost ? 11 : 5;
  gas = Math.max(0, Math.min(100, gas + (boost ? -0.8 : 0.15)));
  if (keys.left) x -= 5;
  if (keys.right) x += 5;
  x = Math.max(8, Math.min(252, x));
  road = (road + speed) % 60;
  timer += speed;
  if (timer > 230) {
    timer = 0;
    cars.push({x: 30 + 100 * Math.floor(Math.random() * 3), y: -80});
  }
  for (var i = 0; i < cars.length; i++) {
    cars[i].y += speed;
    if (cars[i].y + 70 > 390 && cars[i].y < 460 && Math.abs(cars[i].x - x) < 40) running = false;
  }
  cars = cars.filter(function (o) { return o.y < 500; });
  score += speed / 10;
  info.textContent = "Masofa: " + Math.floor(score) + " m | Nitro: " + Math.floor(gas) + "%";
  draw();
  if (running) requestAnimationFrame(loop);
  else info.textContent = "Avariya! Natija: " + Math.floor(score) + " m. Start bosing";
}
document.getElementById("start").onclick = function () {
  this.blur();
  reset();
  if (!running) { running = true; requestAnimationFrame(loop); }
};
