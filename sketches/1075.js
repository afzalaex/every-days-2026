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

  for (let i = 0; i < 50; i++) {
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

  drawArtwork();

  redraw();
}

function draw() {
  background(0);

  if (artGraphics) {
    image(artGraphics, 0, 0, width, height);
  }
}

function drawArtwork() {
  const g = artGraphics;

  g.push();
  g.translate(OFFSET, OFFSET);
  g.noStroke();

  const divisions = [random(115, 175), random(150, 215)];

  const y1 = divisions[0];
  const y2 = y1 + divisions[1];

  const topCuts = makeCuts(floor(random(5, 10)));
  const middleCuts = makeCuts(floor(random(7, 13)));
  const bottomCuts = makeCuts(floor(random(4, 9)));

  drawZone(g, 0, y1, topCuts, 0);
  drawZone(g, y1, y2 - y1, middleCuts, 1);
  drawZone(g, y2, ART - y2, bottomCuts, 2);

  const passageX = random(ART * 0.25, ART * 0.75);
  const passageW = random(ART * 0.045, ART * 0.11);

  let py = 0;

  while (py < ART) {
    const h = min(random(12, 48), ART - py);
    const col = pickColor();

    g.fill(col[0], col[1], col[2]);
    g.rect(passageX, py, passageW, h);

    py += h;
  }

  g.stroke(0);
  g.strokeWeight(10);

  g.line(0, y1, ART, y1);
  g.line(0, y2, ART, y2);

  g.pop();
}

function makeCuts(count) {
  const cuts = [0];
  const weights = [];

  for (let i = 0; i < count; i++) {
    weights.push(random(0.55, 1.65));
  }

  const total = weights.reduce((a, b) => a + b, 0);
  let position = 0;

  for (let i = 0; i < count; i++) {
    position += (weights[i] / total) * ART;
    cuts.push(i === count - 1 ? ART : position);
  }

  return cuts;
}

function drawZone(g, y, h, cuts, zoneIndex) {
  const count = cuts.length - 1;
  const baseColor = floor(random(palette.length));
  let previous = -1;

  for (let i = 0; i < count; i++) {
    let colIndex = (baseColor + i * 7 + zoneIndex * 11) % palette.length;

    if (colIndex === previous) {
      colIndex = (colIndex + 1) % palette.length;
    }

    previous = colIndex;

    const col = palette[colIndex];
    const x = cuts[i];
    const w = cuts[i + 1] - x;

    g.noStroke();
    g.fill(col[0], col[1], col[2]);
    g.rect(x, y, w + 0.5, h + 0.5);

    if (random() < 0.36 && w > 35 && h > 45) {
      const split = random(0.3, 0.7);
      const splitY = y + h * split;
      const sub = pickColor();

      g.fill(sub[0], sub[1], sub[2]);
      g.rect(x, splitY, w + 0.5, h * (1 - split) + 0.5);
    }
  }
}

function pickColor() {
  return palette[floor(random(palette.length))];
}

function windowResized() {
  computeScale();
  resizeCanvas(SIZE * viewScale, SIZE * viewScale);
  redraw();
}

function mousePressed() {
  if (mouseX >= 0 && mouseX < width && mouseY >= 0 && mouseY < height) {
    generateArt();
    return false;
  }
}
