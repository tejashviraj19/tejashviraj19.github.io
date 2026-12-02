export interface LogEntry {
  date: string; // ISO
  label: string;
  title: string;
  body: string;
  source: string;
  href?: string;
  hrefLabel?: string;
  tags: string[];
}

/**
 * Engineering log — every entry is derived from a real artefact (KiCad file metadata or a public repository).
 * Add new entries at the top of the array. LinkedIn posts could not be read when this site was generated,
 * so none are reproduced here; add them as entries with `href` pointing at the post.
 */
export const logs: LogEntry[] = [
  {
    date: "2026-09-11",
    label: "11 Sep 2026",
    title: "Controller PCB reaches V1.2",
    body: "The PCB layout is dated 11 Sep 2026 and is revision V1.2: 79 × 74.5 mm, two copper layers, 711 track segments and 48 vias around eight SPI converters and a socketed ESP32. The project is configured with a Gerber output folder and a STEP export of the board, and the files were sent to an external vendor, who manufactured and delivered the board.",
    source: "KiCad PCB + project files",
    href: "/experience/radiant-cooling-controller-pcb/",
    hrefLabel: "Case study",
    tags: ["KiCad", "Fabrication", "ESP32"],
  },
  {
    date: "2026-07-14",
    label: "14 Jul 2026",
    title: "Schematic sheet drawn for the Radiant Cooling controller PCB",
    body: "The schematic is dated 14 Jul 2026, at the start of the Seisou internship: six MAX31856 thermocouple converters, two MAX31865 RTD converters, a shared SPI bus with eight chip-select nets, and pulse, UART and single-wire inputs for flow, energy, CO₂ and DHT sensors.",
    source: "KiCad schematic",
    href: "/experience/radiant-cooling-controller-pcb/",
    hrefLabel: "Architecture",
    tags: ["Schematic", "SPI", "Sensors"],
  },
  {
    date: "2026-07-01",
    label: "1 Jul 2026",
    title: "PCB Design Lab: four boards documented",
    body: "The PCB Design Lab repository collects four KiCad boards — ATtiny85 Smart Diya, CP2102 USB-UART adapter, portable boost converter and a 4-layer STM32 GPS/GSM tracker — each with Gerbers, schematic, layout and 3D renders. The latest commit adds the project gallery to the README.",
    source: "PCB Design Lab repository",
    href: "/pcb-engineering/#lab",
    hrefLabel: "Browse the boards",
    tags: ["KiCad", "Gerber", "STM32", "Power"],
  },
];
