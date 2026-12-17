const SIZE = 1000;
const ART = 500;
const OFFSET = 250;

const MIN_COLOR = 155;
const MAX_COLOR = 255;

let viewScale = 1;
let palette = [];

function computeScale() {
  viewScale = min(1, windowWidth / SIZE, windowHeight / SIZE);
}

function setup() {
  computeScale();
  createCanvas(SIZE * viewScale, SIZE * viewScale);
  pixelDensity(1);
  noLoop();
  stroke(0);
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

function squareVerts(r, rot) {
  const verts = [];
  for (let i = 0; i < 4; i++) {
    const a = rot + HALF_PI * i + QUARTER_PI;
    verts.push({ x: cos(a) * r, y: sin(a) * r });
  }
  return verts;
}

function generateArt() {
  background(0);
  randomSeed(floor(random(1000000)));

  palette = [];
  for (let i = 0; i < 28; i++) palette.push(pickColor());

  push();
  scale(viewScale);
  translate(OFFSET + ART / 2, OFFSET + ART / 2);

  const rings = 16;
  const maxR = ART / 1.7;
  const minR = 0;
  const twist = random(0.08, 0.22);

  for (let ring = 0; ring < rings; ring++) {
    const t0 = ring / rings;
    const t1 = (ring + 1) / rings;
    const rOuter = lerp(maxR, minR, t0);
    const rInner = lerp(maxR, minR, t1);
    const rotOuter = ring * twist;
    const rotInner = (ring + 1) * twist;

    const outer = squareVerts(rOuter, rotOuter);
    const inner = squareVerts(rInner, rotInner);

    for (let s = 0; s < 4; s++) {
      const next = (s + 1) % 4;
      fill(palette[(ring * 2 + s) % palette.length]);

      beginShape();
      vertex(outer[s].x, outer[s].y);
      vertex(outer[next].x, outer[next].y);
      vertex(inner[next].x, inner[next].y);
      vertex(inner[s].x, inner[s].y);
      endShape(CLOSE);
    }
  }

  fill(palette[1]);
  const core = squareVerts(minR * 0.7, rings * twist);
  beginShape();
  for (const v of core) vertex(v.x, v.y);
  endShape(CLOSE);

  pop();
}

function mousePressed() {
  if (mouseX >= 0 && mouseX < width && mouseY >= 0 && mouseY < height) {
    generateArt();
    redraw();
    return false;
  }
}
