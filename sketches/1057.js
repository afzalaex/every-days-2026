const SIZE = 1000;
const ART = 500;
const OFFSET = (SIZE - ART) / 2;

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

function generateArt() {
  background(0);
  randomSeed(floor(random(1000000)));

  push();
  scale(viewScale);
  translate(OFFSET, OFFSET);

  const paletteSize = floor(random(10, 20));
  const palette = [];
  for (let i = 0; i < paletteSize; i++) {
    palette.push(pickColor());
  }

  const vCuts = [0];
  const hCuts = [0];

  let pos = 0;
  while (pos < ART) {
    pos += random(28, 90);
    if (pos < ART - 20) vCuts.push(pos);
  }
  vCuts.push(ART);

  pos = 0;
  while (pos < ART) {
    pos += random(28, 90);
    if (pos < ART - 20) hCuts.push(pos);
  }
  hCuts.push(ART);

  vCuts.sort((a, b) => a - b);
  hCuts.sort((a, b) => a - b);

  const bleed = 1;

  for (let i = 0; i < hCuts.length - 1; i++) {
    for (let j = 0; j < vCuts.length - 1; j++) {
      const x = vCuts[j];
      const y = hCuts[i];
      const w = vCuts[j + 1] - x;
      const h = hCuts[i + 1] - y;

      fill(random(palette));
      rect(x - bleed, y - bleed, w + bleed * 2, h + bleed * 2);
    }
  }

  pop();
}

function mousePressed() {
  if (mouseX >= 0 && mouseX <= width && mouseY >= 0 && mouseY <= height) {
    generateArt();
  }
}

function windowResized() {
  computeScale();
  resizeCanvas(SIZE * viewScale, SIZE * viewScale);
  generateArt();
}
