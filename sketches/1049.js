const SIZE = 1000;
const ART = 500;
const OFFSET = 250;

const MIN_COLOR = 155;
const MAX_COLOR = 255;

let viewScale = 1;
let palette = [];
let rings = [];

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

function generatePalette() {
  palette = [];
  for (let i = 0; i < 24; i++) palette.push(randomColor());
}

function generateArt() {
  generatePalette();
  rings = [];

  const ringCount = floor(random(2, 4));
  const radii = [0];
  for (let i = 1; i < ringCount; i++) {
    radii.push(random(radii[i - 1] + 40, ART / 2 - 30));
  }
  radii.push(ART / 2 - 8);
  radii.sort((a, b) => a - b);

  for (let r = 0; r < radii.length - 1; r++) {
    const sectors = floor(random(3, 8));
    const start = random(TWO_PI);
    const colors = [];
    for (let s = 0; s < sectors; s++)
      colors.push(floor(random(palette.length)));
    rings.push({
      inner: radii[r],
      outer: radii[r + 1],
      sectors,
      start,
      colors,
    });
  }
  redraw();
}

function draw() {
  background(0);
  push();
  scale(viewScale);
  translate(OFFSET + ART / 2, OFFSET + ART / 2);
  noStroke();

  for (const ring of rings) {
    const angleStep = TWO_PI / ring.sectors;
    for (let s = 0; s < ring.sectors; s++) {
      const a0 = ring.start + s * angleStep;
      const a1 = ring.start + (s + 1) * angleStep;
      fill(palette[ring.colors[s]]);
      beginShape();
      for (let i = 0; i <= 12; i++) {
        const a = lerp(a0, a1, i / 12);
        vertex(cos(a) * ring.outer, sin(a) * ring.outer);
      }
      for (let i = 12; i >= 0; i--) {
        const a = lerp(a0, a1, i / 12);
        vertex(cos(a) * ring.inner, sin(a) * ring.inner);
      }
      endShape(CLOSE);
    }
  }

  stroke(0);
  strokeWeight(5);
  strokeJoin(ROUND);
  noFill();

  for (const ring of rings) {
    if (ring.inner > 0) {
      ellipse(0, 0, ring.inner * 2, ring.inner * 2);
    }
    const angleStep = TWO_PI / ring.sectors;
    for (let s = 0; s < ring.sectors; s++) {
      const a = ring.start + s * angleStep;
      line(
        cos(a) * ring.inner,
        sin(a) * ring.inner,
        cos(a) * ring.outer,
        sin(a) * ring.outer
      );
    }
  }
  ellipse(0, 0, (ART / 2 - 8) * 2, (ART / 2 - 8) * 2);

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
  redraw();
}
