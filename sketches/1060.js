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
  translate(OFFSET + ART / 2, OFFSET + ART / 2);

  const palette = [];
  for (let i = 0; i < floor(random(8, 20)); i++) {
    palette.push(pickColor());
  }

  const spokes = floor(random(28, 56));
  const maxLen = ART / 2 - 6;

  for (let i = 0; i < spokes; i++) {
    const angle = (i / spokes) * TWO_PI + random(-0.04, 0.04);
    const len = random(maxLen * 0.45, maxLen);
    const thick = random(4, 18);

    push();
    rotate(angle);
    fill(random(palette));
    rect(-thick / 2, random(-8, 12), thick, len);
    pop();
  }

  pop();
}

function mousePressed() {
  if (mouseX >= 0 && mouseX < width && mouseY >= 0 && mouseY < height) {
    generateArt();
    return false;
  }
}

function keyPressed() {
  if (key === " ") generateArt();
}

function windowResized() {
  computeScale();
  resizeCanvas(SIZE * viewScale, SIZE * viewScale);
  generateArt();
}
