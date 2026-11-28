const SIZE = 1000;
const ART = 500;
const OFFSET = (SIZE - ART) / 2;

const MIN_COLOR = 155;
const MAX_COLOR = 255;

let viewScale = 1;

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
  noiseDetail(2, 0.35);

  const paletteSize = floor(random(12, 22));
  const palette = [];
  for (let i = 0; i < paletteSize; i++) {
    palette.push(randomColor());
  }

  const RIBBONS = floor(random(14, 24));
  const STEPS = floor(random(42, 64));

  const zoff = random(1000);
  const phaseA = random(TWO_PI);
  const phaseB = random(TWO_PI);
  const freqA = random(0.65, 1.25);
  const ampA = random(24, 52);
  const ampB = random(22, 48);
  const tilt = random(-0.2, 0.2);

  const span = ART + 180;
  const boundaries = Array.from(
    { length: RIBBONS + 1 },
    () => new Array(STEPS + 1)
  );

  for (let s = 0; s <= STEPS; s++) {
    const u = s / STEPS;
    const wave =
      sin(TWO_PI * (u * freqA) + phaseA) * ampA +
      (noise(u * 0.75, zoff) - 0.5) * ampB +
      (u - 0.5) * ART * tilt;

    const weights = [];
    let total = 0;
    for (let r = 0; r < RIBBONS; r++) {
      const w = map(noise(u * 0.85, r * 0.25, zoff + 100), 0, 1, 0.55, 1.55);
      weights.push(w);
      total += w;
    }

    let y = (ART - span) / 2 + wave;
    boundaries[0][s] = y;
    for (let r = 0; r < RIBBONS; r++) {
      y += (weights[r] / total) * span;
      boundaries[r + 1][s] = y;
    }
  }

  push();
  scale(viewScale);
  translate(OFFSET, OFFSET);

  drawingContext.save();
  drawingContext.beginPath();
  drawingContext.rect(0, 0, ART, ART);
  drawingContext.clip();

  stroke(0);
  strokeWeight(4);
  strokeJoin(ROUND);

  for (let r = 0; r < RIBBONS; r++) {
    const v = r / RIBBONS;

    for (let s = 0; s < STEPS; s++) {
      const u = s / STEPS;
      const x0 = u * ART;
      const x1 = ((s + 1) / STEPS) * ART;

      const yTop0 = boundaries[r][s];
      const yTop1 = boundaries[r][s + 1];
      const yBot0 = boundaries[r + 1][s];
      const yBot1 = boundaries[r + 1][s + 1];

      const field =
        sin(TWO_PI * (u * 1.4 + v * 1.0) + phaseB) +
        (noise(u * 1.8, v * 1.8, zoff + 300) - 0.5) * 1.1;

      const band = floor(map(field, -1.6, 1.6, 0, palette.length));
      const idx = constrain(band, 0, palette.length - 1);

      fill(palette[idx]);
      quad(x0, yTop0, x1, yTop1, x1, yBot1, x0, yBot0);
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
