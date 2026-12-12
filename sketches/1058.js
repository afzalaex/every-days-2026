const SIZE = 1000;
const ART = 500;
const OFFSET = (SIZE - ART) / 2;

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

  randomSeed(floor(random(100000)));

  push();
  scale(viewScale);
  translate(OFFSET + ART / 2, OFFSET + ART / 2);

  const palette = [];
  for (let i = 0; i < 100; i++) {
    palette.push(pickColor());
  }

  const layers = 80;
  const sides = 8;
  const outerRadius = 250;
  const innerRadius = 0;

  for (let layer = 0; layer < layers; layer++) {
    const outer = outerRadius - ((outerRadius - innerRadius) * layer) / layers;

    const inner =
      outerRadius - ((outerRadius - innerRadius) * (layer + 1)) / layers;

    const rotation = -PI / 8 + ((layer % 2) * PI) / 8;

    for (let side = 0; side < sides; side++) {
      const a1 = rotation + (TWO_PI * side) / sides;
      const a2 = rotation + (TWO_PI * (side + 1)) / sides;

      const p1 = {
        x: cos(a1) * outer,
        y: sin(a1) * outer,
      };

      const p2 = {
        x: cos(a2) * outer,
        y: sin(a2) * outer,
      };

      const p3 = {
        x: cos(a2) * inner,
        y: sin(a2) * inner,
      };

      const p4 = {
        x: cos(a1) * inner,
        y: sin(a1) * inner,
      };

      const colorIndex =
        (side * 3 + layer * 2 + floor(side / 2)) % palette.length;

      fill(palette[colorIndex]);

      beginShape();
      vertex(p1.x, p1.y);
      vertex(p2.x, p2.y);
      vertex(p3.x, p3.y);
      vertex(p4.x, p4.y);
      endShape(CLOSE);
    }
  }

  fill(palette[2]);
  beginShape();

  for (let i = 0; i < sides; i++) {
    const angle = -PI / 8 + (TWO_PI * i) / sides;
    vertex(cos(angle) * 5, sin(angle) * 5);
  }

  endShape(CLOSE);
  pop();
}

function windowResized() {
  computeScale();
  resizeCanvas(SIZE * viewScale, SIZE * viewScale);
  redraw();
}
