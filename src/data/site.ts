export const site = {
  name: "Tejashvi Raj",
  role: "Electronics & Communication Engineer",
  descriptor: "Embedded Systems · PCB Design · Hardware Development",
  tagline: "From Circuit Design to Real-World Hardware.",
  intro:
    "I build practical electronics and embedded systems solutions — circuits, PCB layouts, sensor interfaces and the firmware that makes the hardware useful.",
  email: "tejashviraj19@gmail.com",
  github: "https://github.com/tejashviraj19",
  pcbLab: "https://github.com/tejashviraj19/PCB-Design-Lab",
  linkedin: "https://www.linkedin.com/in/tejashviraj19/",
  resume: "/resume/Tejashvi_Raj_Resume.pdf",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://tejashviraj19.github.io",
  education: {
    degree: "B.Tech, Electronics and Communication Engineering",
    school: "Vellore Institute of Technology",
    years: "2022 – 2026",
    cgpa: "8.63 / 10",
  },

  /**
   * CONFIDENTIALITY SWITCHES
   * The Seisou Labs board was designed during an internship. Set any of these to
   * `false` to hide that material site-wide until it has been approved for public display.
   */
  disclosure: {
    boardPhotos: true, // photographs of the vendor-manufactured board (silkscreen shows "SEISOU PCB BOARD V1.2")
    layoutRender: true, // copper-layer render generated from the .kicad_pcb file
    conceptRender: true, // AI-assisted enclosure concept from the product showcase deck
  },
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about/", label: "About" },
  { href: "/projects/", label: "Projects" },
  { href: "/pcb-engineering/", label: "PCB" },
  { href: "/experience/", label: "Experience" },
  { href: "/skills/", label: "Skills" },
  { href: "/logs/", label: "Logs" },
  { href: "/contact/", label: "Contact" },
];
