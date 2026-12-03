const SIZE = 1000;
const ART = 500;
const OFFSET = (SIZE - ART) / 2;

const MIN_COLOR = 155;
const MAX_COLOR = 255;

let viewScale = 1;
let palette = [];
let orbs = [];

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

  const paletteSize = floor(random(18, 36));
  palette = [];
  for (let i = 0; i < paletteSize; i++) {
    palette.push(randomColor());
  }

  const ringCount = floor(random(9, 14));
  const maxR = ART / 2 - 16;
  const baseCount = floor(random(10, 16));
  const twist = random(0.12, 0.35);
  const phase = random(TWO_PI);

  const growOut = random() < 0.5;
  const minD = 8;
  const maxD = 42;

  orbs = [];

  for (let r = 0; r < ringCount; r++) {
    const t = r / (ringCount - 1);
    const radius = map(t, 0, 1, maxR * 0.08, maxR);
    const count = baseCount + r * 3;
    const ringPhase = phase + r * twist;

    const d = growOut ? map(t, 0, 1, minD, maxD) : map(t, 0, 1, maxD, minD);

    for (let i = 0; i < count; i++) {
      const a = ringPhase + (i / count) * TWO_PI;

      const idx =
        floor(
          (noise(r * 0.4, i * 0.25) * 0.35 +
            (sin(a * 2 + r) * 0.5 + 0.5) * 0.65) *
            palette.length
        ) % palette.length;

      orbs.push({
        x: cos(a) * radius,
        y: sin(a) * radius,
        d,
        color: palette[idx],
      });
    }
  }

  orbs.sort((a, b) => b.d - a.d);
  redraw();
}

function draw() {
  background(0);
  push();
  scale(viewScale);
  translate(OFFSET + ART / 2, OFFSET + ART / 2);

  stroke(0);
  strokeWeight(1);

  for (const o of orbs) {
    fill(o.color);
    ellipse(o.x, o.y, o.d, o.d);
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
