const SIZE = 1000;
const ART = 500;
const OFFSET = 250;

const MIN_COLOR = 155;
const MAX_COLOR = 255;

let palette = [];
let compositionSeed;
let viewScale = 1;
let artCanvas;

function computeScale() {
  viewScale = min(1, windowWidth / SIZE, windowHeight / SIZE);
}

function setup() {
  computeScale();
  pixelDensity(1);

  artCanvas = createCanvas(SIZE * viewScale, SIZE * viewScale);

  noLoop();
  regenerate();
}

function windowResized() {
  computeScale();
  resizeCanvas(SIZE * viewScale, SIZE * viewScale);
  redraw();
}

function regenerate() {
  compositionSeed = floor(random(1000000));
  randomSeed(compositionSeed);
  generatePalette();
  redraw();
}

function generatePalette() {
  palette = [];

  const count = floor(random(20, 40));

  for (let i = 0; i < count; i++) {
    palette.push(
      color(
        random(MIN_COLOR, MAX_COLOR),
        random(MIN_COLOR, MAX_COLOR),
        random(MIN_COLOR, MAX_COLOR)
      )
    );
  }
}

function draw() {
  background(0);

  randomSeed(compositionSeed);

  push();
  scale(viewScale);
  translate(OFFSET, OFFSET);
  noStroke();

  const count = floor(random(5, 9));
  const slant = random(0.22, 0.42);

  let heights = [];
  let remaining = ART;

  for (let i = 0; i < count; i++) {
    let h;

    if (i === count - 1) {
      h = remaining;
    } else {
      const left = count - i;
      const ideal = remaining / left;

      h = constrain(
        ideal * random(0.72, 1.28),
        28,
        remaining - (left - 1) * 28
      );
    }

    heights.push(h);
    remaining -= h;
  }

  let y = 0;
  let previousColors = [];

  for (let row = 0; row < count; row++) {
    const h = heights[row];
    const shift = (row % 2 === 0 ? 1 : -1) * h * slant;

    const cuts = [0];
    let x = random(45, 95);

    while (x < ART - 35) {
      cuts.push(x);
      x += random(48, 115);
    }

    cuts.push(ART);

    for (let i = 0; i < cuts.length - 1; i++) {
      const x0 = cuts[i];
      const x1 = cuts[i + 1];

      const leftShift = i === 0 ? 0 : shift;
      const rightShift = i === cuts.length - 2 ? 0 : shift;

      let ci = floor(random(palette.length));

      if (previousColors[i] !== undefined && random() < 0.65) {
        ci =
          (previousColors[i] + floor(random(2, palette.length - 1))) %
          palette.length;
      }

      fill(palette[ci]);

      beginShape();
      vertex(x0 + leftShift, y);
      vertex(x1 + rightShift, y);
      vertex(x1, y + h);
      vertex(x0, y + h);
      endShape(CLOSE);
    }

    previousColors = cuts.slice(0, -1).map(() => floor(random(palette.length)));

    y += h;
  }

  pop();
}

function mousePressed() {
  regenerate();
}
