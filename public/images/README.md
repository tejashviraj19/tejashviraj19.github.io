# Image assets — how to replace a photograph

Every image is a WebP file. To change one, **overwrite the file with the same name** (keep the path), then rebuild.
Paths are listed centrally in `src/data/images.ts`, so you can also point a project at a new filename there.

| File | Used for |
|---|---|
| `profile/tejashvi-raj.webp` | Homepage hero portrait (4:5 crop) |
| `projects/dhara/cover.webp` | DHARA Aqua-Hydro Manager (card + case study) |
| `projects/smart-bin/cover.webp` | Smart Bin (card + case study) |
| `projects/aquatic-life-monitoring-system/cover.webp` | Aquatic Life Monitoring System |
| `projects/fsm-counter-tool/cover.webp` | FSM-Based Counter Design Automation Tool |
| `projects/wearable-ecg-emg/cover.webp` | Shitashii internship + Wearable ECG/EMG project |
| `seisou/*.webp` | Seisou Labs PCB photographs and enclosure concept |
| `pcb-lab/<board>/*.webp` | PCB Design Lab gallery (3D, layout, schematic, Gerber) |

Tips: keep project photos around 1400–1800 px wide; export as WebP at quality ~84 to keep pages fast.
