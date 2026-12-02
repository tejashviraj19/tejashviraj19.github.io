import type { Project } from "@/lib/types";
import { images } from "@/data/images";

const IMG = "/images/seisou";

/** Work done during internships — shown under Experience, not counted as standalone projects. */
export const internshipWork: Project[] = [
  {
    slug: "radiant-cooling-controller-pcb",
    title: "Radiant Cooling System — Main Controller PCB",
    short: "Radiant Cooling controller PCB",
    kicker: "Seisou Labs · Sensors & Controls Internship · 2026",
    category: "Hardware",
    period: "Jul – Sep 2026",
    role: "PCB designer · Sensors & Controls Intern",
    interactive: "seisou",
    summary:
      "The main controller PCB of Seisou Labs' Radiant Cooling System, developed during my internship: a two-layer KiCad board that gives an ESP32 eight dedicated digital front-ends for thermocouples and RTDs, plus terminals for humidity, flow, CO₂ and energy-meter inputs — designed by me from schematic to fabrication files, then manufactured by an external PCB vendor.",
    evidence: "Seisou Labs internship · PCB designed by me · vendor-manufactured",
    overview: [
      "This is the main controller PCB of the Radiant Cooling System at Seisou Labs, and it was my major hardware deliverable as Sensors and Controls Intern. I designed the board end to end and on my own: schematic capture, component placement, routing, design-rule checks (DRC) and fabrication-file generation. No one else worked on the board design with me. I sent the files to an external PCB fabrication vendor, who manufactured and delivered the board.",
      "It is the first PCB I took through to fabrication-ready files, and it forms the sensing layer of the ESP32-based multi-sensor interface and control unit. The board carries a socketed ESP32 DevKit V1 and breaks every field signal out to screw terminals, so sensors can be wired in without soldering.",
    ],
    problem:
      "The Radiant Cooling System's multi-sensor monitoring and control unit needs thermocouple, RTD, humidity, flow, CO₂ and energy-meter inputs on one compact board that an ESP32 can read reliably.",
    approach: [
      {
        title: "Digital front-ends, one per channel",
        body: "Each thermocouple input has its own MAX31856 (U3–U8) and each RTD input its own MAX31865 (U9–U10). These converters handle the analogue measurement and hand the ESP32 digital results over SPI.",
      },
      {
        title: "One SPI bus, eight chip-selects",
        body: "SCK, MOSI and MISO are shared by all eight converters. Each device has its own chip-select net — TC1_CS to TC6_CS and RTD1_CS, RTD2_CS — so the controller addresses one channel at a time.",
      },
      {
        title: "Pulse, serial and single-wire inputs",
        body: "Flow and energy-meter inputs arrive as pulse signals (FLOW_PULSE, ENERGY_PULSE). The CO₂ sensor connects through a UART pair (CO2_TX, CO2_RX) and the DHT temperature/humidity sensor through a single data line (DHT_DATA).",
      },
      {
        title: "Field wiring on screw terminals",
        body: "Twelve 5.08 mm-pitch terminal blocks — 32 positions in total — put every sensor connection on the board edge. Six 2-way blocks serve the thermocouples, two 4-way blocks the RTDs, with dedicated blocks for DHT, flow, CO₂ and the energy meter.",
      },
      {
        title: "Two layers, ground pours, local decoupling",
        body: "Routing is on two copper layers with GND pours on both. Each converter has a 100 nF 0805 decoupling capacitor beside it (C7–C14), four 2.5 mm holes secure the board, and two copper keep-out areas surround the ESP32 socket.",
      },
    ],
    specs: [
      { label: "Board", value: "79.0 × 74.5 mm · 1.6 mm · 2 copper layers", source: "KiCad PCB file" },
      { label: "Thermocouple front-ends", value: "6 × MAX31856 (TSSOP-14)", source: "KiCad PCB file" },
      { label: "RTD front-ends", value: "2 × MAX31865 (SSOP-20)", source: "KiCad PCB file" },
      { label: "Controller", value: "ESP32-DevKit-V1, socketed", source: "KiCad PCB file" },
      { label: "Routing", value: "711 track segments (573 top, 138 bottom) · 48 vias", source: "KiCad PCB file" },
      { label: "Terminals", value: "12 blocks · 32 positions · 5.08 mm pitch", source: "KiCad PCB file" },
      { label: "Design rules", value: "0.2 mm track & clearance · 0.6 / 0.3 mm vias", source: "KiCad project file" },
      { label: "Revision", value: "V1.2 · layout dated 11 Sep 2026 · schematic dated 14 Jul 2026", source: "KiCad title blocks" },
      { label: "Target enclosure", value: "99 × 95 × 28 mm (concept)", source: "Product showcase deck" },
    ],
    components: [
      { group: "Sensor front-ends", items: ["MAX31856 × 6 — thermocouple-to-digital", "MAX31865 × 2 — RTD-to-digital"] },
      { group: "Controller", items: ["ESP32-DevKit-V1 on female headers"] },
      { group: "Passives", items: ["100 nF 0805 × 8", "10 kΩ 0805 (R2)", "13 kΩ 0805 (R1)"] },
      { group: "Connectors", items: ["TC1–TC6 · 2-way", "RTD1, RTD2 · 4-way", "DHT1 · 3-way", "FLOW1 · 3-way", "CO2 · 4-way", "ENERGY1 · 2-way"] },
    ],
    tools: ["KiCad", "ESP32", "SPI", "UART", "MAX31856", "MAX31865", "Gerber / STEP export"],
    contribution: [
      "Designed the board alone: schematic capture, footprint selection, component placement, routing and DRC in KiCad.",
      "Partitioned the interface — eight SPI converters with individual chip-selects, plus pulse, UART and single-wire inputs.",
      "Generated the fabrication files and sent them to an external PCB vendor, who manufactured and delivered the board.",
      "Visualised the finished unit with an AI-assisted enclosure concept (labelled as a concept, not a photograph).",
    ],
    cover: {
      src: `${IMG}/controller-pcb-cover.webp`,
      alt: "Concept visual titled Compact Sensor & Control Unit: an open enclosure showing the controller PCB with an ESP32 and green terminal blocks, wired to thermocouples, RTDs, flow, energy-meter, DHT22 and CO₂ sensors",
      caption:
        "Compact Sensor & Control Unit — a rendered concept visual of the controller PCB with its sensor connections and enclosure. It is not a photograph, and the board and enclosure drawn are illustrative, not the manufactured V1.2 layout.",
      kind: "concept",
    },
    media: [
      {
        src: `${IMG}/board-top.webp`,
        alt: "Top view of the vendor-manufactured Seisou PCB Board V1.2 with sensor ICs and green screw terminals populated and the ESP32 socket empty",
        caption: "Manufactured board V1.2, top view (fabricated by an external vendor from my design). Converters, decoupling capacitors, terminals and ESP32 sockets are populated; the ESP32 DevKit is not yet inserted.",
        kind: "photo",
        gate: "boardPhotos",
      },
      {
        src: `${IMG}/board-assembled.webp`,
        alt: "Angled photograph of the manufactured PCB with an ESP32 DevKit seated in its sockets between rows of green screw terminals",
        caption: "The same board with an ESP32 DevKit seated in its sockets.",
        kind: "photo",
        gate: "boardPhotos",
        portrait: true,
      },
    ],
    disclosure:
      "Published at block level. The full schematic, ESP32 pin assignment and fabrication files are not shown on this site.",
  },

  {
    slug: "wearable-ecg-emg",
    title: "Wearable ECG / EMG Monitoring Device",
    short: "Wearable ECG/EMG monitor",
    kicker: "Shitashii Innovations · IIT Kanpur · Nov – Dec 2025",
    category: "Biomedical",
    period: "Nov – Dec 2025",
    role: "Project intern — hardware contributor",
    summary:
      "Wearable biomedical electronics — analogue signal conditioning, ESP32 and Raspberry Pi — on which I contributed hardware integration, KiCad PCB design and debugging.",
    evidence: "Sourced from résumé",
    overview: [
      "During a project internship at Shitashii Innovations (IIT Kanpur) I worked on a wearable ECG and EMG monitoring device built from embedded hardware, analogue signal conditioning, an ESP32 and a Raspberry Pi.",
      "My part was on the hardware side: assisting with embedded hardware integration, Raspberry Pi interfacing, biomedical signal acquisition and system debugging, and designing PCB schematics and layouts in KiCad.",
    ],
    flow: {
      inputs: [{ title: "ECG", note: "Biopotential" }, { title: "EMG", note: "Biopotential" }],
      core: [
        { title: "Analogue signal conditioning" },
        { title: "ESP32", note: "Acquisition" },
        { title: "Raspberry Pi", note: "Interfacing" },
      ],
      outputs: [{ title: "Biomedical signal acquisition" }],
      caption: "Signal chain overview · from the project summary",
    },
    tools: ["KiCad", "ESP32", "Raspberry Pi", "Analogue signal conditioning", "Hardware debugging"],
    contribution: [
      "Contributed to the development of the wearable ECG/EMG device — embedded hardware, analogue signal conditioning, ESP32 and Raspberry Pi.",
      "Assisted with embedded hardware integration, Raspberry Pi interfacing, biomedical signal acquisition and system debugging.",
      "Designed PCB schematics and layouts in KiCad, supporting hardware validation, component-level debugging and circuit optimisation.",
    ],
    media: [
      {
        src: images.ecgEmg,
        alt: "Illustration of a wearable biomedical monitoring device",
        caption: "Illustrative project visual for the wearable biomedical device. It is an illustration, not a photograph of the hardware.",
        kind: "illustration",
      },
    ],
    plate: ["ECG", "EMG", "AFE"],
  },
];

export const getInternshipWork = (slug: string) => internshipWork.find((p) => p.slug === slug);

const internshipSlugs = new Set(internshipWork.map((p) => p.slug));
/** Link to a case study, whichever section it lives in. */
export const workHref = (slug: string) => (internshipSlugs.has(slug) ? `/experience/${slug}/` : `/projects/${slug}/`);
