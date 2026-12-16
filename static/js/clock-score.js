// Automatic scoring for the clock drawing.
//
// The clock gets 1 point each for:
//   1. the circle   - one big, round, closed stroke
//   2. the numbers  - about 12 marks, spread evenly around the inside of the circle
//   3. the hands    - two lines from the middle, pointing to 11 and to 2
//
// IMPORTANT: this does not read the numbers. It only checks that there are about
// twelve marks in sensible places. It is a first guess, not a doctor's score.
// A good research step is to compare these scores with scores given by a person.
//
// All points are from 0 to 1 (see clock-test.js), so the canvas is a 1 x 1 square.
// Angles are measured like a clock: 0 degrees at 12, 90 at 3, 180 at 6, 270 at 9.

const CLOCK_RULES = {
  circleMinSize: 0.35,    // the circle must be at least this wide (of the canvas)
  circleMaxGap: 0.2,      // start and end must be this close (as a share of the width)
  circleMaxWobble: 0.15,  // how far from perfectly round it may be
  numbersMin: 10,         // how many number marks count as "all twelve"
  numbersMax: 14,
  numbersMaxGap: 75,      // the biggest empty gap around the clock, in degrees
  handTolerance: 25       // how far off 11 or 2 a hand may point, in degrees
};

function scoreClock(strokes) {
  const face = strokes.filter(function (s) { return s.phase === "face"; });
  const hands = strokes.filter(function (s) { return s.phase === "hands"; });

  const circle = findCircle(face);
  const numberMarks = findNumberMarks(face, circle);
  const handAngles = findHands(hands, circle);

  const circleOk = circle.ok;
  const numbersOk = checkNumbers(numberMarks);
  const handsOk = checkHands(handAngles);

  return {
    score: (circleOk ? 1 : 0) + (numbersOk ? 1 : 0) + (handsOk ? 1 : 0),
    circleOk: circleOk,
    numbersOk: numbersOk,
    handsOk: handsOk,
    numberMarks: numberMarks.length,
    handAngles: handAngles.map(function (a) { return Math.round(a); })
  };
}

// ---------- Helpers ----------

function boundingBox(points) {
  const xs = points.map(function (p) { return p[0]; });
  const ys = points.map(function (p) { return p[1]; });
  return {
    left: Math.min.apply(null, xs), right: Math.max.apply(null, xs),
    top: Math.min.apply(null, ys), bottom: Math.max.apply(null, ys)
  };
}

function distance(a, b) {
  return Math.hypot(a[0] - b[0], a[1] - b[1]);
}

// The clock angle of point p, seen from the centre.
function clockAngle(centre, p) {
  const degrees = Math.atan2(p[0] - centre[0], centre[1] - p[1]) * 180 / Math.PI;
  return (degrees + 360) % 360;
}

// The smallest difference between two angles (so 350 and 10 are 20 apart).
function angleDifference(a, b) {
  const d = Math.abs(a - b) % 360;
  return d > 180 ? 360 - d : d;
}

// ---------- 1. The circle ----------

function findCircle(face) {
  // The circle is the widest stroke drawn.
  let best = null;
  let bestSize = 0;
  face.forEach(function (s) {
    const box = boundingBox(s.points);
    const size = Math.max(box.right - box.left, box.bottom - box.top);
    if (size > bestSize) { best = s; bestSize = size; }
  });

  // If there is no clear circle, guess the middle of the canvas so the
  // numbers and hands can still be checked.
  if (!best || bestSize < CLOCK_RULES.circleMinSize) {
    return { ok: false, stroke: null, centre: [0.5, 0.5], radius: 0.4 };
  }

  const pts = best.points;
  const centre = [
    pts.reduce(function (sum, p) { return sum + p[0]; }, 0) / pts.length,
    pts.reduce(function (sum, p) { return sum + p[1]; }, 0) / pts.length
  ];
  const radii = pts.map(function (p) { return distance(p, centre); });
  const radius = radii.reduce(function (a, b) { return a + b; }, 0) / radii.length;

  // How much the distance from the centre changes around the stroke.
  const spread = Math.sqrt(radii.reduce(function (sum, r) {
    return sum + (r - radius) * (r - radius);
  }, 0) / radii.length);

  const closed = distance(pts[0], pts[pts.length - 1]) < CLOCK_RULES.circleMaxGap * bestSize;
  const round = spread / radius < CLOCK_RULES.circleMaxWobble;

  return { ok: closed && round, stroke: best, centre: centre, radius: radius };
}

// ---------- 2. The numbers ----------

// Every stroke except the circle is part of a number. Strokes that are close
// together (like the "1" and "2" of "12") are joined into one mark.
function findNumberMarks(face, circle) {
  const joinDistance = circle.radius * 0.18;
  const marks = []; // each mark is the centre point of a group of strokes

  face.forEach(function (s) {
    if (s === circle.stroke) return;
    const box = boundingBox(s.points);
    const middle = [(box.left + box.right) / 2, (box.top + box.bottom) / 2];

    // Ignore marks outside the circle.
    if (distance(middle, circle.centre) > circle.radius * 1.1) return;

    const near = marks.find(function (m) { return distance(m.middle, middle) < joinDistance; });
    if (near) {
      near.middle = [(near.middle[0] + middle[0]) / 2, (near.middle[1] + middle[1]) / 2];
    } else {
      marks.push({ middle: middle });
    }
  });

  return marks.map(function (m) { return clockAngle(circle.centre, m.middle); });
}

function checkNumbers(angles) {
  if (angles.length < CLOCK_RULES.numbersMin || angles.length > CLOCK_RULES.numbersMax) return false;

  // Sort the angles and find the biggest empty gap between neighbours.
  const sorted = angles.slice().sort(function (a, b) { return a - b; });
  let biggestGap = 360 - sorted[sorted.length - 1] + sorted[0];
  for (let i = 1; i < sorted.length; i++) {
    biggestGap = Math.max(biggestGap, sorted[i] - sorted[i - 1]);
  }
  return biggestGap <= CLOCK_RULES.numbersMaxGap;
}

// ---------- 3. The hands ----------

// For each hand stroke, the end furthest from the centre is where it points.
function findHands(hands, circle) {
  return hands.map(function (s) {
    const first = s.points[0];
    const last = s.points[s.points.length - 1];
    const tip = distance(first, circle.centre) > distance(last, circle.centre) ? first : last;
    return clockAngle(circle.centre, tip);
  });
}

function checkHands(angles) {
  // Ten past eleven: the hour hand is just past 11 (about 335 degrees)
  // and the minute hand points at 2 (60 degrees).
  const toEleven = angles.some(function (a) { return angleDifference(a, 335) <= CLOCK_RULES.handTolerance; });
  const toTwo = angles.some(function (a) { return angleDifference(a, 60) <= CLOCK_RULES.handTolerance; });
  return toEleven && toTwo;
}
