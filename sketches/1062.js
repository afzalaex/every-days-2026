const SIZE = 1000;
const ART = 500;
const OFFSET = 250;

const RINGS = 18;
const SEGMENTS = 48;

const MIN_COLOR = 155;
const MAX_COLOR = 255;

let palette = [];

function setup() {
  createCanvas(SIZE, SIZE);
  pixelDensity(1);
  generatePalette();
  noLoop();
}

function generatePalette() {
  palette = [];

  for (let i = 0; i < 36; i++) {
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

  push();
  noStroke();
  translate(OFFSET + ART / 2, OFFSET + ART / 2);

  const outerRadius = ART / 2;
  const innerRadius = 10;
  const ringWidth = (outerRadius - innerRadius) / RINGS;
  const segmentAngle = TWO_PI / SEGMENTS;

  const radialOverlap = 0.8;
  const angularOverlap = 0.006;

  for (let ring = 0; ring < RINGS; ring++) {
    const r1 = innerRadius + ring * ringWidth - radialOverlap;
    const r2 = innerRadius + (ring + 1) * ringWidth + radialOverlap;

    const rotation = ((ring % 2) * segmentAngle) / 2;

    for (let seg = 0; seg < SEGMENTS; seg++) {
      const a1 = seg * segmentAngle + rotation - angularOverlap;
      const a2 = (seg + 1) * segmentAngle + rotation + angularOverlap;

      const colorIndex = (floor(seg / 3) + ring * 2) % palette.length;

      fill(palette[colorIndex]);

      beginShape();

      const outerSteps = 8;

      for (let j = 0; j <= outerSteps; j++) {
        const angle = lerp(a1, a2, j / outerSteps);
        vertex(r2 * cos(angle), r2 * sin(angle));
      }

      for (let j = outerSteps; j >= 0; j--) {
        const angle = lerp(a1, a2, j / outerSteps);
        vertex(r1 * cos(angle), r1 * sin(angle));
      }

      endShape(CLOSE);
    }
  }

  fill(palette[0]);
  circle(0, 0, innerRadius * 2 + 2);

  pop();
}

function mousePressed() {
  generatePalette();
  redraw();
}
