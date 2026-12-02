const SIZE = 1000;
const ART = 500;
const OFFSET = (SIZE - ART) / 2;

const MIN_COLOR = 155;
const MAX_COLOR = 255;

let viewScale = 1;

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

function generateArt() {
  background(0);

  randomSeed(floor(random(1000000)));
  noiseSeed(floor(random(1000000)));
  noiseDetail(2, 0.4);

  const paletteSize = floor(random(12, 24));
  const palette = [];
  for (let i = 0; i < paletteSize; i++) {
    palette.push(randomColor());
  }

  const cols = floor(random(14, 24));
  const cellSize = ART / cols;
  const rowH = cellSize * 0.866;
  const pad = 3;

  const totalCols = cols + pad * 2 + 1;
  const totalRows = ceil(ART / rowH) + pad * 2 + 1;

  const zoff = random(1000);
  const phaseA = random(TWO_PI);
  const phaseB = random(TWO_PI);
  const freqA = random(0.6, 1.4);
  const freqB = random(0.6, 1.4);
  const warpScale = random(1.1, 2.2);
  const maxDisp = cellSize * random(0.24, 0.36);
  const facetBias = random(0.04, 0.14);

  const pts = Array.from(
    { length: totalRows + 1 },
    () => new Array(totalCols + 1)
  );

  for (let r = 0; r <= totalRows; r++) {
    const xShift = r % 2 === 0 ? 0 : cellSize * 0.5;
    for (let c = 0; c <= totalCols; c++) {
      const bx = (c - pad) * cellSize + xShift;
      const by = (r - pad) * rowH;

      const u = bx / ART;
      const v = by / ART;

      const angle =
        noise(u * warpScale, v * warpScale, zoff) * TWO_PI * 2 +
        sin(TWO_PI * (u * 0.7 - v * 0.5) + phaseA);
      const disp =
        map(
          noise(u * warpScale + 40, v * warpScale + 40, zoff),
          0,
          1,
          0.15,
          1
        ) * maxDisp;

      pts[r][c] = {
        x: bx + cos(angle) * disp,
        y: by + sin(angle) * disp,
      };
    }
  }

  push();
  scale(viewScale);
  translate(OFFSET, OFFSET);

  drawingContext.save();
  drawingContext.beginPath();
  drawingContext.rect(0, 0, ART, ART);
  drawingContext.clip();

  stroke(0);
  strokeWeight(2);
  strokeJoin(ROUND);

  function drawFacet(p0, p1, p2, dir) {
    const cx = (p0.x + p1.x + p2.x) / 3;
    const cy = (p0.y + p1.y + p2.y) / 3;

    const u = cx / ART;
    const v = cy / ART;

    const field =
      sin(TWO_PI * (u * freqA + v * freqB) + phaseB) * 0.65 +
      cos(TWO_PI * (u * freqB - v * freqA) + phaseA * 0.6) * 0.45 +
      (noise(u * 2.0, v * 2.0, zoff + 200) - 0.5) * 1.35 +
      dir * facetBias;

    const band = floor(map(field, -1.8, 1.8, 0, palette.length));
    const idx = constrain(band, 0, palette.length - 1);

    fill(palette[idx]);
    triangle(p0.x, p0.y, p1.x, p1.y, p2.x, p2.y);
  }

  for (let r = 0; r < totalRows; r++) {
    for (let c = 0; c < totalCols; c++) {
      if (r % 2 === 0) {
        drawFacet(pts[r][c], pts[r][c + 1], pts[r + 1][c], -1);
        drawFacet(pts[r][c + 1], pts[r + 1][c + 1], pts[r + 1][c], 1);
      } else {
        drawFacet(pts[r][c], pts[r + 1][c + 1], pts[r + 1][c], 1);
        drawFacet(pts[r][c], pts[r][c + 1], pts[r + 1][c + 1], -1);
      }
    }
  }

  drawingContext.restore();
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
