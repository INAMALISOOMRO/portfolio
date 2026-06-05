/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Project {
  id: string;
  number: string;
  category: string;
  title: string;
  description: string;
  extendedDescription: string;
  tags: string[];
  systemSpecs: {
    architecture: string;
    throughput: string;
    latency: string;
    payloadSample: string;
  };
  demoUrl?: string;
  githubUrl?: string;
}

export interface Experience {
  period: string;
  role: string;
  company: string;
  description: string;
  keyAchievements: string[];
}

export interface NavLink {
  label: string;
  href: string;
}
