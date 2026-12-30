const SIZE = 1000;
const ART = 500;
const OFFSET = 250;

const MIN_COLOR = 155;
const MAX_COLOR = 255;

let viewScale = 1;
let artSeed;

function computeScale() {
  viewScale = min(1, windowWidth / SIZE, windowHeight / SIZE);
}

function setup() {
  computeScale();
  createCanvas(SIZE * viewScale, SIZE * viewScale);
  pixelDensity(1);
  noLoop();
  generateArt();
}

function randomColor() {
  return color(
    floor(random(MIN_COLOR, MAX_COLOR + 1)),
    floor(random(MIN_COLOR, MAX_COLOR + 1)),
    floor(random(MIN_COLOR, MAX_COLOR + 1))
  );
}

function generateArt() {
  artSeed = floor(random(1000000));
  randomSeed(artSeed);
  noiseSeed(artSeed);

  background(0);

  const palette = [];
  for (let i = 0; i < 9; i++) {
    palette.push(randomColor());
  }

  const cols = floor(random(17, 25));
  const rows = floor(random(17, 25));

  const colWidths = [];
  const rowHeights = [];

  let totalW = 0;
  let totalH = 0;

  const zoff = random(1000);

  for (let c = 0; c < cols; c++) {
    const w = map(noise(c * 0.22, zoff), 0, 1, 0.55, 1.75);
    colWidths.push(w);
    totalW += w;
  }

  for (let r = 0; r < rows; r++) {
    const h = map(noise(50 + r * 0.22, zoff), 0, 1, 0.55, 1.75);
    rowHeights.push(h);
    totalH += h;
  }

  for (let c = 0; c < cols; c++) {
    colWidths[c] = (colWidths[c] / totalW) * ART;
  }

  for (let r = 0; r < rows; r++) {
    rowHeights[r] = (rowHeights[r] / totalH) * ART;
  }

  const colorOffsetX = random(1000);
  const colorOffsetY = random(1000);
  const colorScale = random(0.075, 0.13);

  push();
  scale(viewScale);
  translate(OFFSET, OFFSET);

  noStroke();

  let y = 0;

  for (let r = 0; r < rows; r++) {
    let x = 0;

    for (let c = 0; c < cols; c++) {
      const nx = colorOffsetX + c * colorScale;
      const ny = colorOffsetY + r * colorScale;

      const field = noise(nx, ny);
      const wave = sin(c * 0.28 + r * 0.17) * 0.07;

      let colorIndex = floor(
        constrain(field + wave, 0, 0.999) * palette.length
      );

      if (random() < 0.12) {
        colorIndex = floor(noise(nx * 0.5, ny * 0.5) * palette.length);
      }

      fill(palette[colorIndex]);

      rect(x, y, colWidths[c] + 1, rowHeights[r] + 1);

      x += colWidths[c];
    }

    y += rowHeights[r];
  }

  pop();
}

function draw() {
  generateArt();
}

function mousePressed() {
  generateArt();
  return false;
}

function windowResized() {
  computeScale();
  resizeCanvas(SIZE * viewScale, SIZE * viewScale);
  generateArt();
}
