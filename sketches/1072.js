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

  const ribbons = floor(random(15, 30));
  const segs = floor(random(30, 60));
  const amp = random(15, 30);
  const freq = random(1.1, 2.2);

  for (let rib = 0; rib < ribbons; rib++) {
    const xBase = OFFSET + (rib + 0.5) * (ART / ribbons);
    const phase = random(TWO_PI);
    const ribAmp = amp * random(0.7, 1.1);
    const col = palette[floor(random(palette.length))];
    artGraphics.fill(col[0], col[1], col[2]);

    for (let p = 0; p < segs; p++) {
      const t0 = p / segs;
      const t1 = (p + 1) / segs;
      const y0 = OFFSET + t0 * ART;
      const y1 = OFFSET + t1 * ART;

      const w0 = sin(t0 * freq * TWO_PI + phase) * ribAmp;
      const w1 = sin(t1 * freq * TWO_PI + phase) * ribAmp;
      const half = (ART / ribbons) * 0.48;

      artGraphics.beginShape();
      artGraphics.vertex(xBase + w0 - half, y0);
      artGraphics.vertex(xBase + w0 + half, y0);
      artGraphics.vertex(xBase + w1 + half, y1);
      artGraphics.vertex(xBase + w1 - half, y1);
      artGraphics.endShape(CLOSE);
    }
  }

  background(0);
  image(artGraphics, 0, 0, width, height);
}

function draw() {
  if (artGraphics) {
    background(0);
    image(artGraphics, 0, 0, width, height);
  }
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
