export interface Project {
  file: string; // nazwa bazowa, taka jak plik JPG, bez rozszerzenia
  alt: string;
  width: number; // wymiary największej wersji (liczy się proporcja)
  height: number;
  group: "main" | "passive" | "more" | "detail";
  numbered?: boolean; // false = bez numeru i linii
  label?: string; // napis po prawej od numeru
  zoom?: number;
  origin?: string;
}

export const projects: Project[] = [
  {
    file: "foto-project-1",
    alt: "Dom w lesie, widok od południa",
    width: 1600,
    height: 1067,
    zoom: 1,
    group: "main",
  },
  {
    file: "foto-project-2",
    alt: "Dom w lesie, widok od południa",
    width: 1600,
    height: 1067,
    zoom: 1.3,
    group: "main",
  },
  {
    file: "foto-project-3",
    alt: "Dom w lesie, widok od południa",
    width: 1600,
    height: 1067,
    zoom: 1.3,
    group: "main",
  },
  {
    file: "foto-project-4",
    alt: "Dom w lesie, widok od południa",
    width: 1600,
    height: 1067,
    zoom: 1,
    group: "main",
  },
  {
    file: "foto-project-5",
    alt: "Dom w lesie, widok od południa",
    width: 1600,
    height: 1067,
    zoom: 1,
    group: "main",
  },
  {
    file: "foto-project-6",
    alt: "Dom w lesie, widok od południa",
    width: 1600,
    height: 1067,
    zoom: 1.1,
    group: "main",
  },
  {
    file: "foto-project-7",
    alt: "Dom w lesie, widok od południa",
    width: 1600,
    height: 1067,
    group: "main",
  },
  {
    file: "foto-project-8",
    alt: "Dom w lesie, widok od południa",
    width: 1600,
    height: 1067,
    group: "main",
  },
  {
    file: "foto-project-9",
    alt: "Dom w lesie, widok od południa",
    width: 1600,
    height: 1067,
    zoom: 1.1,
    group: "main",
  },
  {
    file: "foto-project-10",
    alt: "Dom w lesie, widok od południa",
    width: 1600,
    height: 1067,
    zoom: 1,
    group: "main",
  },
  {
    file: "foto-project-11",
    alt: "Dom w lesie, widok od południa",
    width: 1600,
    height: 1067,
    zoom: 1.25,
    group: "main",
  },
  {
    file: "foto-project-12",
    alt: "Dom w lesie, widok od południa",
    width: 1600,
    height: 1067,
    zoom: 1,
    group: "main",
  },
  {
    file: "foto-project-13",
    alt: "Dom w lesie, widok od południa",
    width: 1600,
    height: 1067,
    zoom: 1.55,
    group: "main",
  },
  // 2. passive house
  {
    file: "passive-house-1",
    alt: "Dom pasywny, widok od frontu",
    width: 1600,
    height: 1067,
    group: "passive",
    numbered: false,
  },
  {
    file: "passive-house-2",
    alt: "Dom pasywny, widok z boku",
    width: 1600,
    height: 1067,
    group: "passive",
    label: "dom pasywny",
  },
  // 3. before "architektura detalu"
  {
    file: "detail-project-1",
    alt: "...",
    width: 1600,
    height: 1067,
    group: "more",
  },
  {
    file: "detail-project-2",
    alt: "...",
    width: 1600,
    height: 1067,
    group: "more",
  },

  // 4. after "architektura detalu"
  {
    file: "detail-project-3",
    alt: "...",
    width: 1600,
    height: 1067,
    group: "detail",
  },
  {
    file: "detail-project-4",
    alt: "...",
    width: 1600,
    height: 1067,
    group: "detail",
  },
];
