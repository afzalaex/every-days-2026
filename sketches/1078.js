const SIZE = 1000;
const ART = 500;
const OFFSET = 250;

const MIN_COLOR = 155;
const MAX_COLOR = 255;
const PIXEL = 22;

let artSeed;
let viewScale = 1;

function computeScale() {
  viewScale = min(1, windowWidth / SIZE, windowHeight / SIZE);
  resizeCanvas(floor(SIZE * viewScale), floor(SIZE * viewScale));
}

function setup() {
  createCanvas(SIZE, SIZE);
  pixelDensity(1);
  computeScale();
  noLoop();
  regenerate();
}

function draw() {
  background(0);

  randomSeed(artSeed);
  noiseSeed(artSeed);

  push();
  scale(viewScale);
  translate(OFFSET, OFFSET);
  noStroke();

  const palette = [];

  for (let i = 0; i < 27; i++) {
    palette.push(
      color(
        random(MIN_COLOR, MAX_COLOR),
        random(MIN_COLOR, MAX_COLOR),
        random(MIN_COLOR, MAX_COLOR)
      )
    );
  }

  const positions = [];
  const occupied = new Set();
  const grid = 12;
  const spacing = 40;
  const margin = (ART - (grid - 1) * spacing) / 2;

  const paths = [
    {
      count: 9,
      x: floor(random(3, 9)),
      y: floor(random(3, 9)),
      angle: random(TWO_PI),
      turn: random(-0.8, 0.8),
      bend: random(0.12, 0.65),
    },
    {
      count: 9,
      x: floor(random(3, 9)),
      y: floor(random(3, 9)),
      angle: random(TWO_PI),
      turn: random(-0.8, 0.8),
      bend: random(0.12, 0.65),
    },
    {
      count: 9,
      x: floor(random(3, 9)),
      y: floor(random(3, 9)),
      angle: random(TWO_PI),
      turn: random(-0.8, 0.8),
      bend: random(0.12, 0.65),
    },
  ];

  for (const path of paths) {
    let gx = path.x;
    let gy = path.y;
    let angle = path.angle;

    for (let j = 0; j < path.count; j++) {
      let found = false;

      for (let attempt = 0; attempt < 100; attempt++) {
        let px = gx;
        let py = gy;

        if (j > 0 || attempt > 0) {
          angle += random(-path.bend, path.bend);
          px = gx + round(cos(angle));
          py = gy + round(sin(angle));
        }

        px = constrain(px, 0, grid - 1);
        py = constrain(py, 0, grid - 1);

        const id = px + py * grid;

        if (!occupied.has(id)) {
          occupied.add(id);
          positions.push({ x: px, y: py });
          gx = px;
          gy = py;
          found = true;
          break;
        }

        angle += random(-1.8, 1.8);
      }

      if (!found) {
        for (let k = 0; k < grid * grid; k++) {
          const id = floor(random(grid * grid));
          if (!occupied.has(id)) {
            occupied.add(id);
            positions.push({
              x: id % grid,
              y: floor(id / grid),
            });
            gx = id % grid;
            gy = floor(id / grid);
            break;
          }
        }
      }
    }
  }

  for (let i = positions.length - 1; i > 0; i--) {
    const j = floor(random(i + 1));
    [palette[i], palette[j]] = [palette[j], palette[i]];
  }

  for (let i = 0; i < 27; i++) {
    const p = positions[i];

    fill(palette[i]);
    rect(
      margin + p.x * spacing - PIXEL / 2,
      margin + p.y * spacing - PIXEL / 2,
      PIXEL,
      PIXEL
    );
  }

  pop();
}

function regenerate() {
  artSeed = floor(random(1000000));
  redraw();
}

function mousePressed() {
  if (mouseX >= 0 && mouseX < width && mouseY >= 0 && mouseY < height) {
    regenerate();
  }
}

function windowResized() {
  computeScale();
  redraw();
}
