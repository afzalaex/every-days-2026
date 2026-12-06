const SIZE = 1000;
const ART = 500;
const OFFSET = (SIZE - ART) / 2;

const MIN_COLOR = 155;
const MAX_COLOR = 255;

let viewScale = 1;
let palette = [];
let circles = [];

function computeScale() {
  viewScale = min(windowWidth, windowHeight, SIZE) / SIZE;
}

function setup() {
  computeScale();
  createCanvas(SIZE * viewScale, SIZE * viewScale);
  noLoop();
  generateArt();
}

function randomColor() {
  return color(
    random(MIN_COLOR, MAX_COLOR),
    random(MIN_COLOR, MAX_COLOR),
    random(MIN_COLOR, MAX_COLOR)
  );
}

function generateArt() {
  background(0);

  randomSeed(floor(random(1000000)));
  noiseSeed(floor(random(1000000)));

  const paletteSize = floor(random(20, 40));
  palette = [];
  for (let i = 0; i < paletteSize; i++) palette.push(randomColor());

  const spacing = random(18, 28);
  const maxR = ART / 2 - 8;
  const sizeMin = random(4, 9);
  const sizeMax = random(16, 32);
  const falloff = random(0.6, 1.4);
  const noiseScale = random(0.015, 0.035);
  const noiseStrength = random(0.4, 0.9);

  circles = [];

  const cols = ceil(ART / spacing) + 2;
  const rows = ceil(ART / (spacing * 0.866)) + 2;

  for (let row = -rows; row <= rows; row++) {
    for (let col = -cols; col <= cols; col++) {
      const x = col * spacing + (row % 2 ? spacing * 0.5 : 0);
      const y = row * spacing * 0.866;

      const rad = sqrt(x * x + y * y);
      if (rad > maxR) continue;

      const t = rad / maxR;
      const n = noise(x * noiseScale + 100, y * noiseScale + 200);
      const sizeFactor =
        pow(1 - t, falloff) * (1 - noiseStrength + noiseStrength * n);
      const d = map(sizeFactor, 0, 1, sizeMin, sizeMax);

      if (d < 3) continue;

      const colorT = constrain(t * 0.7 + n * 0.5, 0, 0.999);
      const idx = floor(colorT * palette.length);

      circles.push({ x, y, d, color: palette[idx] });
    }
  }

  circles.sort((a, b) => b.d - a.d);
  redraw();
}

function draw() {
  background(0);
  push();
  scale(viewScale);
  translate(OFFSET + ART / 2, OFFSET + ART / 2);

  noStroke();
  for (const c of circles) {
    fill(c.color);
    ellipse(c.x, c.y, c.d, c.d);
  }

  pop();
}

function mousePressed() {
  if (mouseX >= 0 && mouseX < width && mouseY >= 0 && mouseY < height) {
    generateArt();
    return false;
  }
}

function keyPressed() {
  if (key === " ") generateArt();
}

function windowResized() {
  computeScale();
  resizeCanvas(SIZE * viewScale, SIZE * viewScale);
  redraw();
}
