/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Project, Experience, NavLink } from "./types";

export const NAV_LINKS: NavLink[] = [
  { label: "HOME", href: "#/" },
  { label: "ABOUT", href: "#/about" },
  { label: "PROJECTS", href: "#/projects" },
  { label: "EXPERIENCE", href: "#/experience" },
  { label: "CONTACT", href: "#/contact" },
];

export const PROJECTS: Project[] = [
  {
    id: "system-x",
    number: "01 / ARCHIVE",
    category: "TELEMETRY",
    title: "SYSTEM_X",
    description: "Real-time telemetry dashboard for high-frequency trading platforms.",
    extendedDescription: "SYSTEM_X is a low-latency analytics display framework engineered specifically for high-frequency financial ecosystems. It delivers visual representation of telemetry feeds at a sub-millisecond refresh rate, integrating multi-threaded Web Workers to offload high-throughput computation from the main UI thread.",
    tags: ["REACT", "D3.JS"],
    systemSpecs: {
      architecture: "Push-only state machine running in WebWorkers, drawing to high-performance canvas layers and optimized SVG clusters.",
      throughput: "240,000 telemetry packets / second",
      latency: "< 1.2ms render cycle",
      payloadSample: `{
  "stream": "HFT_TELEMETRY_MAIN",
  "packet_id": "pk_99402_x81",
  "timestamp_ns": 1780650471000990,
  "metrics": {
    "engine_load": 0.142,
    "network_rtt_us": 14,
    "buffer_depth_bytes": 0,
    "active_channels": [12, 14, 15, 99],
    "memory_pool_utilization": 0.38
  },
  "status": "NOMINAL"
}`
    },
    demoUrl: "https://system-x.inam.dev",
    githubUrl: "https://github.com/inamalisoomro/system-x"
  },
  {
    id: "void-os",
    number: "02 / INTERFACE",
    category: "CMS",
    title: "VOID_OS",
    description: "Experimental headless CMS built for minimal documentation management.",
    extendedDescription: "VOID_OS is a markdown-native, file-system authoritative headless CMS designed for clean, lightning-fast digital documentation grids. Featuring live git-sync loops and auto-generating GraphQL schemas, it operates entirely client-side with edge synchronization, removing server-overhead and page-refresh pipelines.",
    tags: ["NEXT.JS", "GRAPHQL"],
    systemSpecs: {
      architecture: "Headless GraphQL API utilizing AST schema parser, compiling static layout nodes into immutable static deployment units.",
      throughput: "9,200 asset compilation / min",
      latency: "22ms edge cold-start",
      payloadSample: `query GetDocumentationTree {
  directory(path: "/docs/v2") {
    name
    files {
      slug
      meta {
        title
        readingTimeMin
        author
      }
      contentAst
    }
  }
}`
    },
    demoUrl: "https://void-os.inam.dev",
    githubUrl: "https://github.com/inamalisoomro/void-os"
  },
  {
    id: "proto-core",
    number: "03 / ENGINE",
    category: "GRAPHICS",
    title: "PROTO_CORE",
    description: "Low-latency animation library for complex SVG-based data visualizations.",
    extendedDescription: "PROTO_CORE is a compiled-graphics engine written in Rust (compiled to WebAssembly) designed for orchestrating massive SVG networks and complex keyframed coordinate systems. By using shared-memory bridges to bypass traditional JS-to-Wasm serialization overhead, it achieves fluid 120 FPS frame animations on complex nested structures.",
    tags: ["WASM", "TS"],
    systemSpecs: {
      architecture: "Shared-memory WASM bridge with custom linear coordinate solver, direct array manipulation, and batch SVG node updating.",
      throughput: "14,000 moving physics layers",
      latency: "120 FPS / 8.3ms frame budget",
      payloadSample: `export function animate_system(
  buffer_ptr: number,
  len: number,
  delta_t: f32
): void {
  // Directly resolves linear matrix solves
  // inside WebAssembly linear memory array
  unsafe {
    resolve_physics_step(buffer_ptr, len, delta_t);
  }
}`
    },
    demoUrl: "https://proto-core.inam.dev",
    githubUrl: "https://github.com/inamalisoomro/proto-core"
  }
];

export const EXPERIENCES: Experience[] = [
  {
    period: "2023 - PRESENT",
    role: "CO-FOUNDER & CTO",
    company: "INBYOTECH",
    description: "Leading the technical direction and architecture for next-generation digital interfaces. Orchestrating cross-functional teams to deliver high-performance web applications.",
    keyAchievements: [
      "Engineered micro-frontend canvas structures allowing sub-second interface configuration times.",
      "Optimized developer-to-production workflows resulting in an estimated 50% increase in deployment velocity.",
      "Drafted high-end core performance mandates and standard code rules across three functional product divisions."
    ]
  },
  {
    period: "2021 - 2023",
    role: "SENIOR FULLSTACK ENGINEER",
    company: "ARCH_LABS",
    description: "Developed scalable design systems and frontend architecture for enterprise-level platforms. Optimized core performance metrics by 40% across key products.",
    keyAchievements: [
      "Architected lightweight layout components utilized globally by 100+ internal software engineers.",
      "Successfully reduced total client-facing bundle sizes by 42% via tree-shaking and custom chunk splittings.",
      "Mentored nine developers in writing highly efficient, modular, and type-safe React applications."
    ]
  },
  {
    period: "2019 - 2021",
    role: "INTERFACE DEVELOPER",
    company: "VOID_SYSTEMS",
    description: "Focused on building accessible and responsive user interfaces using modern JavaScript frameworks and utility-first CSS.",
    keyAchievements: [
      "Secured WCAG AA level compliance across major enterprise dashboards through clean, keyboard-operable semantic structures.",
      "Collaborated with hardware and product design leads to implement responsive web view interfaces built on rigid pixel grids.",
      "Instituted automated end-to-end user-flow validation pipelines, cutting production regressions by 18%."
    ]
  }
];
