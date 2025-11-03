const btn = document.querySelector(".doBtn");
const carKey = document.querySelector(".carKey");
const startBtn = document.querySelector(".startBtn");
const carstatus = document.querySelector(".carstatus");

btn.addEventListener("click", function () {
  carKey.style.backgroundColor = "yellow";
  carKey.style.fontSize = "30px";
  carKey.style.height = "100px";
  carKey.style.width = "175px";
  carKey.textContent = "This is My Car";
});

startBtn.addEventListener("click", function () {
  carstatus.textContent = "Car has started!";
});
