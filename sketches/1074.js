const SIZE = 1000;
const ART = 500;
const OFFSET = 250;

const MIN_COLOR = 155;
const MAX_COLOR = 255;

const COLS = 15;
const ROWS = 15;

let palette = [];
let points = [];
let viewScale = 1;
let compositionSeed;

function computeScale() {
  viewScale = min(1, windowWidth / SIZE, windowHeight / SIZE);
}

function setup() {
  computeScale();
  pixelDensity(1);
  createCanvas(SIZE * viewScale, SIZE * viewScale);
  noLoop();
  regenerate();
}

function windowResized() {
  computeScale();
  resizeCanvas(SIZE * viewScale, SIZE * viewScale);
  redraw();
}

function regenerate() {
  compositionSeed = floor(random(1000000));
  randomSeed(compositionSeed);
  noiseSeed(compositionSeed);
  generatePalette();
  generatePoints();
  redraw();
}

function generatePalette() {
  palette = [];
  const count = floor(random(30, 60));

  for (let i = 0; i < count; i++) {
    palette.push(
      color(
        random(MIN_COLOR, MAX_COLOR),
        random(MIN_COLOR, MAX_COLOR),
        random(MIN_COLOR, MAX_COLOR)
      )
    );
  }
}

function generatePoints() {
  points = [];

  const cellW = ART / (COLS - 1);
  const cellH = ART / (ROWS - 1);
  const twist = random(-1.8, 1.8);
  const noiseScale = random(0.08, 0.22);
  const displace = random(12, 38);
  const zoff = random(1000);

  for (let y = 0; y < ROWS; y++) {
    const row = [];

    for (let x = 0; x < COLS; x++) {
      let px = x * cellW;
      let py = y * cellH;

      const cx = ART / 2;
      const cy = ART / 2;
      const dx = px - cx;
      const dy = py - cy;
      const d = sqrt(dx * dx + dy * dy);
      const maxD = (ART / 2) * 1.4;

      const angle = atan2(dy, dx) + twist * (d / maxD);

      const n = noise(x * noiseScale, y * noiseScale, zoff);

      const nx = cos(angle) * (n - 0.5) * displace;
      const ny = sin(angle) * (n - 0.5) * displace;

      const radial = map(d, 0, maxD, 0, 1);

      const radialPush =
        (noise(x * 0.15, y * 0.15, zoff + 100) - 0.5) * 20 * radial;

      row.push({
        x: px + nx + cos(angle) * radialPush,
        y: py + ny + sin(angle) * radialPush,
      });
    }

    points.push(row);
  }
}

function draw() {
  background(0);
  randomSeed(compositionSeed);

  push();
  scale(viewScale);
  translate(OFFSET, OFFSET);
  noStroke();

  for (let y = 0; y < ROWS - 1; y++) {
    for (let x = 0; x < COLS - 1; x++) {
      const p00 = points[y][x];
      const p10 = points[y][x + 1];
      const p11 = points[y + 1][x + 1];
      const p01 = points[y + 1][x];

      if (dist(p00.x, p00.y, p11.x, p11.y) < 4) {
        continue;
      }

      const ci = floor(random(palette.length));
      fill(palette[ci]);

      beginShape();
      vertex(p00.x, p00.y);
      vertex(p10.x, p10.y);
      vertex(p11.x, p11.y);
      vertex(p01.x, p01.y);
      endShape(CLOSE);
    }
  }

  pop();
}

function mousePressed() {
  regenerate();
}
