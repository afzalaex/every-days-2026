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

  const rings = floor(random(12, 24));
  const sectors = floor(random(12, 24));

  const zoff = random(1000);
  const phase = random(TWO_PI);
  const freqR = random(0.8, 1.6);
  const freqA = random(0.6, 1.4);

  const maxR = ART / 2 - 8;

  push();
  scale(viewScale);
  translate(OFFSET + ART / 2, OFFSET + ART / 2);

  noStroke();

  for (let r = 0; r < rings; r++) {
    const inner = map(r, 0, rings, 0, maxR);
    const outer = map(r + 1, 0, rings, 0, maxR);
    const midR = (inner + outer) / 2;

    for (let s = 0; s < sectors; s++) {
      const a0 = (s / sectors) * TWO_PI;
      const a1 = ((s + 1) / sectors) * TWO_PI;
      const midA = (a0 + a1) / 2;

      const u = midR / maxR;
      const v = midA / TWO_PI;

      const field =
        sin(TWO_PI * (u * freqR + phase)) * 0.6 +
        cos(TWO_PI * (v * freqA * 2 + phase * 0.7)) * 0.5 +
        (noise(u * 2.2, v * 3.4, zoff) - 0.5) * 1.4;

      const band = floor(map(field, -2.0, 2.0, 0, palette.length));
      const idx = constrain(band, 0, palette.length - 1);

      fill(palette[idx]);

      beginShape();
      for (let i = 0; i <= 6; i++) {
        const a = lerp(a0, a1, i / 6);
        vertex(cos(a) * outer, sin(a) * outer);
      }
      for (let i = 6; i >= 0; i--) {
        const a = lerp(a0, a1, i / 6);
        vertex(cos(a) * inner, sin(a) * inner);
      }
      endShape(CLOSE);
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
