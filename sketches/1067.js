const SIZE = 1000;
const ART = 500;
const OFFSET = 250;

const MIN_COLOR = 155;
const MAX_COLOR = 255;

const COLS = 100;
const ROWS = 100;

let palette = [];
let viewScale = 1;
let artGraphics;

function computeScale() {
  viewScale = min(1, windowWidth / SIZE, windowHeight / SIZE);
}

function setup() {
  computeScale();
  pixelDensity(1);

  createCanvas(SIZE * viewScale, SIZE * viewScale);
  noLoop();

  generateArt();
}

function generateArt() {
  randomSeed(floor(random(1000000)));

  palette = [];

  for (let i = 0; i < 60; i++) {
    palette.push([
      random(MIN_COLOR, MAX_COLOR),
      random(MIN_COLOR, MAX_COLOR),
      random(MIN_COLOR, MAX_COLOR),
    ]);
  }

  const fieldA = {
    x: random(0.15, 0.85),
    y: random(0.15, 0.85),
    angle: random(-1.5, 1.5),
    frequency: random(2.0, 4.5),
    strength: random(0.8, 1.8),
  };

  const fieldB = {
    x: random(0.15, 0.85),
    y: random(0.15, 0.85),
    angle: random(-1.5, 1.5),
    frequency: random(2.0, 4.5),
    strength: random(0.8, 1.8),
  };

  const CELL = ART / COLS;
  const BLEED = 0.8;

  artGraphics = createGraphics(SIZE, SIZE);
  artGraphics.pixelDensity(1);
  artGraphics.background(0);
  artGraphics.noStroke();

  const points = [];

  for (let j = 0; j <= ROWS; j++) {
    points[j] = [];

    for (let i = 0; i <= COLS; i++) {
      const x = i / COLS;
      const y = j / ROWS;

      const ax = x - fieldA.x;
      const ay = y - fieldA.y;

      const bx = x - fieldB.x;
      const by = y - fieldB.y;

      const da = ax * cos(fieldA.angle) + ay * sin(fieldA.angle);

      const db = bx * cos(fieldB.angle) + by * sin(fieldB.angle);

      const ra = sqrt(ax * ax + ay * ay);
      const rb = sqrt(bx * bx + by * by);

      const va =
        sin(da * fieldA.frequency * TWO_PI + ra * 5.0) * fieldA.strength;

      const vb =
        sin(db * fieldB.frequency * TWO_PI - rb * 5.0) * fieldB.strength;

      points[j][i] = {
        x: OFFSET + i * CELL,
        y: OFFSET + j * CELL,
        value: va + vb,
      };
    }
  }

  for (let j = 0; j < ROWS; j++) {
    for (let i = 0; i < COLS; i++) {
      const a = points[j][i];
      const b = points[j][i + 1];
      const c = points[j + 1][i + 1];
      const d = points[j + 1][i];

      const cx = (i + 0.5) / COLS;
      const cy = (j + 0.5) / ROWS;

      const value = (a.value + b.value + c.value + d.value) / 4;

      const wave = sin(cx * 8.0 + cy * 5.0) + cos(cy * 9.0 - cx * 4.0);

      const index = constrain(
        floor(map(value + wave * 0.3, -3.5, 3.5, 0, palette.length - 1)),
        0,
        palette.length - 1
      );

      const col = palette[index];

      artGraphics.fill(col[0], col[1], col[2]);

      const x = OFFSET + i * CELL;
      const y = OFFSET + j * CELL;

      artGraphics.rect(
        x - BLEED,
        y - BLEED,
        CELL + BLEED * 2,
        CELL + BLEED * 2
      );
    }
  }

  artGraphics.noStroke();
  artGraphics.fill(0);
  artGraphics.rect(0, 0, SIZE, OFFSET);
  artGraphics.rect(0, OFFSET + ART, SIZE, SIZE);
  artGraphics.rect(0, OFFSET, OFFSET, ART);
  artGraphics.rect(OFFSET + ART, OFFSET, OFFSET, ART);

  background(0);
  image(artGraphics, 0, 0, width, height);
}

function draw() {
  background(0);

  if (artGraphics) {
    image(artGraphics, 0, 0, width, height);
  }
}

function windowResized() {
  computeScale();
  resizeCanvas(SIZE * viewScale, SIZE * viewScale);
  redraw();
}

function mousePressed() {
  if (mouseX >= 0 && mouseX <= width && mouseY >= 0 && mouseY <= height) {
    generateArt();
  }
}
