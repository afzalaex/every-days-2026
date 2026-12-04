const SIZE = 1000;
const ART = 500;
const OFFSET = 250;

const COLS = 50;
const ROWS = 50;

const MIN_COLOR = 155;
const MAX_COLOR = 255;

let viewScale = 1;

function computeScale() {
  viewScale = min(1, windowWidth / SIZE, windowHeight / SIZE);
}

function setup() {
  computeScale();
  createCanvas(SIZE * viewScale, SIZE * viewScale);
  noLoop();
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
  background(0);

  randomSeed(floor(random(1000000)));
  noiseSeed(floor(random(1000000)));

  const palette = [];
  for (let i = 0; i < 15; i++) {
    palette.push(randomColor());
  }

  const phaseA = random(TWO_PI);
  const phaseB = random(TWO_PI);
  const freqA = random(2.0, 4.5);
  const freqB = random(2.0, 5.0);
  const warp = random(22, 48);
  const noiseScale = random(0.8, 1.8);
  const colorScale = random(2.5, 5.0);

  const points = [];

  for (let y = 0; y <= ROWS; y++) {
    points[y] = [];

    for (let x = 0; x <= COLS; x++) {
      const u = x / COLS;
      const v = y / ROWS;

      const nx = u * TWO_PI;
      const ny = v * TWO_PI;

      const waveA = sin(nx * freqA + phaseA + 1.4 * sin(ny * 1.5 + phaseB));
      const waveB = cos(ny * freqB + phaseB + 1.2 * sin(nx * 1.3 + phaseA));

      const n = noise(u * noiseScale + 17.3, v * noiseScale + 42.8);

      const dx = warp * (0.65 * waveB + 0.35 * sin(nx * 2 + ny + phaseA));

      const dy = warp * (0.65 * waveA + 0.35 * cos(ny * 2 - nx + phaseB));

      points[y][x] = {
        x: u * ART + dx,
        y: v * ART + dy,
        value: 0.5 + 0.24 * waveA + 0.24 * waveB + 0.18 * (n - 0.5),
      };
    }
  }

  push();
  scale(viewScale);
  translate(OFFSET, OFFSET);

  drawingContext.save();
  drawingContext.beginPath();
  drawingContext.rect(0, 0, ART, ART);
  drawingContext.clip();

  noStroke();

  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLS; x++) {
      const a = points[y][x];
      const b = points[y][x + 1];
      const c = points[y + 1][x + 1];
      const d = points[y + 1][x];

      const u = (x + 0.5) / COLS;
      const v = (y + 0.5) / ROWS;

      const n = noise(u * noiseScale + 17.3, v * noiseScale + 42.8);

      const wave = (a.value + b.value + c.value + d.value) / 4;

      const bandValue =
        wave * 0.72 +
        n * 0.28 +
        0.13 *
          sin(u * colorScale * TWO_PI + phaseA) *
          cos(v * colorScale * TWO_PI + phaseB);

      const index = constrain(
        floor(map(bandValue, 0.12, 0.88, 0, palette.length)),
        0,
        palette.length - 1
      );

      fill(palette[index]);

      beginShape();
      vertex(a.x, a.y);
      vertex(b.x, b.y);
      vertex(c.x, c.y);
      vertex(d.x, d.y);
      endShape(CLOSE);
    }
  }

  drawingContext.restore();
  pop();
}

function mousePressed() {
  generateArt();
}

function windowResized() {
  computeScale();
  resizeCanvas(SIZE * viewScale, SIZE * viewScale);
  generateArt();
}
