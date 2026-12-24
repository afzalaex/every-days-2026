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

  const paletteSize = floor(random(12, 24));
  const palette = [];
  for (let i = 0; i < paletteSize; i++) {
    palette.push(randomColor());
  }

  const ribbons = floor(random(25, 50));
  const points = floor(random(60, 100));
  const thickness = random(12, 24);
  const amp = random(22, 58);
  const freqBase = random(1.4, 2.6);
  const phaseBase = random(TWO_PI);
  const zoff = random(1000);

  push();
  scale(viewScale);
  translate(OFFSET, OFFSET);
  strokeCap(ROUND);

  for (let r = 0; r < ribbons; r++) {
    const xBase = map(r, 0, ribbons - 1, 20, ART - 20);
    const ribbonFreq = freqBase + random(-0.3, 0.3);
    const ribbonPhase = phaseBase + r * random(0.4, 1.1);
    const ribbonAmp = amp * random(0.65, 1.15);
    const colorShift = floor(random(palette.length));

    for (let p = 0; p < points; p++) {
      const t = p / (points - 1);
      const y = t * ART;

      const wave =
        sin(t * ribbonFreq * TWO_PI + ribbonPhase) * ribbonAmp +
        (noise(t * 2.1, r * 0.4, zoff) - 0.5) * ribbonAmp * 0.55;

      const x = constrain(xBase + wave, 6, ART - 6);

      const band = floor(
        map(
          t + noise(t * 2.8, r * 0.6, zoff + 8) * 0.35,
          0,
          1.35,
          0,
          palette.length
        )
      );
      const idx = (band + colorShift) % palette.length;
      stroke(palette[idx]);

      const len = thickness * (0.8 + 0.4 * sin(t * PI + r));
      const ang = HALF_PI + wave * 0.015;
      const dx = (cos(ang) * len) / 2;
      const dy = (sin(ang) * len) / 2;

      strokeWeight(random(2.2, 4.8));
      line(x - dx, y - dy, x + dx, y + dy);
    }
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
  generateArt();
}
