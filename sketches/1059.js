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
  noFill();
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

function generateArt() {
  background(0);
  randomSeed(floor(random(1000000)));

  push();
  scale(viewScale);
  translate(OFFSET, OFFSET);

  const palette = [];
  for (let i = 0; i < 24; i++) {
    palette.push(pickColor());
  }

  let x = 0;
  let y = 0;
  let w = ART;
  let h = ART;

  const layers = floor(random(8, 16));

  for (let i = 0; i < layers; i++) {
    const weight = random(2, 14);
    const inset = random(6, 22);

    if (w < 60 || h < 60) break;

    stroke(random(palette));
    strokeWeight(weight);
    rect(x + weight / 2, y + weight / 2, w - weight, h - weight);

    x += weight + inset;
    y += weight + inset;
    w -= (weight + inset) * 2;
    h -= (weight + inset) * 2;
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
