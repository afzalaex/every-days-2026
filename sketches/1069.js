const SIZE = 1000;
const ART = 500;
const OFFSET = 250;

const MIN_COLOR = 155;
const MAX_COLOR = 255;

let viewScale = 1;
let strokes = [];

function computeScale() {
  viewScale = min(1, windowWidth / SIZE, windowHeight / SIZE);
}

function setup() {
  computeScale();
  pixelDensity(1);
  createCanvas(SIZE * viewScale, SIZE * viewScale);
  noLoop();
  generateArt();
}

function pickColor() {
  return color(
    random(MIN_COLOR, MAX_COLOR),
    random(MIN_COLOR, MAX_COLOR),
    random(MIN_COLOR, MAX_COLOR)
  );
}

function generateArt() {
  randomSeed(floor(random(1000000)));
  strokes = [];

  const cols = floor(random(15, 30));
  const rows = cols;
  const cell = ART / cols;
  const twist = random(0.5, 1);
  const cx = OFFSET + ART / 2;
  const cy = OFFSET + ART / 2;

  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const px = OFFSET + x * cell + cell / 2;
      const py = OFFSET + y * cell + cell / 2;
      const dx = px - cx;
      const dy = py - cy;
      const d = sqrt(dx * dx + dy * dy);
      if (d > ART / 2 - 8) continue;

      const angle = atan2(dy, dx) + twist * (d / (ART / 2));
      const len = map(d, 0, ART / 2, 6, cell * 0.85) * random(0.7, 1.1);
      const thick = random(1.5, 4.5);

      strokes.push({
        x: px,
        y: py,
        angle,
        len,
        thick,
        col: pickColor(),
      });
    }
  }

  redraw();
}

function draw() {
  background(0);
  push();
  scale(viewScale);
  strokeCap(ROUND);

  for (const s of strokes) {
    stroke(s.col);
    strokeWeight(s.thick);
    const dx = (cos(s.angle) * s.len) / 2;
    const dy = (sin(s.angle) * s.len) / 2;
    line(s.x - dx, s.y - dy, s.x + dx, s.y + dy);
  }

  pop();
}

function mousePressed() {
  if (mouseX >= 0 && mouseX < width && mouseY >= 0 && mouseY < height) {
    generateArt();
    return false;
  }
}

function windowResized() {
  computeScale();
  resizeCanvas(SIZE * viewScale, SIZE * viewScale);
  redraw();
}
