const SIZE = 1000;
const ART = 500;
const OFFSET = 250;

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
  noStroke();
  generateArt();
}

function draw() {}

function pickColor() {
  return color(
    random(MIN_COLOR, MAX_COLOR),
    random(MIN_COLOR, MAX_COLOR),
    random(MIN_COLOR, MAX_COLOR)
  );
}

function triangleWave(t) {
  const f = ((t % 1) + 1) % 1;
  return 1 - 4 * abs(f - 0.5);
}

function generateArt() {
  background(0);

  randomSeed(floor(random(1000000)));

  push();
  scale(viewScale);
  translate(OFFSET, OFFSET);

  const bands = floor(random(25, 50));
  const spacing = ART / bands;
  const thickness = spacing;

  const amplitude = random(13, 21);
  const period = random(155, 225);
  const phaseStep = random(0.105, 0.145);
  const phaseStart = random(1);

  function centerY(x, i) {
    const phase = phaseStart + i * phaseStep;
    const wave = triangleWave(x / period + phase);

    return ART / 2 + (i - (bands - 1) / 2) * spacing + amplitude * wave;
  }

  for (let i = 0; i < bands; i++) {
    const upper = [];
    const lower = [];

    for (let x = 0; x <= ART; x += 2) {
      const y = centerY(x, i);

      upper.push({ x, y: y - thickness / 2 });
      lower.push({ x, y: y + thickness / 2 });
    }

    fill(pickColor());
    beginShape();

    for (const p of upper) {
      vertex(p.x, p.y);
    }

    for (let j = lower.length - 1; j >= 0; j--) {
      vertex(lower[j].x, lower[j].y);
    }

    endShape(CLOSE);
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
