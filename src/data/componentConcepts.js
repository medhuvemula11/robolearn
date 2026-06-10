export const componentConcepts = {
  led: {
    name: "LED",
    concept: "An LED is a one-way light source. Arduino controls it by sending voltage through a digital output pin.",
    beginnerTip: "Always use a resistor with a real LED so the current does not become too high.",
    accent: "#35f2c6"
  },
  button: {
    name: "Push Button",
    concept: "A button is a digital input. It lets the circuit report whether a physical press is happening.",
    beginnerTip: "INPUT_PULLUP keeps the pin stable, so pressed usually reads LOW and released reads HIGH.",
    accent: "#7aa7ff"
  },
  resistor: {
    name: "Resistor",
    concept: "A resistor limits current. It protects sensitive parts such as LEDs and input pins.",
    beginnerTip: "220 ohm or 330 ohm resistors are common starter values for LEDs.",
    accent: "#ffd166"
  },
  ultrasonic: {
    name: "Ultrasonic Sensor",
    concept: "An ultrasonic sensor estimates distance by timing how long a sound pulse takes to return.",
    beginnerTip: "The trigger pin sends the pulse. The echo pin listens for the return.",
    accent: "#ff7ad9"
  },
  servo: {
    name: "Servo Motor",
    concept: "A servo rotates to a requested angle, which is useful for gates, arms, and small steering systems.",
    beginnerTip: "Use the Servo library so you can write angles instead of raw timing pulses.",
    accent: "#a8ff60"
  }
};
