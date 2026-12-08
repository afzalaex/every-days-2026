const SIZE = 1000;
const ART = 500;
const OFFSET = 250;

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
  generateArt();
}

function draw() {}

function pickColor() {
  return color(
    random(MIN_COLOR, MAX_COLOR),
    random(MIN_COLOR, MAX_COLOR),
    random(MIN_COLOR, MAX_COLOR)
  );
}

function generateArt() {
  background(0);

  push();
  scale(viewScale);

  const palette = [];
  for (let i = 0; i < 45; i++) {
    palette.push(pickColor());
  }

  const left = OFFSET;
  const top = OFFSET;
  const right = OFFSET + ART;
  const bottom = OFFSET + ART;

  fill(palette[0]);
  rect(left, top, ART, ART);

  let bands = [0];
  let bandPosition = 0;

  while (bandPosition < ART) {
    bandPosition += random(25, 85);
    bands.push(min(bandPosition, ART));
  }

  for (let i = 0; i < bands.length - 1; i++) {
    const y1 = bands[i];
    const y2 = bands[i + 1];
    const h = y2 - y1;

    if (random() < 0.35) {
      fill(random(palette));
      rect(left, top + y1, ART, h);
      continue;
    }

    const divisions = floor(random(2, 6));
    const cuts = [0, ART];

    for (let j = 0; j < divisions - 1; j++) {
      cuts.push(random(35, ART - 35));
    }

    cuts.sort((a, b) => a - b);

    for (let j = 0; j < cuts.length - 1; j++) {
      fill(random(palette));
      rect(left + cuts[j], top + y1, cuts[j + 1] - cuts[j], h);
    }
  }

  const slabCount = floor(random(5, 10));

  for (let i = 0; i < slabCount; i++) {
    const x = random(left, right - 35);
    const y = random(top, bottom - 35);
    const w = random(35, 175);
    const h = random(65, 250);

    fill(random(palette));
    rect(x, y, min(w, right - x), min(h, bottom - y));
  }

  const barCount = floor(random(3, 7));

  for (let i = 0; i < barCount; i++) {
    fill(random(palette));

    if (random() < 0.5) {
      const y = random(top, bottom - 12);
      const h = random(12, 35);

      rect(left, y, ART, min(h, bottom - y));
    } else {
      const x = random(left, right - 12);
      const w = random(12, 35);

      rect(x, top, min(w, right - x), ART);
    }
  }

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
