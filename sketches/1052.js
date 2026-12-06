const SIZE = 1000;
const ART = 500;
const OFFSET = 250;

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

  const paletteSize = floor(random(16, 32));
  const palette = [];
  for (let i = 0; i < paletteSize; i++) {
    palette.push(randomColor());
  }

  const ribbons = floor(random(7, 14));
  const points = floor(random(80, 140));
  const thickness = random(8, 18);
  const amp = random(28, 72);
  const freqBase = random(1.2, 2.8);
  const phaseBase = random(TWO_PI);
  const zoff = random(1000);

  push();
  scale(viewScale);
  translate(OFFSET, OFFSET);

  noStroke();

  for (let r = 0; r < ribbons; r++) {
    const yBase = map(r, 0, ribbons - 1, 20, ART - 20);
    const ribbonFreq = freqBase + random(-0.4, 0.4);
    const ribbonPhase = phaseBase + r * random(0.3, 0.9);
    const ribbonAmp = amp * random(0.6, 1.2);
    const colorShift = floor(random(palette.length));

    for (let p = 0; p < points; p++) {
      const t = p / (points - 1);
      const x = t * ART;

      const wave =
        sin(t * ribbonFreq * TWO_PI + ribbonPhase) * ribbonAmp +
        (noise(t * 2.4, r * 0.35, zoff) - 0.5) * ribbonAmp * 0.6;

      const y = constrain(yBase + wave, 4, ART - 4);

      const band = floor(
        map(
          t + noise(t * 3, r * 0.5, zoff + 10) * 0.4,
          0,
          1.4,
          0,
          palette.length
        )
      );
      const idx = (band + colorShift) % palette.length;
      fill(palette[idx]);

      const sz = thickness * (0.7 + 0.5 * sin(t * PI * 2 + r));
      ellipse(x, y, sz, sz * 0.65);
    }
  }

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
