let port;
let reader;
let buffer = "";

let amp = 0;
let smoothAmp = 0;
let t = 0;

function setup() {
  createCanvas(windowWidth, windowHeight);
  background(0);

  document.getElementById("connect").onclick = connectSerial;
}

async function connectSerial() {
  port = await navigator.serial.requestPort();
  await port.open({ baudRate: 115200 });

  const decoder = new TextDecoderStream();
  port.readable.pipeTo(decoder.writable);
  reader = decoder.readable.getReader();

  readSerial();
}

async function readSerial() {
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;

    buffer += value;
    let lines = buffer.split("\n");
    buffer = lines.pop();

    for (let line of lines) {
      let v = parseInt(line.trim());
      if (!isNaN(v)) amp = v;
    }
  }
}

function draw() {
  background(0, 20);
  translate(width / 2, height / 2);

  smoothAmp = lerp(smoothAmp, amp, 0.08);

  // stronger, nonlinear energy mapping
  let energy = map(smoothAmp, 0, 1500, 0, 1);
  energy = constrain(energy, 0, 1);
  energy = pow(energy, 0.5); // boost low signals

  t += 0.01 + energy * 0.05;

  drawRing(energy);
}

function drawRing(e) {
  noFill();
  strokeWeight(2);

  let baseR = min(width, height) * 0.3;
  let points = 320;

  beginShape();
  for (let i = 0; i < points; i++) {
    let a = map(i, 0, points, 0, TWO_PI);

    // MUCH stronger deformation
    let wave =
      sin(a * 4 + t * 3) * 60 * e +
      sin(a * 9 - t * 2) * 30 * e;

    let r = baseR + wave;

    let x = cos(a + t * 0.2) * r;
    let y = sin(a + t * 0.2) * r;

    stroke(
      100 + 155 * e,
      180,
      255,
      200
    );

    vertex(x, y);
  }
  endShape(CLOSE);
}
