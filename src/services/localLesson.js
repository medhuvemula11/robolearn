import { componentConcepts } from "../data/componentConcepts.js";

const lineExplanations = {
  "const int ledPin = 9;": "Stores the Arduino pin connected to the LED.",
  "const int buttonPin = 2;": "Stores the Arduino pin connected to the push button.",
  "void setup() {": "Runs once when the board starts.",
  "pinMode(ledPin, OUTPUT);": "Configures the LED pin so Arduino can send power to it.",
  "pinMode(buttonPin, INPUT_PULLUP);": "Configures the button pin as an input with a built-in stabilizing resistor.",
  "}": "Closes the current code block.",
  "void loop() {": "Runs repeatedly after setup finishes.",
  "if (digitalRead(buttonPin) == LOW) {": "Checks whether the button is pressed.",
  "digitalWrite(ledPin, HIGH);": "Turns the LED on.",
  "delay(2000);": "Waits for 2 seconds.",
  "digitalWrite(ledPin, LOW);": "Turns the LED off.",
  "delay(2000);": "Waits another 2 seconds before repeating.",
  "} else {": "Runs this path when the button is not pressed.",
  "digitalWrite(ledPin, LOW);": "Keeps the LED off.",
  "#include <Servo.h>": "Loads Arduino's Servo library.",
  "Servo gateServo;": "Creates a servo object named gateServo.",
  "const int trigPin = 7;": "Stores the ultrasonic trigger pin.",
  "const int echoPin = 8;": "Stores the ultrasonic echo pin."
};

export function buildLocalLesson(prompt) {
  const normalized = prompt.toLowerCase();

  if (normalized.includes("ultrasonic") || normalized.includes("distance")) {
    return buildDistanceLesson(prompt);
  }

  if (normalized.includes("servo") || normalized.includes("gate")) {
    return buildServoLesson(prompt);
  }

  return buildBlinkLesson(prompt);
}

function buildBlinkLesson(prompt) {
  const code = [
    "const int ledPin = 9;",
    "const int buttonPin = 2;",
    "",
    "void setup() {",
    "  pinMode(ledPin, OUTPUT);",
    "  pinMode(buttonPin, INPUT_PULLUP);",
    "}",
    "",
    "void loop() {",
    "  if (digitalRead(buttonPin) == LOW) {",
    "    digitalWrite(ledPin, HIGH);",
    "    delay(2000);",
    "    digitalWrite(ledPin, LOW);",
    "    delay(2000);",
    "  } else {",
    "    digitalWrite(ledPin, LOW);",
    "  }",
    "}"
  ];

  return makeLesson({
    prompt,
    title: "Button-Controlled LED Blink",
    behavior: "When the button is held down, the LED pulses on and off every 2 seconds.",
    code,
    componentKeys: ["led", "button", "resistor"],
    simulation: {
      type: "blink",
      ledPin: 9,
      buttonPin: 2,
      intervalMs: 2000
    }
  });
}

function buildDistanceLesson(prompt) {
  const code = [
    "const int trigPin = 7;",
    "const int echoPin = 8;",
    "const int ledPin = 9;",
    "",
    "void setup() {",
    "  pinMode(trigPin, OUTPUT);",
    "  pinMode(echoPin, INPUT);",
    "  pinMode(ledPin, OUTPUT);",
    "}",
    "",
    "void loop() {",
    "  digitalWrite(trigPin, LOW);",
    "  delayMicroseconds(2);",
    "  digitalWrite(trigPin, HIGH);",
    "  delayMicroseconds(10);",
    "  digitalWrite(trigPin, LOW);",
    "",
    "  long duration = pulseIn(echoPin, HIGH);",
    "  int distanceCm = duration * 0.034 / 2;",
    "",
    "  if (distanceCm < 15) {",
    "    digitalWrite(ledPin, HIGH);",
    "  } else {",
    "    digitalWrite(ledPin, LOW);",
    "  }",
    "}"
  ];

  return makeLesson({
    prompt,
    title: "Ultrasonic Distance Alert",
    behavior: "The sensor estimates distance and lights the LED when an object gets closer than 15 cm.",
    code,
    componentKeys: ["ultrasonic", "led", "resistor"],
    simulation: {
      type: "distance",
      ledPin: 9,
      triggerCm: 15,
      intervalMs: 1200
    }
  });
}

function buildServoLesson(prompt) {
  const code = [
    "#include <Servo.h>",
    "",
    "Servo gateServo;",
    "const int buttonPin = 2;",
    "",
    "void setup() {",
    "  gateServo.attach(9);",
    "  pinMode(buttonPin, INPUT_PULLUP);",
    "  gateServo.write(0);",
    "}",
    "",
    "void loop() {",
    "  if (digitalRead(buttonPin) == LOW) {",
    "    gateServo.write(90);",
    "    delay(3000);",
    "    gateServo.write(0);",
    "  }",
    "}"
  ];

  return makeLesson({
    prompt,
    title: "Button Servo Gate",
    behavior: "Pressing the button rotates the servo gate open, waits 3 seconds, then closes it.",
    code,
    componentKeys: ["servo", "button"],
    simulation: {
      type: "servo",
      ledPin: 9,
      intervalMs: 3000
    }
  });
}

function makeLesson({ prompt, title, behavior, code, componentKeys, simulation }) {
  return {
    prompt,
    title,
    behavior,
    code: code.join("\n"),
    lines: code.map((text, index) => ({
      number: index + 1,
      text,
      explanation: explainLine(text)
    })),
    components: componentKeys.map((key) => componentConcepts[key]),
    simulation
  };
}

function explainLine(text) {
  const trimmed = text.trim();
  if (!trimmed) return "Adds breathing room so the sketch is easier to read.";
  if (lineExplanations[trimmed]) return lineExplanations[trimmed];
  if (trimmed.startsWith("pinMode(")) return "Sets a pin's role as input or output.";
  if (trimmed.startsWith("digitalWrite(")) return "Sends HIGH or LOW voltage to a digital pin.";
  if (trimmed.startsWith("delayMicroseconds(")) return "Waits for a tiny measured amount of time.";
  if (trimmed.startsWith("long duration")) return "Stores how long the echo signal stayed high.";
  if (trimmed.startsWith("int distanceCm")) return "Converts the echo timing into centimeters.";
  if (trimmed.startsWith("gateServo.attach")) return "Connects the servo object to a real Arduino pin.";
  if (trimmed.startsWith("gateServo.write")) return "Moves the servo to a specific angle.";
  return "Part of the control logic that makes the requested behavior happen.";
}
