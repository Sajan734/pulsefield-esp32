#define MIC_PIN 34   // AO from KY-037
#define BAUD 115200

int baseline = 0;

void setup() {
  Serial.begin(BAUD);
  delay(2000);

  // Auto-calibrate baseline
  long sum = 0;
  for (int i = 0; i < 200; i++) {
    sum += analogRead(MIC_PIN);
    delay(5);
  }
  baseline = sum / 200;

  Serial.println("READY");
}

void loop() {
  int raw = analogRead(MIC_PIN);
  int envelope = abs(raw - baseline);

  Serial.println(envelope);
  delay(10);  // ~100 Hz
}
