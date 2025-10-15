let img = new Image();
img.src = "./angelina.png";
img.onload = function () {
  init();
};

const canvas = document.getElementById("myCanvas");
const ctx = canvas.getContext("2d");

// Cargar imagen de fondo
let backgroundImg = new Image();
backgroundImg.src = "./istockphoto.jpg"; 

//Character
const width = 60;//65
const height = 65;//75

const carahaciaabajo = 0;
const carahaciaizquierda = 1;
const carahaciaderecha = 2;
const carahaciarriba = 3;
let currentDirection = carahaciaabajo;

// Cuando el usuario mantiene presionada una flecha, 'moving' activa la animación
let moving = false;

function drawFrame(frameX, frameY, canvasX, canvasY) {
  ctx.drawImage(img, frameX * width, frameY * height, width, height, canvasX, canvasY, width, height);
}

function drawBackground() {
  // Dibujar el fondo si está cargado
  if (backgroundImg.complete) {
    ctx.drawImage(backgroundImg, 0, 0, canvas.width, canvas.height);
  }
}

const cycleLoop = [2, 1, 2, 3];
let currentLoopIndex = 0;
let frameCount = 0;

function step() {
  frameCount++;
  if (frameCount < 10) {
    window.requestAnimationFrame(step);
    return;
  }
  frameCount = 0;
  
  // Limpiar el canvas
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  // Dibujar el fondo primero
  drawBackground();
  
  // Si se está "moving" avanzamos el ciclo de animación, si no mostramos un frame estático
  if (moving) {
    drawFrame(cycleLoop[currentLoopIndex], currentDirection, 0, 0);
    currentLoopIndex++;
    if (currentLoopIndex >= cycleLoop.length) {
      currentLoopIndex = 0;
    }
  } else {
    // frame estático (usamos el segundo frame del loop como pose de reposo)
    const idleIndex = 1;
    drawFrame(cycleLoop[idleIndex], currentDirection, 0, 0);
    currentLoopIndex = idleIndex;
  }
  window.requestAnimationFrame(step);
}

function init() {
  window.requestAnimationFrame(step);
}

// Manejo de teclado: las flechas cambian dirección y activan la animación, pero NO cambian la posición
window.addEventListener('keydown', function (e) {
  const key = e.key;
  if (key === 'ArrowUp' || key === 'ArrowDown' || key === 'ArrowLeft' || key === 'ArrowRight') {
    e.preventDefault();
    if (key === 'ArrowUp') {
      currentDirection = carahaciarriba;
    } else if (key === 'ArrowDown') {
      currentDirection = carahaciaabajo;
    } else if (key === 'ArrowLeft') {
      currentDirection = carahaciaizquierda;
    } else if (key === 'ArrowRight') {
      currentDirection = carahaciaderecha;
    }
    // Activar la animación (simula "caminar" en sitio)
    moving = true;
  }
});

window.addEventListener('keyup', function (e) {
  const key = e.key;
  if (key === 'ArrowUp' || key === 'ArrowDown' || key === 'ArrowLeft' || key === 'ArrowRight') {
    e.preventDefault();
    // Al soltar la flecha, dejamos de animar (pose de reposo)
    moving = false;
  }
});