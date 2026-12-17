const SIZE = 1000;
const ART = 500;
const OFFSET = 250;

const RINGS = 50;
const SEGMENTS = 100;

const MIN_COLOR = 155;
const MAX_COLOR = 255;

let palette = [];
let viewScale = 1;

function computeScale() {
  viewScale = min(1, windowWidth / SIZE, windowHeight / SIZE);
}

function setup() {
  computeScale();
  createCanvas(SIZE * viewScale, SIZE * viewScale);
  pixelDensity(1);
  noLoop();
  noStroke();
  generateArt();
}

function windowResized() {
  computeScale();
  resizeCanvas(SIZE * viewScale, SIZE * viewScale);
  generateArt();
}

function pickColor() {
  return color(
    random(MIN_COLOR, MAX_COLOR),
    random(MIN_COLOR, MAX_COLOR),
    random(MIN_COLOR, MAX_COLOR)
  );
}

function generateArt() {
  background(0);
  randomSeed(floor(random(1000000)));

  palette = [];
  for (let i = 0; i < 32; i++) {
    palette.push(pickColor());
  }

  const twist = random(0.08, 0.22);
  const baseRotation = random(TWO_PI);
  const radialJitter = random(0.015, 0.04);

  push();
  scale(viewScale);
  translate(OFFSET + ART / 2, OFFSET + ART / 2);

  const maxRadius = ART / 2 - 8;
  const minRadius = 12;

  for (let ring = 0; ring < RINGS; ring++) {
    const t = ring / (RINGS - 1);
    const rOuter = lerp(minRadius, maxRadius, t);
    const rInner = rOuter - ((maxRadius - minRadius) / RINGS) * 1.15;

    const rotation = baseRotation + ring * twist;
    const segmentAngle = TWO_PI / SEGMENTS;

    for (let seg = 0; seg < SEGMENTS; seg++) {
      const a1 = rotation + seg * segmentAngle;
      const a2 =
        a1 + segmentAngle * (0.92 + random(-radialJitter, radialJitter));

      const colorIndex = (seg + ring * 3 + floor(ring / 4)) % palette.length;
      fill(palette[colorIndex]);

      beginShape();
      vertex(cos(a1) * rOuter, sin(a1) * rOuter);
      vertex(cos(a2) * rOuter, sin(a2) * rOuter);
      vertex(cos(a2) * rInner, sin(a2) * rInner);
      vertex(cos(a1) * rInner, sin(a1) * rInner);
      endShape(CLOSE);
    }
  }

  fill(palette[0]);
  circle(0, 0, minRadius * 1.6);

  pop();
}

function mousePressed() {
  if (mouseX >= 0 && mouseX <= width && mouseY >= 0 && mouseY <= height) {
    generateArt();
  }
}

function keyPressed() {
  if (key === " ") generateArt();
}
