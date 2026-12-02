import type { Project } from "@/lib/types";
import { images } from "@/data/images";


export const projects: Project[] = [
  {
    slug: "dhara",
    title: "DHARA — The Ultimate Aqua-Hydro Manager",
    short: "DHARA aqua-hydro manager",
    kicker: "Embedded Systems · IoT",
    category: "IoT",
    period: "Project",
    role: "Embedded hardware & firmware",
    summary:
      "An ESP32-based hydroponic and aquaponic monitoring system with pH, TDS, turbidity and temperature sensing, automated pH regulation and cloud analytics.",
    evidence: "Sourced from résumé and project post",
    overview: [
      "DHARA monitors the water in hydroponic and aquaponic setups. It integrates TDS, pH, turbidity and temperature sensors and regulates pH automatically, while pushing readings to the cloud for analytics.",
      "The firmware is written in C++: it calibrates the sensors, runs the embedded control logic, and links an ESP32 with an Arduino Uno over UART. Readings go to Ubidots for real-time monitoring.",
    ],
    flow: {
      inputs: [{ title: "pH" }, { title: "TDS" }, { title: "Turbidity" }, { title: "Temperature" }],
      core: [
        { title: "ESP32 ⇄ Arduino Uno", note: "UART link · C++ calibration & control firmware" },
      ],
      outputs: [{ title: "Automated pH regulation" }, { title: "Ubidots cloud analytics", note: "Real-time monitoring" }],
      caption: "System overview · from the project summary",
    },
    tools: ["ESP32", "Arduino Uno", "C++", "UART", "Ubidots", "pH · TDS · turbidity · temperature sensors"],
    contribution: [
      "Developed the ESP32-based monitoring system integrating TDS, pH, turbidity and temperature sensors.",
      "Implemented sensor calibration and embedded control firmware.",
      "Implemented UART communication between the ESP32 and Arduino Uno, and real-time monitoring through Ubidots.",
    ],
    media: [
      {
        src: images.dhara,
        alt: "DHARA smart hydroponic system with a plant grow tray, water tank and sensor electronics",
        caption: "DHARA, the smart hydroponic system.",
        kind: "photo",
      },
    ],
    links: [{ label: "Project on LinkedIn", href: "https://www.linkedin.com/in/tejashviraj19/details/projects/" }],
    plate: ["pH", "TDS", "NTU", "°C"],
  },

  {
    slug: "pcb-design-lab",
    title: "PCB Design Lab — Four Boards, Schematic to Gerber",
    short: "PCB Design Lab",
    kicker: "Personal PCB collection · KiCad",
    category: "Hardware",
    period: "Personal collection",
    role: "Designer",
    summary:
      "A personal collection of four boards — a sound-and-light-reactive ATtiny85 circuit, a USB-C to UART adapter, an adjustable boost converter and a 4-layer STM32 GSM/GPS module — each with KiCad sources and fabrication-ready Gerbers.",
    evidence: "Public repository · 4 boards · KiCad + Gerber",
    overview: [
      "PCB Design Lab is where I practise the full board workflow outside of work: schematic capture, footprint selection, placement, routing, design-rule checks, Gerber generation and 3D visualisation.",
      "Every board in the repository includes its KiCad project files and a Gerber package, along with schematic, layout, 3D and Gerber-preview images — all of which are browsable in the gallery below.",
    ],
    specs: [
      { label: "Boards", value: "4", source: "PCB Design Lab repo" },
      { label: "Largest", value: "4-layer STM32F030 + SIM800 GSM/GPS module", source: "PCB Design Lab repo" },
      { label: "Per board", value: "KiCad project · Gerber.zip · schematic · layout · 3D · Gerber preview", source: "PCB Design Lab repo" },
    ],
    tools: ["KiCad", "Altium Designer", "Gerber generation", "3D PCB visualisation"],
    contribution: [
      "Designed each board: schematic, layout, routing, verification and Gerber output.",
      "Created footprints and selected components for manufacturable layouts.",
    ],
    links: [{ label: "PCB Design Lab on GitHub", href: "https://github.com/tejashviraj19/PCB-Design-Lab" }],
    plate: ["STM32", "CP2102", "BOOST", "ATtiny85"],
  },

  {
    slug: "smart-bin",
    title: "Smart Bin — IoT-Based Touchless Dustbin",
    short: "Smart Bin touchless dustbin",
    kicker: "Embedded Systems · IoT",
    category: "IoT",
    period: "Project",
    role: "Embedded hardware & firmware",
    summary:
      "An ESP32 touchless waste-management system: ultrasonic sensing, a servo-driven lid and remote waste-level notifications through Blynk.",
    evidence: "Sourced from résumé and project post",
    overview: [
      "Smart Bin is operated without touching it: ultrasonic sensing drives automatic opening of a servo-driven lid and also detects how full the bin is.",
      "Waste level is reported to the cloud through Blynk IoT, which sends notifications to a phone so the bin can be emptied when it needs to be.",
    ],
    flow: {
      inputs: [{ title: "Ultrasonic sensing", note: "Automatic operation · bin-level detection" }],
      core: [{ title: "ESP32", note: "Optimised embedded firmware · C++" }],
      outputs: [{ title: "Servo-driven lid" }, { title: "Blynk IoT", note: "Waste-level monitoring · notifications" }],
      caption: "System overview · from the project summary",
    },
    tools: ["ESP32", "Ultrasonic sensor", "Servo", "Blynk IoT", "C++"],
    contribution: [
      "Designed the ESP32-based touchless system with ultrasonic sensing and servo-driven lid control.",
      "Integrated the sensor interfaces and optimised the embedded firmware.",
      "Implemented Blynk IoT connectivity for remote waste-level monitoring and cloud notifications.",
    ],
    media: [
      {
        src: images.smartBin,
        alt: "Smart Bin prototype built on a bucket with the lid mechanism and electronics",
        caption: "Smart Bin prototype.",
        kind: "photo",
      },
    ],
    links: [
      {
        label: "Project post on LinkedIn",
        href: "https://www.linkedin.com/feed/update/urn:li:activity:7345799567386247169/",
      },
    ],
    plate: ["HC-SR04", "SERVO", "BLYNK"],
  },

  {
    slug: "aquatic-life-monitoring-system",
    title: "Aquatic Life Monitoring System",
    short: "Aquatic life monitoring system",
    kicker: "Embedded Systems · Arduino",
    category: "Embedded",
    period: "Apr – Jun 2023",
    role: "Embedded hardware & firmware",
    summary:
      "An Arduino Uno water-quality monitor that reads pH, turbidity, TDS and temperature sensors and shows the readings on a character display.",
    evidence: "Photographed prototype · public GitHub repository",
    overview: [
      "This Arduino Uno project monitors the water conditions that matter for aquatic life using four sensors: pH, turbidity, total dissolved solids (TDS) and temperature.",
      "The readings are shown on a display connected to the board. The code is published in a public GitHub repository.",
    ],
    flow: {
      inputs: [{ title: "pH" }, { title: "Turbidity" }, { title: "TDS" }, { title: "Temperature" }],
      core: [{ title: "Arduino Uno" }],
      outputs: [{ title: "Display", note: "Live sensor readings" }],
      caption: "System overview · from the project description",
    },
    tools: ["Arduino Uno", "pH sensor", "Turbidity sensor", "TDS sensor", "Temperature sensor"],
    contribution: [
      "Built the Arduino Uno monitoring system with pH, turbidity, TDS and temperature sensors.",
      "Displayed the sensor readings on a screen.",
    ],
    media: [
      {
        src: images.aquatic,
        alt: "Aquatic Life Monitoring System prototype: a laptop showing the code, a jar of water with a sensor probe and an Arduino-based display",
        caption: "Aquatic Life Monitoring System prototype.",
        kind: "photo",
      },
    ],
    links: [{ label: "Source on GitHub", href: "https://github.com/tejashviraj19/Aquatic-Life-Monitoring-System" }],
    plate: ["pH", "NTU", "TDS", "°C"],
  },

  {
    slug: "fsm-counter-tool",
    title: "FSM-Based Counter Design Automation Tool",
    short: "FSM counter design tool",
    kicker: "Digital Design · Web tool",
    category: "Software",
    period: "Project",
    role: "Co-author",
    summary:
      "A browser-based counter system generator: choose a clock, output frequencies, counter type and design constraints, then generate the design.",
    evidence: "Live web tool · from the tool's own interface",
    overview: [
      "The tool is published online as the Phase-II Counter System Generator. Its interface takes an input clock frequency and one or more output frequencies, a counter type (auto, binary, decade, Gray, Johnson or ring), design constraints for maximum path delay and power budget, and a target FPGA.",
      "Its pipeline stages are listed as input spec, requirement parsing, counter design, architecture optimisation, integration and Verilog generation. The footer credits three authors, including me.",
    ],
    tools: ["Digital design", "FSM counters", "Verilog", "Web app"],
    contribution: [
      "Co-authored the counter design automation tool (credited in the tool's footer).",
    ],
    media: [
      {
        src: images.fsmTool,
        alt: "Screenshot of the Phase-II Counter System Generator web interface with clock, counter type and constraint controls",
        caption: "The tool's interface, before a design is generated.",
        kind: "screenshot",
      },
    ],
    links: [{ label: "Open the live tool", href: "https://countergen.netlify.app/" }],
    plate: ["FSM", "CLK", "VLOG"],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
