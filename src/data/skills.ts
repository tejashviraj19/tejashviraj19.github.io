export interface SkillGroup {
  id: string;
  title: string;
  blurb: string;
  items: { name: string; used: string; project?: string }[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: "hardware",
    title: "Electronics Hardware",
    blurb: "Designing circuits and getting them to work on a bench.",
    items: [
      { name: "Multi-sensor interface design", used: "Eight SPI front-ends plus pulse, UART and single-wire inputs", project: "radiant-cooling-controller-pcb" },
      { name: "Analogue signal conditioning", used: "ECG / EMG acquisition", project: "wearable-ecg-emg" },
      { name: "Hardware validation & component-level debugging", used: "Wearable ECG/EMG device", project: "wearable-ecg-emg" },
      { name: "Power circuits", used: "Adjustable boost converter; buck-converter supply on the STM32 module", project: "pcb-design-lab" },
      { name: "VLSI design fundamentals", used: "Coursework" },
    ],
  },
  {
    id: "pcb",
    title: "PCB Design",
    blurb: "From schematic capture and routing to DRC and Gerber files for a fabrication vendor.",
    items: [
      { name: "KiCad", used: "Seisou controller PCB, PCB Design Lab, ECG/EMG internship work", project: "radiant-cooling-controller-pcb" },
      { name: "Altium Designer", used: "Listed on résumé" },
      { name: "Schematic capture · footprint creation · placement · routing", used: "Every board in PCB Design Lab", project: "pcb-design-lab" },
      { name: "DRC & Gerber generation", used: "Seisou board; PCB Design Lab", project: "pcb-design-lab" },
      { name: "Multilayer design", used: "4-layer STM32 GPS/GSM module", project: "pcb-design-lab" },
      { name: "3D PCB visualisation", used: "All PCB Design Lab boards", project: "pcb-design-lab" },
    ],
  },
  {
    id: "embedded",
    title: "Embedded Systems",
    blurb: "Firmware and communication between boards, gateways and controllers.",
    items: [
      { name: "ESP32 firmware", used: "DHARA, Smart Bin, Seisou sensing unit", project: "dhara" },
      { name: "SPI · UART", used: "SPI bus to eight converters; ESP32 ⇄ Arduino Uno UART", project: "radiant-cooling-controller-pcb" },
      { name: "Modbus RTU (RS485) · Wi-Fi / TCP-IP", used: "ESP32 – Raspberry Pi – PLC architecture" },
      { name: "IoT platforms", used: "Ubidots (DHARA), Blynk IoT (Smart Bin)", project: "dhara" },
      { name: "Hardware–software integration", used: "Sensor acquisition to Raspberry Pi, dashboard and logging" },
    ],
  },
  {
    id: "mcu",
    title: "Microcontrollers & Boards",
    blurb: "Platforms I have designed around or programmed.",
    items: [
      { name: "ESP32", used: "Sensor interface PCB; DHARA; Smart Bin" },
      { name: "Arduino (Uno)", used: "DHARA", project: "dhara" },
      { name: "Raspberry Pi", used: "Gateway and ECG/EMG interfacing" },
      { name: "STM32F030", used: "GSM / GPS tracking module (hardware design)", project: "pcb-design-lab" },
      { name: "ATtiny85", used: "Smart Diya board", project: "pcb-design-lab" },
    ],
  },
  {
    id: "sensors",
    title: "Sensors & Instrumentation",
    blurb: "Choosing, wiring, calibrating and trusting measurements.",
    items: [
      { name: "Thermocouples (MAX31856) · RTDs (MAX31865)", used: "Six + two channels on the Seisou board", project: "radiant-cooling-controller-pcb" },
      { name: "Humidity · flow · CO₂ · energy-meter inputs", used: "Seisou board terminals", project: "radiant-cooling-controller-pcb" },
      { name: "pH · TDS · turbidity · temperature", used: "DHARA", project: "dhara" },
      { name: "Ultrasonic sensing", used: "Smart Bin", project: "smart-bin" },
      { name: "Sensor calibration · dew-point & MRT calculation", used: "Seisou internship" },
    ],
  },
  {
    id: "programming",
    title: "Programming",
    blurb: "Languages used on the hardware itself and around it.",
    items: [
      { name: "Embedded C", used: "Microcontroller firmware" },
      { name: "C++", used: "DHARA, Smart Bin firmware", project: "dhara" },
      { name: "Python", used: "Gateway, dashboard and data-logging work" },
    ],
  },
  {
    id: "tools",
    title: "Simulation & Design Tools",
    blurb: "Where circuits get proven before they are built.",
    items: [
      { name: "LTspice", used: "Circuit simulation" },
      { name: "Tinkercad", used: "Prototyping" },
      { name: "KiCad · Altium Designer", used: "Schematic and layout" },
      { name: "Blynk IoT · Ubidots", used: "Device dashboards", project: "smart-bin" },
    ],
  },
];
