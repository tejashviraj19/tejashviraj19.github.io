export interface LabBoard {
  id: string;
  name: string;
  tagline: string;
  description: string;
  parts: string[];
  features: string[];
  views: { key: string; label: string; src: string }[];
  github: string;
  layers?: string;
}

const base = "/images/pcb-lab";
const gh = "https://github.com/tejashviraj19/PCB-Design-Lab/tree/main/";

const views = (id: string, extra: boolean[] = []) => [
  { key: "3d", label: "3D render", src: `${base}/${id}/3d.webp` },
  ...(extra[0] ? [{ key: "3d-back", label: "3D · back", src: `${base}/${id}/3d-back.webp` }] : []),
  { key: "layout", label: "PCB layout", src: `${base}/${id}/layout.webp` },
  { key: "schematic", label: "Schematic", src: `${base}/${id}/schematic.webp` },
  { key: "gerber", label: "Gerber preview", src: `${base}/${id}/gerber.webp` },
];

export const labBoards: LabBoard[] = [
  {
    id: "stm32-gps-tracker",
    name: "STM32 GPS Tracking Module",
    tagline: "4-layer GSM + GPS tracker",
    description:
      "A compact 4-layer module built around an STM32F030C8T6, with a SIM800 GSM module, GPS interface, a TPS5430 buck converter for power and an SWD programming header.",
    parts: ["STM32F030C8T6", "SIM800 GSM module", "TPS5430 buck converter", "SIM card holder", "Crystal", "U.FL antenna connectors", "User + reset buttons", "SWD header"],
    features: ["4-layer PCB", "Switching buck supply", "GSM & GPS connectivity", "SWD programming"],
    views: views("stm32-gps-tracker", [true]),
    github: gh + "STM32%20GPS%20Tracking%20Module",
    layers: "4-layer",
  },
  {
    id: "cp2102-usb-uart",
    name: "CP2102 USB-UART Debug Adapter",
    tagline: "USB-C to serial, with ESD protection",
    description:
      "A compact USB Type-C to UART bridge for programming and debugging embedded boards, with TX/RX activity LEDs and ESD protection on the USB data lines.",
    parts: ["CP2102 bridge IC", "USB Type-C receptacle", "TX/RX LEDs", "ESD protection diodes", "5-pin UART header", "Decoupling capacitors", "USB configuration resistors"],
    features: ["USB-C interface", "TX/RX activity LEDs", "ESD protection", "5-pin UART output"],
    views: views("cp2102-usb-uart"),
    github: gh + "CP2102%20USB-UART%20Debug%20Adapter",
  },
  {
    id: "boost-converter",
    name: "Portable Boost Converter Module",
    tagline: "Adjustable step-up power module",
    description:
      "A compact DC-DC boost converter with an adjustable output set through a feedback network, finished with screw terminals for easy hook-up in portable projects.",
    parts: ["DC-DC boost converter IC", "Inductor", "Schottky diode", "Input & output capacitors", "Feedback network", "Screw terminals"],
    features: ["Adjustable output voltage", "Efficient voltage step-up", "Screw-terminal connectivity"],
    views: views("boost-converter"),
    github: gh + "Portable%20Boost%20Converter%20Module",
  },
  {
    id: "attiny85-smart-diya",
    name: "ATtiny85 Smart Diya",
    tagline: "Sound- and light-reactive circular PCB",
    description:
      "A circular, coin-cell-powered board where an ATtiny85 reads an LDR and a condenser microphone to drive an LED — laid out on a circular outline for demonstrations and PCB design practice.",
    parts: ["ATtiny85", "LDR light sensor", "Condenser microphone", "5 mm LED", "Coin-cell holder", "SPDT switch", "Resistors"],
    features: ["Circular board outline", "Light + sound detection", "Battery powered"],
    views: views("attiny85-smart-diya"),
    github: gh + "ATtiny85-Smart-Diya",
  },
];
