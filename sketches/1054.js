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
  rectMode(CORNER);
  generateArt();
}

function draw() {}

function randomColor() {
  return color(
    random(MIN_COLOR, MAX_COLOR),
    random(MIN_COLOR, MAX_COLOR),
    random(MIN_COLOR, MAX_COLOR)
  );
}

function generateArt() {
  background(0);
  noStroke();
  rectMode(CORNER);

  push();
  scale(viewScale);
  translate(OFFSET, OFFSET);

  const cells = [];
  subdivide(0, 0, ART, ART, 0, cells);

  const palette = [];
  for (let i = 0; i < 9; i++) {
    palette.push(randomColor());
  }

  const bleed = 1;

  for (const c of cells) {
    fill(random(palette));
    rect(c.x - bleed, c.y - bleed, c.w + bleed * 2, c.h + bleed * 2);
  }

  pop();
}

function subdivide(x, y, w, h, depth, cells) {
  const canSplit = depth < 5 && w >= 50 && h >= 50;
  const shouldSplit = canSplit && (depth < 2 || random() < 0.72);

  if (!shouldSplit) {
    cells.push({ x, y, w, h });
    return;
  }

  if (random() < 0.5) {
    const ratio = random([0.3, 0.4, 0.5, 0.6, 0.7]);
    const split = floor(w * ratio);

    if (split <= 0 || split >= w) {
      cells.push({ x, y, w, h });
      return;
    }

    subdivide(x, y, split, h, depth + 1, cells);
    subdivide(x + split, y, w - split, h, depth + 1, cells);
  } else {
    const ratio = random([0.3, 0.4, 0.5, 0.6, 0.7]);
    const split = floor(h * ratio);

    if (split <= 0 || split >= h) {
      cells.push({ x, y, w, h });
      return;
    }

    subdivide(x, y, w, split, depth + 1, cells);
    subdivide(x, y + split, w, h - split, depth + 1, cells);
  }
}

function mousePressed() {
  if (mouseX >= 0 && mouseX <= width && mouseY >= 0 && mouseY <= height) {
    generateArt();
  }
}

function windowResized() {
  computeScale();
  resizeCanvas(SIZE * viewScale, SIZE * viewScale);
  redraw();
}
