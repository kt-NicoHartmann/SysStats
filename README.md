# SysStats

A lightweight, real-time system monitoring dashboard running entirely in the browser. Track performance metrics, resource allocation, and system health via an interactive HTML5 Canvas and CSS interface.

[Live Demo](https://nicohartmann.dev/server_dashboard_en.html)

<img src="project_sysstats_en.webp" alt="SysStats System Dashboard" width="600">

## What is SysStats?

SysStats visualizes essential system performance data in a clean, interactive dashboard. Designed to simulate or hook into live hardware metrics, it tracks CPU load, memory utilization, network traffic, and disk I/O. It provides a crystal-clear overview of system behavior over time with zero bloat and high responsiveness.

## Features

- **Real-Time Metrics:** Continuous tracking of CPU (per core), RAM usage, disk activity, and network bandwidth.
- **Dynamic Alerts:** Configurable thresholds trigger visual warnings and logging when resources (like memory or CPU) hit critical limits.
- **Historical Trend Graphs:** Integrated live line charts and area graphs track resource consumption patterns over time, making spikes and idle states instantly visible.
- **Live Event Log:** A running log tracks system events, threshold breaches, and status changes in real time.
- **Interactive Tooltips:** Hover over graphs and metric components to inspect exact data points and historical peaks.
- **Zero Dependencies:** A pure vanilla JavaScript implementation. High-performance rendering and data visualization without heavy external libraries.

## Tech Stack

- **HTML5 Canvas:** For rendering smooth, real-time performance graphs and resource charts.
- **CSS3:** For a modern, responsive dashboard layout, grid organization, and dark-mode styling.
- **JavaScript (Vanilla):** For the core data-processing engine, metric aggregation, event handling, and live charting. Entirely dependency-free.

## Getting Started

To run this project locally, follow these steps:

1. **Clone the Repository**

```bash
git clone https://github.com/kt-NicoHartmann/SysStats.git
```

2. **Open the Project**

Navigate into the project directory and open the HTML file in your preferred web browser.
```bash
cd SysStats/sysstats_en/
# On macOS/Linux:
open sysstats_en.html
# On Windows:
start sysstats_en.html
```

Alternatively, use an extension like Live Server in VS Code to host it locally.
Credits & Licenses

> **Note**: The repository includes a sample sys_stats.json file with real system data for demonstration purposes. To use this dashboard for your own setup, uncomment the original loadData() function in script.js, remove the local data array and the local version of the loadData() function, and replace sys_stats.json with your own system metrics.

## Credits & Licenses

This project includes third-party open-source software and assets bundled within the repository:

- [Share Tech Mono](https://fonts.google.com/specimen/Share+Tech+Mono) – SIL Open Font License (OFL)
- [Barlow](https://fonts.google.com/specimen/Barlow) – SIL Open Font License (OFL)