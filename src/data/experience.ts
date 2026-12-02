import { images } from "@/data/images";

export interface Role {
  title: string;
  org: string;
  place: string;
  period: string;
  status?: string;
  bullets: string[];
  link?: { label: string; href: string };
  tags: string[];
  image?: { src: string; alt: string; caption: string };
}

export const roles: Role[] = [
  {
    title: "Sensors and Controls Intern",
    org: "Seisou Labs Private Limited",
    place: "Bengaluru, Karnataka",
    period: "Jul 2026 – Sep 2026",
    bullets: [
      "Designed the main controller PCB of the Radiant Cooling System, a custom ESP32-based board in KiCad with multi-sensor interfaces for temperature, humidity, flow, CO₂ and energy monitoring; completed schematic, routing, DRC and Gerber generation, with an external vendor fabricating the board from my files.",
      "Validated the embedded sensing architecture through sensor calibration, dew-point and MRT calculations and 60+ hour reliability testing, with stable sensor acquisition and Raspberry Pi communication.",
      "Defined the ESP32 – Raspberry Pi – PLC control architecture, implementing Wi-Fi/TCP-IP and Modbus RTU (RS485) communication, while developing dashboard and data-logging features and a condensation-protection control strategy.",
    ],
    image: {
      src: "/images/seisou/controller-pcb-cover.webp",
      alt: "Concept visual of the Radiant Cooling controller PCB in an open enclosure with its sensor connections",
      caption: "Controller PCB · concept visual, not a photograph",
    },
    link: { label: "Read the controller PCB case study", href: "/experience/radiant-cooling-controller-pcb/" },
    tags: ["KiCad", "ESP32", "Raspberry Pi", "PLC", "Modbus RTU / RS485", "TCP/IP"],
  },
  {
    title: "Project Intern",
    org: "Shitashii Innovations Private Limited",
    place: "IIT Kanpur, Uttar Pradesh",
    period: "Nov 2025 – Dec 2025",
    bullets: [
      "Contributed to the development of a wearable ECG and EMG monitoring device using embedded hardware, analogue signal conditioning, ESP32 and Raspberry Pi.",
      "Assisted in embedded hardware integration, Raspberry Pi interfacing, biomedical signal acquisition and system debugging.",
      "Designed PCB schematics and layouts using KiCad while supporting hardware validation, component-level debugging and circuit optimisation.",
    ],
    link: { label: "Read the case study", href: "/experience/wearable-ecg-emg/" },
    tags: ["KiCad", "ESP32", "Raspberry Pi", "Analogue front-end"],
    image: {
      src: images.ecgEmg,
      alt: "Illustration of a wearable biomedical monitoring device",
      caption: "Project visual · illustration, not a photograph",
    },
  },
];

export const coCurricular = {
  title: "Co-Head, Electronics Team",
  org: "VITroniX Club",
  period: "Jul 2024 – Feb 2025",
};
