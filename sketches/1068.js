const SIZE = 1000;
const ART = 500;
const OFFSET = 250;

const MIN_COLOR = 155;
const MAX_COLOR = 255;

const MIN_DEPTH = 4;
const MAX_DEPTH = 8;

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

  for (let i = 0; i < 60; i++) {
    palette.push([
      random(MIN_COLOR, MAX_COLOR),
      random(MIN_COLOR, MAX_COLOR),
      random(MIN_COLOR, MAX_COLOR),
    ]);
  }

  const regions = [];

  subdivide(
    [
      { x: 0, y: 0 },
      { x: ART, y: 0 },
      { x: ART, y: ART },
      { x: 0, y: ART },
    ],
    0,
    regions
  );

  artGraphics = createGraphics(SIZE, SIZE);
  artGraphics.pixelDensity(1);
  artGraphics.background(0);
  artGraphics.noStroke();

  for (const region of regions) {
    artGraphics.fill(region.color[0], region.color[1], region.color[2]);

    artGraphics.beginShape();

    for (const p of region.points) {
      artGraphics.vertex(p.x + OFFSET, p.y + OFFSET);
    }

    artGraphics.endShape(CLOSE);
  }

  background(0);
  image(artGraphics, 0, 0, width, height);
}

function subdivide(points, depth, regions) {
  const area = polygonArea(points);

  if (
    depth >= MAX_DEPTH ||
    area < 130 ||
    (depth >= MIN_DEPTH && random() < 0.19)
  ) {
    regions.push({
      points: points,
      color: palette[floor(random(palette.length))],
    });

    return;
  }

  const center = polygonCentroid(points);
  const angle = chooseSplitAngle(center);

  const direction = {
    x: cos(angle),
    y: sin(angle),
  };

  const splitNormal = {
    x: -direction.y,
    y: direction.x,
  };

  const offsetAmount = random(-0.22, 0.22) * ART;

  const linePoint = {
    x: center.x + splitNormal.x * offsetAmount,
    y: center.y + splitNormal.y * offsetAmount,
  };

  const firstHalf = clipPolygon(points, linePoint, direction, 1);
  const secondHalf = clipPolygon(points, linePoint, direction, -1);

  if (
    firstHalf.length < 3 ||
    secondHalf.length < 3 ||
    polygonArea(firstHalf) < 30 ||
    polygonArea(secondHalf) < 30
  ) {
    regions.push({
      points: points,
      color: palette[floor(random(palette.length))],
    });

    return;
  }

  subdivide(firstHalf, depth + 1, regions);
  subdivide(secondHalf, depth + 1, regions);
}

function chooseSplitAngle(center) {
  const directions = [0, HALF_PI, QUARTER_PI, -QUARTER_PI];
  const baseAngle = random(directions);

  const spatialFlow = sin(center.x * 0.012) * 0.3 + cos(center.y * 0.009) * 0.3;

  return baseAngle + spatialFlow + random(-1.05, 1.05);
}

function clipPolygon(points, linePoint, direction, side) {
  const output = [];

  for (let i = 0; i < points.length; i++) {
    const current = points[i];
    const next = points[(i + 1) % points.length];

    const currentDistance =
      signedDistance(current, linePoint, direction) * side;

    const nextDistance = signedDistance(next, linePoint, direction) * side;

    const currentInside = currentDistance >= -0.0001;
    const nextInside = nextDistance >= -0.0001;

    if (currentInside && nextInside) {
      output.push(next);
    } else if (currentInside && !nextInside) {
      output.push(intersection(current, next, currentDistance, nextDistance));
    } else if (!currentInside && nextInside) {
      output.push(intersection(current, next, currentDistance, nextDistance));
      output.push(next);
    }
  }

  return cleanPolygon(output);
}

function signedDistance(point, linePoint, direction) {
  return (
    (point.x - linePoint.x) * -direction.y +
    (point.y - linePoint.y) * direction.x
  );
}

function intersection(a, b, distanceA, distanceB) {
  const denominator = distanceA - distanceB;

  const t =
    abs(denominator) < 0.000001
      ? 0.5
      : constrain(distanceA / denominator, 0, 1);

  return {
    x: a.x + (b.x - a.x) * t,
    y: a.y + (b.y - a.y) * t,
  };
}

function cleanPolygon(points) {
  const result = [];

  for (const p of points) {
    if (
      result.length === 0 ||
      dist(p.x, p.y, result[result.length - 1].x, result[result.length - 1].y) >
        0.01
    ) {
      result.push(p);
    }
  }

  if (
    result.length > 2 &&
    dist(
      result[0].x,
      result[0].y,
      result[result.length - 1].x,
      result[result.length - 1].y
    ) < 0.01
  ) {
    result.pop();
  }

  return result;
}

function polygonArea(points) {
  let area = 0;

  for (let i = 0; i < points.length; i++) {
    const a = points[i];
    const b = points[(i + 1) % points.length];

    area += a.x * b.y - b.x * a.y;
  }

  return abs(area) * 0.5;
}

function polygonCentroid(points) {
  let x = 0;
  let y = 0;

  for (const p of points) {
    x += p.x;
    y += p.y;
  }

  return {
    x: x / points.length,
    y: y / points.length,
  };
}

function draw() {
  background(0);

  if (artGraphics) {
    image(artGraphics, 0, 0, width, height);
  }
}

function windowResized() {
  computeScale();
  resizeCanvas(SIZE * viewScale, SIZE * viewScale);
  redraw();
}

function mousePressed() {
  if (mouseX >= 0 && mouseX <= width && mouseY >= 0 && mouseY <= height) {
    generateArt();
  }
}
