const SIZE = 1000;
const ART = 500;
const OFFSET = 250;

const ROWS = 72;
const COLS = 72;

const MIN_COLOR = 155;
const MAX_COLOR = 255;

let palette = [];
let viewScale = 1;

function computeScale() {
  viewScale = min(1, windowWidth / SIZE, windowHeight / SIZE);
}

function setup() {
  computeScale();
  createCanvas(SIZE * viewScale, SIZE * viewScale);
  pixelDensity(1);
  noLoop();
  noStroke();
  generateArt();
}

function draw() {}

function randomColor() {
  return color(
    random(MIN_COLOR, MAX_COLOR),
    random(MIN_COLOR, MAX_COLOR),
    random(MIN_COLOR, MAX_COLOR)
  );
}

function generateArt() {
  randomSeed(floor(random(1000000)));
  background(0);

  palette = [];
  for (let i = 0; i < 24; i++) {
    palette.push(randomColor());
  }

  const phase = random(TWO_PI);
  const frequency = random([2, 3, 4]);
  const amplitude = random(0.12, 0.22);
  const colorPhase = random(TWO_PI);

  const points = [];

  for (let j = 0; j <= ROWS; j++) {
    points[j] = [];

    for (let i = 0; i <= COLS; i++) {
      const u = i / COLS;
      const v = j / ROWS;

      const x = (u - 0.5) * ART;
      const y = (v - 0.5) * ART;

      const waveA = sin(TWO_PI * frequency * u + phase);
      const waveB = sin(TWO_PI * frequency * v - phase);

      points[j][i] = {
        x: x + waveB * amplitude * 42,
        y: y + waveA * amplitude * 42,
        u,
        v,
      };
    }
  }

  push();
  scale(viewScale);
  translate(OFFSET + ART / 2, OFFSET + ART / 2);

  drawingContext.save();
  drawingContext.beginPath();
  drawingContext.rect(-ART / 2, -ART / 2, ART, ART);
  drawingContext.clip();

  const overlapFactor = 1.08;

  for (let j = 0; j < ROWS; j++) {
    for (let i = 0; i < COLS; i++) {
      const a = points[j][i];
      const b = points[j][i + 1];
      const c = points[j + 1][i + 1];
      const d = points[j + 1][i];

      const weave = sin((a.u + a.v) * TWO_PI * frequency + colorPhase);

      const band = cos((a.u - a.v) * TWO_PI * frequency);

      const value = constrain(0.5 + weave * 0.28 + band * 0.22, 0, 0.999);

      fill(palette[floor(value * palette.length)]);

      const cx = (a.x + b.x + c.x + d.x) / 4;
      const cy = (a.y + b.y + c.y + d.y) / 4;

      beginShape();
      vertex(cx + (a.x - cx) * overlapFactor, cy + (a.y - cy) * overlapFactor);
      vertex(cx + (b.x - cx) * overlapFactor, cy + (b.y - cy) * overlapFactor);
      vertex(cx + (c.x - cx) * overlapFactor, cy + (c.y - cy) * overlapFactor);
      vertex(cx + (d.x - cx) * overlapFactor, cy + (d.y - cy) * overlapFactor);
      endShape(CLOSE);
    }
  }

  drawingContext.restore();
  pop();
}

function mousePressed() {
  if (
    mouseX >= OFFSET * viewScale &&
    mouseX <= (OFFSET + ART) * viewScale &&
    mouseY >= OFFSET * viewScale &&
    mouseY <= (OFFSET + ART) * viewScale
  ) {
    generateArt();
  }
}

function windowResized() {
  computeScale();
  resizeCanvas(SIZE * viewScale, SIZE * viewScale);
  generateArt();
}
