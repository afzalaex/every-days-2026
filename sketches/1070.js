const SIZE = 1000;
const ART = 500;
const OFFSET = 250;

const MIN_COLOR = 155;
const MAX_COLOR = 255;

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
  for (let i = 0; i < 48; i++) {
    palette.push([
      random(MIN_COLOR, MAX_COLOR),
      random(MIN_COLOR, MAX_COLOR),
      random(MIN_COLOR, MAX_COLOR),
    ]);
  }

  artGraphics = createGraphics(SIZE, SIZE);
  artGraphics.pixelDensity(1);
  artGraphics.background(0);
  artGraphics.noStroke();

  const cols = floor(random(8, 14));
  const rows = floor(random(8, 14));
  const cellW = ART / cols;
  const cellH = ART / rows;
  const amp = random(0.15, 0.35) * min(cellW, cellH);
  const freqA = random(1.5, 3.5);
  const freqB = random(1.5, 3.5);

  const pts = [];
  for (let j = 0; j <= rows; j++) {
    pts[j] = [];
    for (let i = 0; i <= cols; i++) {
      const x = i / cols;
      const y = j / rows;
      const dx = sin(x * freqA * TWO_PI + y * 2) * amp;
      const dy = cos(y * freqB * TWO_PI + x * 2) * amp;
      pts[j][i] = {
        x: OFFSET + i * cellW + dx,
        y: OFFSET + j * cellH + dy,
      };
    }
  }

  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const a = pts[j][i];
      const b = pts[j][i + 1];
      const c = pts[j + 1][i + 1];
      const d = pts[j + 1][i];
      const col = palette[floor(random(palette.length))];
      artGraphics.fill(col[0], col[1], col[2]);
      artGraphics.beginShape();
      artGraphics.vertex(a.x, a.y);
      artGraphics.vertex(b.x, b.y);
      artGraphics.vertex(c.x, c.y);
      artGraphics.vertex(d.x, d.y);
      artGraphics.endShape(CLOSE);
    }
  }

  background(0);
  image(artGraphics, 0, 0, width, height);
}

function windowResized() {
  computeScale();
  resizeCanvas(SIZE * viewScale, SIZE * viewScale);
  generateArt();
}

function mousePressed() {
  if (mouseX >= 0 && mouseX < width && mouseY >= 0 && mouseY < height) {
    generateArt();
    return false;
  }
}
