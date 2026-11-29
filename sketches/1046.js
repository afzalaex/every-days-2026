const SIZE = 1000;
const ART = 500;
const OFFSET = 250;

const RINGS = 40;
const SEGMENTS = 40;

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

  const palette = [];
  for (let i = 0; i < 10; i++) {
    palette.push(randomColor());
  }

  const phase = random(TWO_PI);
  const zoff = random(1000);
  const twist = random(0.3, 1.6);
  const density = random(0.5, 1.3);

  push();
  scale(viewScale);
  translate(OFFSET, OFFSET);

  drawingContext.save();
  drawingContext.beginPath();
  drawingContext.rect(0, 0, ART, ART);
  drawingContext.clip();

  translate(ART / 2, ART / 2);

  stroke(0);
  strokeWeight(1);
  strokeJoin(ROUND);

  const maxR = (ART / 2) * Math.SQRT2 + 4;

  for (let r = 0; r < RINGS; r++) {
    const inner = map(r, 0, RINGS, 0, maxR);
    const outer = map(r + 1, 0, RINGS, 0, maxR);

    for (let s = 0; s < SEGMENTS; s++) {
      const a0 = map(s, 0, SEGMENTS, 0, TWO_PI) + phase + r * twist;
      const a1 = map(s + 1, 0, SEGMENTS, 0, TWO_PI) + phase + r * twist;

      const n = noise(
        cos(a0) * density + zoff,
        sin(a0) * density,
        r * 0.2 + zoff * 0.01
      );

      const value = n + 0.3 * sin(a0 * 1.7 + phase);

      const band = floor(
        map(constrain(value, 0, 1.3), 0, 1.3, 0, palette.length)
      );
      fill(palette[constrain(band, 0, palette.length - 1)]);

      beginShape();
      vertex(cos(a0) * inner, sin(a0) * inner);
      vertex(cos(a1) * inner, sin(a1) * inner);
      vertex(cos(a1) * outer, sin(a1) * outer);
      vertex(cos(a0) * outer, sin(a0) * outer);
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
