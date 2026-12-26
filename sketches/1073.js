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

  background(0);
  image(artGraphics, 0, 0, width, height);
}

function draw() {
  if (artGraphics) {
    background(0);
    image(artGraphics, 0, 0, width, height);
  }
}

function drawArtwork() {
  const g = artGraphics;

  g.push();
  g.translate(OFFSET, OFFSET);
  g.noStroke();

  const topHeight = random(160, 190);
  const middleHeight = random(125, 165);
  const bottomHeight = ART - topHeight - middleHeight;

  const columns = floor(random(7, 10));
  const columnWidths = [];
  const columnColors = [];

  for (let i = 0; i < columns; i++) {
    columnWidths.push(ART / columns);
  }

  let previousColor = -1;

  for (let i = 0; i < columns; i++) {
    let choice = floor(random(palette.length));

    if (choice === previousColor) {
      choice =
        (choice + 1 + floor(random(palette.length - 1))) % palette.length;
    }

    columnColors.push(choice);
    previousColor = choice;
  }

  drawVerticalBands(g, 0, topHeight, columnWidths, columnColors);

  drawVerticalBands(
    g,
    topHeight + middleHeight,
    bottomHeight,
    columnWidths,
    columnColors
  );

  const rows = floor(random(4, 12));
  const rowHeight = middleHeight / rows;

  const centerStart = floor(columns / 2) - 1;
  const centerWidth = 2;

  for (let r = 0; r < rows; r++) {
    const y = topHeight + r * rowHeight;
    const h = rowHeight + 0.5;

    const rowColor =
      palette[(r + floor(random(palette.length))) % palette.length];

    g.fill(rowColor[0], rowColor[1], rowColor[2]);
    g.rect(0, y, ART, h);

    let x = 0;

    for (let c = 0; c < columns; c++) {
      const w = columnWidths[c];

      if (c >= centerStart && c < centerStart + centerWidth) {
        const centerColor = palette[(r + c + 1) % palette.length];

        g.fill(centerColor[0], centerColor[1], centerColor[2]);
        g.rect(x, y, w, h);
      }

      x += w;
    }
  }

  g.noFill();
  g.stroke(0);
  g.strokeWeight(1);

  let x = 0;

  for (let i = 0; i <= columns; i++) {
    g.line(x, 0, x, ART);

    if (i < columns) {
      x += columnWidths[i];
    }
  }

  g.line(0, 0, ART, 0);
  g.line(0, topHeight, ART, topHeight);
  g.line(0, topHeight + middleHeight, ART, topHeight + middleHeight);
  g.line(0, ART, ART, ART);

  for (let r = 1; r < rows; r++) {
    const y = topHeight + r * rowHeight;
    g.line(0, y, ART, y);
  }

  g.pop();
}

function drawVerticalBands(g, startY, bandHeight, widths, colorOrder) {
  let x = 0;

  for (let i = 0; i < widths.length; i++) {
    const col = palette[colorOrder[i]];

    g.fill(col[0], col[1], col[2]);
    g.rect(x, startY, widths[i] + 0.5, bandHeight + 0.5);

    x += widths[i];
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
