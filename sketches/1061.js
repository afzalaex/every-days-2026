const SIZE = 1000;
const ART = 500;
const OFFSET = 250;

const RINGS = 50;
const SEGMENTS = 100;

const MIN_COLOR = 155;
const MAX_COLOR = 255;

let viewScale = 1;

function computeScale() {
  viewScale = min(windowWidth, windowHeight, SIZE) / SIZE;
}

function setup() {
  computeScale();
  createCanvas(SIZE * viewScale, SIZE * viewScale);
  pixelDensity(1);
  noLoop();
  noStroke();
  generateArt();
}

function draw() {}

function randomColor() {
  return color(
    random(MIN_COLOR, MAX_COLOR),
    random(MIN_COLOR, MAX_COLOR),
    random(MIN_COLOR, MAX_COLOR)
  );
}

function generateArt() {
  randomSeed(floor(random(1000000)));
  noiseSeed(floor(random(1000000)));

  background(0);

  const palette = [];

  for (let i = 0; i < 25; i++) {
    palette.push(randomColor());
  }

  const phase = random(TWO_PI);
  const rotation = random(-0.3, 0.3);
  const lobes = random([3, 4, 5, 6]);
  const deformation = random(0.08, 0.14);
  const drift = random(0.3, 0.8);

  const maxRadius = ART * 0.9;

  push();
  scale(viewScale);
  translate(OFFSET, OFFSET);

  drawingContext.save();
  drawingContext.beginPath();
  drawingContext.rect(0, 0, ART, ART);
  drawingContext.clip();

  translate(ART / 2, ART / 2);

  const contours = [];

  for (let ring = 0; ring <= RINGS; ring++) {
    const radius = map(ring, 0, RINGS, 0, maxRadius);
    const contour = [];

    for (let i = 0; i < SEGMENTS; i++) {
      const angle = (TWO_PI * i) / SEGMENTS + rotation;

      const harmonic =
        0.65 * cos(lobes * angle + phase) +
        0.35 * cos((lobes + 1) * angle - phase * 0.7);

      const radialNoise = noise(
        2 + cos(angle) * drift + phase,
        2 + sin(angle) * drift,
        ring * 0.025
      );

      const modulation =
        1 + deformation * harmonic + deformation * 0.35 * (radialNoise - 0.5);

      const r = radius * modulation;

      contour.push({
        x: cos(angle) * r,
        y: sin(angle) * r,
        angle: angle,
        harmonic: harmonic,
        noiseValue: radialNoise,
      });
    }

    contours.push(contour);
  }

  const colorPhase = random(TWO_PI);
  const colorFrequency = random([2, 3, 4, 5]);

  for (let ring = 0; ring < RINGS; ring++) {
    const inner = contours[ring];
    const outer = contours[ring + 1];

    for (let i = 0; i < SEGMENTS; i++) {
      const next = (i + 1) % SEGMENTS;

      const a = inner[i];
      const b = inner[next];
      const c = outer[next];
      const d = outer[i];

      const angle = (a.angle + b.angle) / 2;

      const direction =
        0.5 + 0.5 * cos(colorFrequency * angle + colorPhase + ring * 0.035);

      const radialBand =
        0.5 + 0.5 * sin(ring * 0.19 - colorPhase + a.harmonic * 1.2);

      const value = direction * 0.58 + radialBand * 0.27 + a.noiseValue * 0.15;

      const colorIndex = constrain(
        floor(value * palette.length),
        0,
        palette.length - 1
      );

      fill(palette[colorIndex]);

      beginShape();
      vertex(a.x, a.y);
      vertex(b.x, b.y);
      vertex(c.x, c.y);
      vertex(d.x, d.y);
      endShape(CLOSE);
    }
  }

  drawingContext.restore();
  pop();
}

function mousePressed() {
  if (mouseX >= 0 && mouseX <= width && mouseY >= 0 && mouseY <= height) {
    generateArt();
  }
}

function windowResized() {
  computeScale();
  resizeCanvas(SIZE * viewScale, SIZE * viewScale);
  generateArt();
}
