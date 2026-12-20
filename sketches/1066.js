const SIZE = 1000;
const ART = 500;
const OFFSET = 250;

const MIN_COLOR = 155;
const MAX_COLOR = 255;

let palette = [];
let viewScale = 1;

function computeScale() {
  viewScale = min(1, windowWidth / SIZE, windowHeight / SIZE);
}

function setup() {
  computeScale();
  pixelDensity(1);
  createCanvas(SIZE * viewScale, SIZE * viewScale);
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
  for (let i = 0; i < 36; i++) palette.push(pickColor());

  const arms = floor(random(3, 6));
  const turns = random(3.2, 5.8);
  const maxR = ART / 2 - 6;
  const baseWidth = random(14, 28);
  const growth = random(0.018, 0.032);

  push();
  scale(viewScale);
  translate(OFFSET + ART / 2, OFFSET + ART / 2);

  for (let arm = 0; arm < arms; arm++) {
    const phase = (TWO_PI / arms) * arm + random(-0.15, 0.15);
    const steps = floor(random(180, 280));

    for (let i = 0; i < steps; i++) {
      const t = i / steps;
      const ang = phase + t * turns * TWO_PI;
      const r = 8 + t * maxR;

      const w = baseWidth * (0.6 + t * 1.4) * random(0.85, 1.15);
      const nextT = (i + 1) / steps;
      const nextAng = phase + nextT * turns * TWO_PI;
      const nextR = 8 + nextT * maxR;

      const colorIndex = (arm * 7 + floor(i * 0.35)) % palette.length;
      fill(palette[colorIndex]);

      const a1 = ang - (w / r) * 0.5;
      const a2 = ang + (w / r) * 0.5;
      const a3 = nextAng + (w / nextR) * 0.5;
      const a4 = nextAng - (w / nextR) * 0.5;

      beginShape();
      vertex(cos(a1) * r, sin(a1) * r);
      vertex(cos(a2) * r, sin(a2) * r);
      vertex(cos(a3) * nextR, sin(a3) * nextR);
      vertex(cos(a4) * nextR, sin(a4) * nextR);
      endShape(CLOSE);
    }
  }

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
